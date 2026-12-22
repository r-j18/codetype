// Endless Mode State Machine
// Banded random topic progression (Band 1 -> Band 2 -> Band 3),
// 5s interleaved flashcards (Space skip, hold S freeze), mastery drop trigger,
// blind recall with hardstop chunk rescue, multiline Boss auto-flow,
// mandatory Remediation Gate, and unpredictable cross-topic callbacks.

import { TOPICS, BANDS, BAND_LABELS, getTopicById, getSubtopicById } from "../curriculum/topics/index.js";
import {
  normalizeFlashcards,
  findCardIndexForBlueprint,
  getCardIndicesForTier
} from "../curriculum/flashcard.js";
import { generateQuestion, generateFromBlueprints } from "../curriculum/generator.js";
import {
  getSubtopicRating,
  ratingToTier,
  isMastered,
  getTierLabel,
  applyEndlessResult
} from "../curriculum/rating.js";
import {
  getState,
  updateEndlessState,
  markFlashcardSeen,
  logAttempt,
  getSubtopicStats
} from "../storage.js";
import { createValidator } from "./inputValidator.js";
import { sound } from "../audio.js";
import { animateModalClose, buildPauseModalMarkup, prefersReducedMotion, resolveClickCursorPos, showToast } from "../ui/transitions.js";
import { applyTaskRR } from "../core/rankEngine.js";
import { createTaskTimer } from "../core/taskTimer.js";
import { MobileSymbolBar, isSymbolAutoFillEnabled } from "../core/mobileInput.js";

const FLASHCARD_DURATION_MS = 5000;
const TOPIC_COMPLETE_BANNER_MS = 1200;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export class EndlessEngine {
  constructor(rootEl, options = {}) {
    this.root = rootEl;
    this.onBandChange = options.onBandChange || (() => {});
    this.onNavigate = options.onNavigate || (() => {});
    this.onRankResult = options.onRankResult || (() => {});

    this.active = false;
    this.paused = false;
    this.pausedAtMs = 0;
    this.pauseEl = null;
    this.subView = "IDLE"; // "FLASHCARD" | "TASK" | "TOPIC_COMPLETE" | "ALL_DONE"
    this.subtopicOrder = [];
    this.bossOrder = [];
    this.bossTierLabel = "LIGHT"; // "LIGHT" | "HARD"
    this.skippedFlashcardForSub = new Set();
    this.fcCursorBySub = new Map();
    this.currentCardIndex = null;

    // Current task state
    this.currentTask = null;
    this.currentContext = null; // "LEARN" | "BOSS" | "REMEDIATION" | "CALLBACK"
    this.currentSubtopicId = null;
    this.currentTopicId = null;
    this.manualTopicId = null;
    this.currentTaskRRBlocked = false;
    this.validator = null;
    this.taskStartMs = 0;
    this.lastDeltaInfo = null;

    // Flashcard timer state
    this.fcRafId = null;
    this.fcIntervalId = null;
    this.fcElapsedMs = 0;
    this.fcLastTickMs = 0;
    this.fcFrozen = false;
    this.fcOnDone = null;
    this.fcSubtopic = null;
    this.fcBannerNote = null;

    // Guard against Space leaking into typing input immediately after flashcard dismiss
    this.suppressSpaceUntilKeyup = false;

    // Gate the very first flashcard on entry behind Space so user is ready
    this.entryGatePending = true;
    this.fcAwaitingStart = false;

    // Topic complete timer & live task timer
    this.completeTimerId = null;
    this.passAdvanceTimerId = null;
    this.taskTimer = null;
    this.transitioning = false;

    this._onKeyDown = this._handleKeyDown.bind(this);
    this._onKeyUp = this._handleKeyUp.bind(this);
    this._onWinBlur = () => this._syncStopwatchUI(false);
    this._onWinFocus = () => this._syncStopwatchUI(!this.paused);
  }

  _syncStopwatchUI(running) {
    const sw = this.root.querySelector("#endless-stopwatch");
    if (sw) sw.classList.toggle("is-running", Boolean(running));
  }

  mount() {
    this._ensureBandAndTopic();
  }

  activate() {
    if (this.active) return;
    this.active = true;
    window.addEventListener("keydown", this._onKeyDown);
    window.addEventListener("keyup", this._onKeyUp);
    window.addEventListener("blur", this._onWinBlur);
    window.addEventListener("focus", this._onWinFocus);
    this._ensureBandAndTopic();
    this._notifyBand();

    if (this.subView === "FLASHCARD" && this.fcSubtopic) {
      this._renderFlashcard(this.fcSubtopic, this.fcBannerNote);
      if (!this.fcAwaitingStart && !this.paused) {
        this.fcLastTickMs = Date.now();
        this._startFlashcardLoop();
      }
    } else if (this.subView === "TASK" && this.currentTask) {
      this._renderTask();
      this._syncSymbolBarVisibility();
    } else if (this.subView === "ALL_DONE") {
      this.symbolBar?.hide();
      this._renderAllDone();
    } else {
      this._advance();
    }
  }

  deactivate() {
    if (!this.active) return;
    this.active = false;
    window.removeEventListener("keydown", this._onKeyDown);
    window.removeEventListener("keyup", this._onKeyUp);
    window.removeEventListener("blur", this._onWinBlur);
    window.removeEventListener("focus", this._onWinFocus);
    this._stopFlashcardLoop();
    this._stopTaskTimer();
    this._hidePauseMenu();
    this.symbolBar?.hide();
    clearTimeout(this.completeTimerId);
    clearTimeout(this.passAdvanceTimerId);
    this.paused = false;
    this.pausedAtMs = 0;
    this.fcFrozen = false;
    this.entryGatePending = true;
    this.suppressSpaceUntilKeyup = false;
    this.transitioning = false;
  }

  pause() {
    if (!this.active || this.paused) return;
    this.paused = true;
    this.pausedAtMs = performance.now();
    if (this.taskTimer) this.taskTimer.pause();
    this._syncStopwatchUI(false);
    this.symbolBar?.hide();
    if (this.subView === "FLASHCARD") {
      this.fcFrozen = true;
      this._updateFlashcardPauseUI();
    }
    this._showPauseMenu();
  }

  resume() {
    if (!this.paused) return;
    const pauseDuration = Math.max(0, performance.now() - this.pausedAtMs);
    this.paused = false;
    this.pausedAtMs = 0;
    this._hidePauseMenu();

    if (this.subView === "TASK" && this.taskStartMs > 0) {
      this.taskStartMs += pauseDuration;
      if (this.taskTimer) this.taskTimer.resume();
      this._syncStopwatchUI(true);
      this._syncSymbolBarVisibility();
      const inputEl = this.root.querySelector("#endless-mobile-input") || this.root.querySelector("#endless-code-box");
      if (inputEl) inputEl.focus({ preventScroll: true });
    } else if (this.subView === "FLASHCARD") {
      if (!this.fcAwaitingStart) {
        this.fcFrozen = false;
        this.fcLastTickMs = Date.now();
        this._updateFlashcardPauseUI();
      }
    }
  }

  _showPauseMenu() {
    this._hidePauseMenu();
    if (typeof document === "undefined") return;

    const e = getState().endless;
    const cleared = (e.completedTopicIds || []).length;
    const overlay = document.createElement("div");
    overlay.className = "endless-pause-backdrop";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Endless Mode Paused");
    const canShowFlashcard = Boolean(this.fcSubtopic || (this.currentSubtopicId && getSubtopicById(this.currentSubtopicId)));
    const actionsHtml = [
      `<button class="btn-secondary pause-resume-btn" id="endless-pause-resume">Resume (Esc)</button>`,
      canShowFlashcard ? `<button class="btn-secondary" id="endless-pause-flashcard">Show Flashcard</button>` : "",
      this.currentTopicId ? `<button class="btn-secondary" id="endless-pause-restart">Restart Topic</button>` : ""
    ].filter(Boolean).join("");
    overlay.innerHTML = buildPauseModalMarkup({
      eyebrow: "ENDLESS MODE",
      subtitle: `${cleared}/${TOPICS.length} topics cleared · streak ${e.blindStreak || 0}`,
      switchTarget: "blitz",
      switchLabel: "Blitz",
      actionsHtml
    });

    overlay.querySelector("#endless-pause-resume")?.addEventListener("click", () => this.resume());
    overlay.querySelector("#endless-pause-flashcard")?.addEventListener("click", () => {
      this.paused = false;
      this.pausedAtMs = 0;
      this._hidePauseMenu(true);
      if (this.subView === "FLASHCARD" && this.fcSubtopic) {
        this.fcAwaitingStart = false;
        this.fcElapsedMs = 0;
        this.fcFrozen = false;
        this.fcLastTickMs = Date.now();
        this._renderFlashcard(this.fcSubtopic, this.fcBannerNote);
        this._startFlashcardLoop();
      } else if (this.currentSubtopicId) {
        this._openHelpFlashcard();
      }
    });
    overlay.querySelector("#endless-pause-restart")?.addEventListener("click", () => {
      this.restartTopic();
    });
    overlay.querySelectorAll("[data-pause-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetView = btn.dataset.pauseNav;
        this.paused = false;
        this._hidePauseMenu(true);
        this.onNavigate(targetView);
      });
    });

    // Clicking outside the card resumes
    overlay.addEventListener("click", (ev) => {
      if (ev.target === overlay) this.resume();
    });

    document.body.appendChild(overlay);
    this.pauseEl = overlay;
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (this.pauseEl === overlay) overlay.classList.add("is-open");
        });
      });
    } else {
      overlay.classList.add("is-open");
    }
  }

  _hidePauseMenu(immediate = false) {
    if (!this.pauseEl) return;
    const node = this.pauseEl;
    this.pauseEl = null;
    if (immediate) {
      node.remove();
      return;
    }
    animateModalClose(node, () => node.remove(), 140);
  }

  restartTopic() {
    this._stopFlashcardLoop();
    this._stopTaskTimer();
    clearTimeout(this.passAdvanceTimerId);
    clearTimeout(this.completeTimerId);
    this.paused = false;
    this.pausedAtMs = 0;
    this._hidePauseMenu(true);
    this.transitioning = false;
    this.currentTaskRRBlocked = false;
    this.skippedFlashcardForSub.clear();
    this.fcCursorBySub.clear();
    this.currentCardIndex = null;
    this.subtopicOrder = [];
    this.bossOrder = [];
    this.currentTask = null;
    this.currentContext = "LEARN";
    this.bossTierLabel = "LIGHT";
    this.manualTopicId = this.currentTopicId;
    this.currentSubtopicId = null;
    this.fcSubtopic = null;
    this.fcOnDone = null;
    this.fcBannerNote = null;
    this.fcElapsedMs = 0;
    this.fcFrozen = false;
    this.fcAwaitingStart = false;
    this.validator = null;
    this.lastDeltaInfo = null;

    updateEndlessState({
      currentPhase: "LEARN",
      phaseIndex: 0,
      remediationQueue: []
    });

    showToast("Topic Restarted", "info", 1400);
    if (this.active) {
      this._advance();
    }
  }

  _notifyBand() {
    const e = getState().endless;
    const label = BAND_LABELS[e.currentBand] || "";
    this.onBandChange(`band ${e.currentBand}${label ? " · " + label.toLowerCase() : ""}`);
  }

  _ensureBandAndTopic() {
    const e = getState().endless;
    let bandOrder = { ...e.bandOrder };
    let changed = false;

    for (const bandKey of ["1", "2"]) {
      const validIds = BANDS[bandKey] || [];
      const validSet = new Set(validIds);
      const prevOrder = Array.isArray(bandOrder[bandKey]) ? bandOrder[bandKey] : [];
      const kept = prevOrder.filter((id) => validSet.has(id));
      const keptSet = new Set(kept);
      const missing = validIds.filter((id) => !keptSet.has(id));
      if (kept.length !== prevOrder.length || missing.length > 0 || prevOrder.length === 0) {
        bandOrder[bandKey] = [...kept, ...shuffle(missing)];
        changed = true;
      }
    }

    let currentBand = e.currentBand || 1;
    let currentTopicId = e.currentTopicId;
    const completed = new Set(e.completedTopicIds || []);
    let resetPhase = false;

    if (!this.manualTopicId && (!currentTopicId || completed.has(currentTopicId) || !getTopicById(currentTopicId))) {
      let found = null;
      for (let b = 1; b <= 2; b++) {
        const order = bandOrder[String(b)];
        const nextTopic = order.find((id) => !completed.has(id));
        if (nextTopic) {
          currentBand = b;
          found = nextTopic;
          break;
        }
      }
      currentTopicId = found;
      resetPhase = true;
      changed = true;
    }

    if (changed) {
      updateEndlessState({
        bandOrder,
        currentBand,
        currentTopicId,
        currentPhase: currentTopicId ? (resetPhase ? "LEARN" : (e.currentPhase || "LEARN")) : "TOPIC_COMPLETE",
        ...(resetPhase ? { phaseIndex: 0 } : {})
      });
    }

    if (currentTopicId) {
      const topic = getTopicById(currentTopicId);
      if (this.subtopicOrder.length === 0 || this.subtopicOrder[0]?.topicId !== currentTopicId) {
        // Lightly shuffle subtopics; unmastered subtopics step 1 card -> 1 matching question
        this.subtopicOrder = shuffle(topic.subtopics).flatMap((s) => {
          const rating = getSubtopicRating(s.id);
          if (isMastered(rating)) {
            return [{ topicId: topic.id, id: s.id, cardIndex: 0 }];
          }
          const tier = ratingToTier(rating);
          const cardIndices = getCardIndicesForTier(s, tier);
          if (cardIndices.length === 0) {
            return [{ topicId: topic.id, id: s.id, cardIndex: 0 }];
          }
          return shuffle(cardIndices).map((cardIndex) => ({
            topicId: topic.id,
            id: s.id,
            cardIndex
          }));
        });
      }
      if (this.bossOrder.length === 0 || this.bossOrder[0]?.topicId !== currentTopicId) {
        this._prepareBossOrder(topic);
      }
    }
  }

  _prepareBossOrder(topic) {
    const e = getState().endless;
    const win = Array.isArray(e.recentBlindWindow) ? e.recentBlindWindow : [];
    const blindCount = win.filter(Boolean).length;
    const useHard = win.length === 3 && blindCount >= 2;
    this.bossTierLabel = useHard ? "HARD" : "LIGHT";

    const pool = useHard
      ? (topic.bossTasks?.hard || topic.bossTasks?.light || [])
      : (topic.bossTasks?.light || topic.bossTasks?.hard || []);
    this.bossOrder = shuffle(pool).slice(0, Math.min(2, pool.length));
  }

  _pickCallbackCandidate() {
    const e = getState().endless;
    const completedIds = e.completedTopicIds || [];
    if (completedIds.length === 0) return null;

    let bestSub = null;
    let bestRating = Infinity;
    const candidates = [];

    for (const topicId of completedIds) {
      const topic = getTopicById(topicId);
      if (!topic) continue;
      for (const sub of topic.subtopics) {
        const r = getSubtopicRating(sub.id);
        candidates.push({ topic, sub, rating: r });
        if (r < bestRating) {
          bestRating = r;
          bestSub = { topic, sub, rating: r };
        }
      }
    }

    if (!bestSub) return null;
    const lowest = candidates.filter((c) => c.rating === bestRating);
    return lowest[Math.floor(Math.random() * lowest.length)];
  }

  _maybeInjectCallback() {
    const e = getState().endless;
    const completedIds = e.completedTopicIds || [];
    if (completedIds.length === 0) return false;

    const nextIn = typeof e.nextCallbackIn === "number" ? e.nextCallbackIn : randomInt(7, 15);
    if (nextIn > 0) {
      updateEndlessState({ nextCallbackIn: nextIn - 1 });
      return false;
    }

    const pick = this._pickCallbackCandidate();
    updateEndlessState({ nextCallbackIn: randomInt(7, 15) });
    if (!pick) return false;

    const tier = ratingToTier(pick.rating);
    const task = generateQuestion(pick.sub, {
      topicId: pick.topic.id,
      subtopicId: pick.sub.id,
      preferredTier: tier
    });

    this._startTask(task, "CALLBACK", pick.topic.id, pick.sub.id);
    return true;
  }

  _advance() {
    this._ensureBandAndTopic();
    const e = getState().endless;
    this._notifyBand();

    if (!e.currentTopicId) {
      this.subView = "ALL_DONE";
      this._renderAllDone();
      return;
    }

    const topic = getTopicById(e.currentTopicId);
    const phase = e.currentPhase || "LEARN";

    if (phase === "LEARN") {
      if (e.phaseIndex < this.subtopicOrder.length) {
        const subEntry = this.subtopicOrder[e.phaseIndex];
        const sub = getSubtopicById(subEntry.id);
        this.currentContext = "LEARN";
        this.currentTopicId = topic.id;
        this.currentSubtopicId = sub.id;
        this.currentCardIndex = typeof subEntry.cardIndex === "number" ? subEntry.cardIndex : 0;
        markFlashcardSeen(sub.id);

        const rating = getSubtopicRating(sub.id);
        if (isMastered(rating)) {
          this.skippedFlashcardForSub.add(sub.id);
          const task = generateQuestion(sub, {
            topicId: topic.id,
            subtopicId: sub.id,
            preferredTier: ratingToTier(rating)
          });
          this._startTask(task, "LEARN", topic.id, sub.id);
        } else {
          const cards = normalizeFlashcards(sub);
          const card = cards[this.currentCardIndex] || null;
          const allowedBlueprintIds = card?.blueprintIds?.length ? card.blueprintIds : null;
          this._showFlashcard(sub, null, () => {
            const latestRating = getSubtopicRating(sub.id);
            const task = generateQuestion(sub, {
              topicId: topic.id,
              subtopicId: sub.id,
              preferredTier: ratingToTier(latestRating),
              allowedBlueprintIds
            });
            this._startTask(task, "LEARN", topic.id, sub.id);
          }, this.currentCardIndex);
        }
        return;
      }

      // Done LEARN phase -> enter BOSS phase (evaluate 2/3 Blind Rule at Boss entry)
      this._prepareBossOrder(topic);
      updateEndlessState({ currentPhase: "BOSS", phaseIndex: 0 });
      this._advance();
      return;
    }

    if (phase === "BOSS") {
      if (e.phaseIndex < this.bossOrder.length) {
        const bossBp = this.bossOrder[e.phaseIndex];
        const task = generateFromBlueprints([bossBp], {
          topicId: topic.id,
          subtopicId: bossBp.subtopicId,
          isBoss: true,
          record: false
        });
        this._startTask(task, "BOSS", topic.id, bossBp.subtopicId);
        return;
      }

      // Done BOSS -> check Remediation Gate
      if ((e.remediationQueue || []).length > 0) {
        updateEndlessState({ currentPhase: "REMEDIATION", phaseIndex: 0 });
        this._advance();
        return;
      }

      this._completeTopic(topic);
      return;
    }

    if (phase === "REMEDIATION") {
      const queue = e.remediationQueue || [];
      if (queue.length === 0) {
        this._completeTopic(topic);
        return;
      }

      const subId = queue[0];
      const sub = getSubtopicById(subId);
      if (!sub) {
        updateEndlessState({ remediationQueue: queue.slice(1) });
        this._advance();
        return;
      }
      const rating = getSubtopicRating(subId);

      // Mastery drop trigger: generate task first so the refresher flashcard matches it exactly
      if (this.skippedFlashcardForSub.has(subId) && !isMastered(rating)) {
        this.skippedFlashcardForSub.delete(subId);
        markFlashcardSeen(subId);
        const task = generateQuestion(sub, {
          topicId: sub.topicId,
          subtopicId: sub.id,
          preferredTier: ratingToTier(rating)
        });
        const matchedIdx = findCardIndexForBlueprint(sub, task.blueprintId);
        this._showFlashcard(sub, "Mastery dropped — quick refresher before retry", () => {
          this._startTask(task, "REMEDIATION", sub.topicId, sub.id);
        }, matchedIdx >= 0 ? matchedIdx : null);
        return;
      }

      const task = generateQuestion(sub, {
        topicId: sub.topicId,
        subtopicId: sub.id,
        preferredTier: ratingToTier(rating)
      });
      this._startTask(task, "REMEDIATION", sub.topicId, sub.id);
    }
  }

  _showFlashcard(subtopic, bannerNote, onDone, cardIndex = null) {
    this._stopFlashcardLoop();
    this.symbolBar?.hide();
    this.subView = "FLASHCARD";
    this.fcSubtopic = subtopic;
    this.fcCards = normalizeFlashcards(subtopic);
    if (this.fcCards.length > 0) {
      if (typeof cardIndex === "number" && cardIndex >= 0) {
        this.fcCardIndex = cardIndex % this.fcCards.length;
        this.fcCursorBySub.set(subtopic.id, (this.fcCardIndex + 1) % this.fcCards.length);
      } else {
        const nextIdx = (this.fcCursorBySub.get(subtopic.id) || 0) % this.fcCards.length;
        this.fcCardIndex = nextIdx;
        this.fcCursorBySub.set(subtopic.id, (nextIdx + 1) % this.fcCards.length);
      }
    } else {
      this.fcCardIndex = 0;
    }
    this.fcBannerNote = bannerNote;
    this.fcOnDone = onDone;
    this.fcElapsedMs = 0;
    this.fcFrozen = false;
    this.fcLastTickMs = Date.now();

    if (this.entryGatePending) {
      this.entryGatePending = false;
      this.fcAwaitingStart = true;
    } else {
      this.fcAwaitingStart = false;
    }

    if (typeof document !== "undefined" && document.activeElement?.blur) {
      document.activeElement.blur();
    }

    this._renderFlashcard(subtopic, bannerNote);
    if (this.active && !this.fcAwaitingStart && !this.paused) {
      this._startFlashcardLoop();
      this._startTaskTimer();
    }
  }

  _revealGatedFlashcard() {
    if (!this.fcAwaitingStart) return;
    this.fcAwaitingStart = false;
    this.fcLastTickMs = Date.now();
    this._renderFlashcard(this.fcSubtopic, this.fcBannerNote);
    if (this.active && !this.paused) {
      this._startFlashcardLoop();
      this._startTaskTimer();
    }
  }

  _startFlashcardLoop() {
    this._stopFlashcardLoop();
    this.fcLastTickMs = Date.now();

    const step = () => {
      if (!this.active || this.subView !== "FLASHCARD") {
        this._stopFlashcardLoop();
        return;
      }

      const now = Date.now();
      const delta = Math.max(0, now - this.fcLastTickMs);
      this.fcLastTickMs = now;

      if (!this.fcFrozen) {
        this.fcElapsedMs += delta;
      }

      const remaining = Math.max(0, 1 - this.fcElapsedMs / FLASHCARD_DURATION_MS);
      const fill = this.root.querySelector("#fc-progress-fill");
      if (fill) {
        fill.style.transform = `scaleX(${remaining})`;
      }

      if (this.fcElapsedMs >= FLASHCARD_DURATION_MS) {
        this._dismissFlashcard(false);
        return;
      }

      this.fcRafId = requestAnimationFrame(step);
    };

    this.fcRafId = requestAnimationFrame(step);
    // Wall-clock safety interval so timer always completes even if rAF is throttled
    this.fcIntervalId = setInterval(() => {
      if (!this.active || this.subView !== "FLASHCARD") {
        this._stopFlashcardLoop();
        return;
      }
      const now = Date.now();
      const delta = Math.max(0, now - this.fcLastTickMs);
      this.fcLastTickMs = now;
      if (!this.fcFrozen) {
        this.fcElapsedMs += delta;
      }
      const remaining = Math.max(0, 1 - this.fcElapsedMs / FLASHCARD_DURATION_MS);
      const fill = this.root.querySelector("#fc-progress-fill");
      if (fill) {
        fill.style.transform = `scaleX(${remaining})`;
      }
      if (this.fcElapsedMs >= FLASHCARD_DURATION_MS) {
        this._dismissFlashcard(false);
      }
    }, 100);
  }

  _stopFlashcardLoop() {
    if (this.fcRafId !== null) {
      cancelAnimationFrame(this.fcRafId);
      this.fcRafId = null;
    }
    if (this.fcIntervalId !== null) {
      clearInterval(this.fcIntervalId);
      this.fcIntervalId = null;
    }
  }

  _dismissFlashcard(viaSpace = false) {
    this._stopFlashcardLoop();
    if (viaSpace) {
      // Prevent held Space from leaking into the typing task
      this.suppressSpaceUntilKeyup = true;
    }
    this.fcFrozen = false;
    const cb = this.fcOnDone;
    this.fcOnDone = null;
    this.fcSubtopic = null;
    try {
      sound.dismiss();
    } catch {
      // Never block transition to the recall question
    }

    const panel = this.root.querySelector(".flashcard-entry-wrap");
    if (panel && !prefersReducedMotion()) {
      panel.classList.remove("fc-enter");
      panel.classList.add("fc-exit");
      setTimeout(() => {
        if (cb) cb();
      }, 140);
    } else if (cb) {
      cb();
    }
  }

  _startTask(task, context, topicId, subtopicId, preserveState = false) {
    this.subView = "TASK";
    this.currentTask = task;
    this.currentContext = context;
    this.currentTopicId = topicId;
    this.currentSubtopicId = subtopicId;
    if (!preserveState) {
      this.currentTaskRRBlocked = false;
      this.validator = createValidator(task.target, task.chunks, {
        symbolAutoFill: isSymbolAutoFillEnabled(),
        chunkAlts: task.chunkAlts || null
      });
      this.taskStartMs = performance.now();
    }
    this.transitioning = false;
    this._renderTask();
    this._syncSymbolBarVisibility();
    // Start timer only if it wasn't already started on the preceding flashcard
    if (!this.taskTimer) {
      this._startTaskTimer();
    }
  }

  _openHelpFlashcard() {
    if (!this.currentSubtopicId || !this.currentTask) return;
    const sub = getSubtopicById(this.currentSubtopicId);
    if (!sub) return;
    this.currentTaskRRBlocked = true;
    const savedTask = this.currentTask;
    const savedCtx = this.currentContext;
    const savedTopicId = this.currentTopicId;
    const savedSubId = this.currentSubtopicId;
    const matchedIdx = findCardIndexForBlueprint(sub, savedTask.blueprintId);
    this._showFlashcard(sub, "0 RR FOR THIS QUESTION", () => {
      this._startTask(savedTask, savedCtx, savedTopicId, savedSubId, true);
    }, matchedIdx >= 0 ? matchedIdx : (savedCtx === "LEARN" && typeof this.currentCardIndex === "number" ? this.currentCardIndex : null));
  }

  _startTaskTimer() {
    this._stopTaskTimer();
    this.taskTimer = createTaskTimer();
    this.taskTimer.start();
  }

  _stopTaskTimer() {
    if (this.taskTimer) {
      const ms = this.taskTimer.stop();
      this.taskTimer.destroy();
      this.taskTimer = null;
      return ms;
    }
    return Math.max(0, Math.round(performance.now() - this.taskStartMs));
  }

  _finishCurrentTask(outcome) {
    if (this.transitioning || !this.currentTask || !this.validator) return;
    this.transitioning = true;
    const durationMs = this._stopTaskTimer();

    const vState = this.validator.getState();
    const subId = this.currentSubtopicId;

    const ratingUpdate = applyEndlessResult(subId, {
      outcome,
      rescuedChunks: outcome === "rescued" ? vState.rescuedChunkCount : 0,
      durationMs
    });
    this.lastDeltaInfo = ratingUpdate;

    // Personal RR update (Endless Mode is rated unless help flashcard was used)
    let rrResult = { rated: false, delta: 0 };
    if (!this.currentTaskRRBlocked) {
      const wpm =
        outcome !== "skipped" && durationMs > 0
          ? Math.round((this.currentTask.target.length / 5) / (durationMs / 60000))
          : 0;
      const bossType =
        this.currentContext === "BOSS"
          ? (this.bossTierLabel === "HARD" ? "hard" : "light")
          : null;
      rrResult = applyTaskRR({
        mode: "endless",
        tier: this.currentTask.tier || 1,
        bossType,
        topicId: this.currentTopicId,
        outcome,
        rescuedChunks: outcome === "rescued" ? vState.rescuedChunkCount : 0,
        wpm,
        elapsedMs: durationMs
      });
    } else {
      showToast("0 RR — flashcard used", "info", 1400);
    }
    this.onRankResult(rrResult);

    // Update blind streak
    const e = getState().endless;
    let blindStreak = e.blindStreak || 0;
    let bestBlindStreak = e.bestBlindStreak || 0;
    if (outcome === "blind") {
      blindStreak += 1;
      if (blindStreak > bestBlindStreak) bestBlindStreak = blindStreak;
    } else {
      blindStreak = 0;
    }

    logAttempt({
      mode: "endless",
      rated: true,
      topicId: this.currentTopicId,
      subtopicId: subId,
      signature: this.currentTask.signature,
      given: this.currentTask.given || "",
      prompt: this.currentTask.prompt,
      target: this.currentTask.target,
      chunks: this.currentTask.chunks,
      chunkAlts: this.currentTask.chunkAlts || null,
      outcome,
      strikes: vState.totalStrikes,
      durationMs,
      ratingBefore: ratingUpdate.ratingBefore,
      ratingAfter: ratingUpdate.ratingAfter
    });

    // Manage remediation queue
    let remediationQueue = [...(e.remediationQueue || [])];
    const isWeak = outcome === "rescued" || outcome === "skipped";

    if (this.currentContext === "REMEDIATION") {
      remediationQueue = remediationQueue.filter((id) => id !== subId);
      if (isWeak) {
        remediationQueue.push(subId);
      }
    } else if (isWeak && !remediationQueue.includes(subId)) {
      remediationQueue.push(subId);
    }

    // Update rolling 2/3 blind window (FIFO max 3) for rated Endless questions
    const prevWin = Array.isArray(e.recentBlindWindow) ? e.recentBlindWindow : [];
    const recentBlindWindow = [...prevWin, outcome === "blind"].slice(-3);

    const patch = { blindStreak, bestBlindStreak, remediationQueue, recentBlindWindow };
    if (this.currentContext === "LEARN" || this.currentContext === "BOSS") {
      patch.phaseIndex = (e.phaseIndex || 0) + 1;
    }
    updateEndlessState(patch);

    // Visual/audio feedback
    const codeBox = this.root.querySelector("#endless-code-box");
    if (outcome === "skipped") {
      sound.error();
      if (codeBox) codeBox.classList.add("strike-flash");
    } else {
      sound.pass();
      if (codeBox) codeBox.classList.add("pass-flash");
    }

    const delayMs = outcome === "skipped" ? 260 : 220;
    this.passAdvanceTimerId = setTimeout(() => {
      if (!this.active) return;

      // Mastery drop trigger immediately after Q1 of a mastered subtopic
      if (ratingUpdate.droppedFromMastery && this.skippedFlashcardForSub.has(subId)) {
        this.skippedFlashcardForSub.delete(subId);
        const sub = getSubtopicById(subId);
        if (sub) {
          markFlashcardSeen(subId);
          const missedIdx = findCardIndexForBlueprint(sub, this.currentTask?.blueprintId);
          this._showFlashcard(sub, "Mastery dropped — quick refresher before continuing", () => {
            this._advance();
          }, missedIdx >= 0 ? missedIdx : null);
          return;
        }
      }

      // Cross-topic spaced callback injection (only outside active callback/remediation)
      if (this.currentContext !== "CALLBACK" && this.currentContext !== "REMEDIATION") {
        if (this._maybeInjectCallback()) return;
      }

      this._advance();
    }, delayMs);
  }

  _completeTopic(topic) {
    const e = getState().endless;
    const completed = [...(e.completedTopicIds || [])];
    if (!completed.includes(topic.id)) {
      completed.push(topic.id);
    }

    this.subtopicOrder = [];
    this.bossOrder = [];
    this.manualTopicId = null;
    this.skippedFlashcardForSub.clear();
    this.fcCursorBySub.clear();
    this.currentCardIndex = null;

    updateEndlessState({
      completedTopicIds: completed,
      currentTopicId: null,
      currentPhase: "LEARN",
      phaseIndex: 0,
      remediationQueue: []
    });

    sound.finish();
    showToast(`Topic Cleared: ${topic.shortTitle}`, "success");
    this.subView = "TOPIC_COMPLETE";
    this._renderTopicComplete(topic, completed.length);

    clearTimeout(this.completeTimerId);
    this.completeTimerId = setTimeout(() => {
      if (!this.active) return;
      this._advance();
    }, TOPIC_COMPLETE_BANNER_MS);
  }

  // --- Keyboard Handling ---
  _handleKeyDown(e) {
    if (!this.active) return;

    // Esc toggles pause menu in Endless Mode
    if (e.key === "Escape") {
      e.preventDefault();
      if (this.paused) {
        this.resume();
      } else {
        this.pause();
      }
      return;
    }

    if (this.paused) return;
    if (e.ctrlKey || e.metaKey) return;

    // Flashcard controls (once revealed)
    if (this.subView === "FLASHCARD") {
      if (this.fcAwaitingStart) {
        if (e.code === "Space" || e.key === " ") {
          e.preventDefault();
          if (!e.repeat) {
            this._revealGatedFlashcard();
          }
        }
        return;
      }
      if (e.code === "Space" || e.key === " ") {
        e.preventDefault();
        if (!e.repeat) {
          this.fcFrozen = !this.fcFrozen;
          if (!this.fcFrozen) {
            this.fcLastTickMs = Date.now();
          }
          this._updateFlashcardPauseUI();
        }
        return;
      }
      // Any other non-modifier key skips the flashcard to recall
      if (!e.altKey && !["Shift", "Control", "Alt", "Meta", "CapsLock", "Tab"].includes(e.key)) {
        e.preventDefault();
        if (!e.repeat) {
          this._dismissFlashcard(false);
        }
      }
      return;
    }

    if (this.subView !== "TASK" || !this.validator || this.transitioning) return;

    // Skip task (Alt+S)
    if (e.altKey && e.key.toLowerCase() === "s") {
      e.preventDefault();
      this._finishCurrentTask("skipped");
      return;
    }

    if (e.altKey) return;

    // Prevent Space from leaking immediately after dismissing flashcard
    if (this.suppressSpaceUntilKeyup && (e.code === "Space" || e.key === " ")) {
      e.preventDefault();
      return;
    }

    const NAV_KEYS = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"]);
    if (e.key === " " || e.key === "Tab" || e.key === "Enter" || NAV_KEYS.has(e.key)) {
      e.preventDefault();
    }

    // Soft keyboards on Android/iOS emit Unidentified/Process on keydown and send the char via `input`
    if (e.isComposing || e.key === "Unidentified" || e.key === "Process") {
      return;
    }

    // Prevent default for printable chars, Backspace & Delete so the hidden textarea doesn't double-fire `input`
    if (e.key.length === 1 || e.key === "Backspace" || e.key === "Delete") {
      e.preventDefault();
    }

    this._processInputKey(e.key);
  }

  _processInputKey(key) {
    if (!this.validator) return;
    const result = this.validator.processKey(key);
    if (result.action === "ignore") return;

    if (result.action === "nav") {
      this._updateCodeDisplay();
      return;
    }

    if (result.action === "commit" || result.action === "buffer") {
      sound.tick();
      this._updateCodeDisplay();
      if (result.complete) {
        const outcome = this.validator.getState().wasRescued ? "rescued" : "blind";
        this._finishCurrentTask(outcome);
      }
      return;
    }

    if (result.action === "rescue" || result.action === "strike") {
      sound.error();
      this._triggerStrikeFlash();
      this._updateCodeDisplay();
    }
  }

  _ensureSymbolBar() {
    if (this.symbolBar || typeof document === "undefined") return;
    this.symbolBar = new MobileSymbolBar({
      onInsert: (sym) => {
        if (!this.active || this.paused || this.subView !== "TASK" || this.transitioning) return;
        for (const ch of sym) {
          this._processInputKey(ch);
        }
      },
      onHint: () => {
        if (!this.active || this.paused || this.subView !== "TASK" || this.transitioning) return;
        this._processInputKey("Tab");
      },
      onSkip: () => {
        if (!this.active || this.paused || this.subView !== "TASK" || this.transitioning) return;
        this._finishCurrentTask("skipped");
      },
      onPause: () => {
        this.pause();
      },
      onAutoChange: (enabled) => {
        this.validator?.setSymbolAutoFill(enabled);
      }
    });
  }

  _syncSymbolBarVisibility() {
    const isTouchOrTablet =
      typeof window !== "undefined" &&
      ((typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches) ||
        window.innerWidth <= 1180);
    if (this.active && !this.paused && this.subView === "TASK" && isTouchOrTablet) {
      this._ensureSymbolBar();
      this.symbolBar?.show();
    } else {
      this.symbolBar?.hide();
    }
  }

  _handleKeyUp(e) {
    if (e.code === "Space" || e.key === " ") {
      this.suppressSpaceUntilKeyup = false;
    }
  }

  _triggerStrikeFlash() {
    const box = this.root.querySelector("#endless-code-box");
    if (!box) return;
    box.classList.remove("strike-flash");
    void box.offsetWidth;
    box.classList.add("strike-flash");
    setTimeout(() => box.classList.remove("strike-flash"), 200);
  }

  _updateFlashcardPauseUI() {
    const track = this.root.querySelector("#fc-progress-track");
    const badge = this.root.querySelector("#fc-pause-badge");
    if (track) track.classList.toggle("paused", this.fcFrozen);
    if (badge) badge.classList.toggle("hidden", !this.fcFrozen);
  }

  // --- Renderers ---
  _renderMetaStrip(topic, sub, rating) {
    const e = getState().endless;
    const tier = ratingToTier(rating);
    const tierCls = tier === 3 ? "tier-mastered" : "";
    const contextBadge =
      this.currentContext === "BOSS"
        ? `<span class="endless-pill boss">BOSS · ${this.bossTierLabel} · ${(e.phaseIndex || 0) + 1}/${this.bossOrder.length}</span>`
        : this.currentContext === "REMEDIATION"
          ? `<span class="endless-pill remediation">REMEDIATION · ${(e.remediationQueue || []).length} left</span>`
          : this.currentContext === "CALLBACK"
            ? `<span class="endless-pill callback">CALLBACK · ${escapeHtml(topic?.shortTitle || "")}</span>`
            : `<button type="button" class="endless-topic-btn" id="endless-topic-btn" title="Switch Topic">${escapeHtml(topic?.title || "")} ▾</button>`;

    const subLabel = sub ? `<span class="endless-pill">${escapeHtml(sub.title)}</span>` : "";
    const ratingLabel = sub
      ? `<span class="endless-pill ${tierCls}">${getTierLabel(tier)} · ${rating}</span>`
      : "";
    const zeroRrBadge =
      this.subView === "TASK" && this.currentTaskRRBlocked
        ? `<span class="endless-pill remediation">0 RR</span>`
        : "";

    return `
      <div class="endless-meta-strip">
        <div class="endless-meta-left">
          ${contextBadge}
          ${subLabel}
          ${ratingLabel}
          ${zeroRrBadge}
        </div>
        <div class="endless-meta-right">
          ${this.subView === "TASK" || (this.subView === "FLASHCARD" && !this.fcAwaitingStart) ? `
            <span class="endless-stopwatch ${this.paused ? "" : "is-running"}" id="endless-stopwatch" title="Solve timer running">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="13" r="8"></circle>
                <line x1="10" y1="2" x2="14" y2="2"></line>
                <line class="endless-stopwatch-hand" x1="12" y1="13" x2="12" y2="8"></line>
              </svg>
            </span>` : ""}
          <span class="endless-streak">streak: <strong>${e.blindStreak || 0}</strong></span>
          <span>${(e.completedTopicIds || []).length}/${TOPICS.length} cleared</span>
        </div>
      </div>
    `;
  }

  _renderFlashcard(subtopic, bannerNote) {
    const topic = getTopicById(subtopic.topicId);
    const rating = getSubtopicRating(subtopic.id);
    const remaining = Math.max(0, 1 - this.fcElapsedMs / FLASHCARD_DURATION_MS);
    const cards = Array.isArray(this.fcCards) && this.fcCards.length > 0 ? this.fcCards : normalizeFlashcards(subtopic);
    const idx = Math.min(Math.max(0, this.fcCardIndex || 0), Math.max(0, cards.length - 1));
    const fc = cards[idx] || { title: subtopic.title, rows: [], gotchas: [] };

    const eyebrowText = bannerNote ? `${subtopic.title} · ${bannerNote}` : subtopic.title;
    const counterHtml = cards.length > 1
      ? `<span class="flashcard-counter">${idx + 1}/${cards.length}</span>`
      : "";
    const skipLabel = "skip now →";

    const syntaxRowsHtml = fc.rows
      .map(
        (row) => `
          <div class="flashcard-syntax-row">
            <code class="flashcard-syntax-code">${escapeHtml(row.code)}</code>
            ${row.note ? `<span class="flashcard-syntax-note">${escapeHtml(row.note)}</span>` : ""}
          </div>
        `
      )
      .join("");

    const gotchaHtml =
      fc.gotchas.length > 0
        ? `
          <div class="flashcard-row flashcard-gotcha-section">
            <span class="flashcard-label">GOTCHA</span>
            <ul class="flashcard-gotcha-list">
              ${fc.gotchas.map((g) => `<li class="flashcard-gotcha-item">${escapeHtml(g)}</li>`).join("")}
            </ul>
          </div>
        `
        : "";

    const gateOverlay = this.fcAwaitingStart
      ? `
        <div class="flashcard-entry-overlay" id="fc-entry-gate" role="button" tabindex="0">
          <span class="flashcard-entry-label">Press <kbd>Space</kbd> to start</span>
          <span class="flashcard-entry-sub">or click anywhere here</span>
        </div>
      `
      : "";

    this.root.innerHTML = `
      <div class="endless-container">
        ${this._renderMetaStrip(topic, subtopic, rating)}
        <div class="flashcard-entry-wrap fc-enter ${this.fcAwaitingStart ? "is-gated" : ""}">
          <div class="flashcard-panel" id="fc-panel">
            <div class="flashcard-header">
              <div class="flashcard-title-group">
                <span class="flashcard-eyebrow">${escapeHtml(eyebrowText)}</span>
                <h2 class="flashcard-title">${escapeHtml(fc.title)}</h2>
              </div>
              <div class="flashcard-header-right">
                ${counterHtml}
                <span class="flashcard-pause-badge ${this.fcFrozen ? "" : "hidden"}" id="fc-pause-badge">PAUSED</span>
              </div>
            </div>

            <div class="flashcard-rows">
              <div class="flashcard-syntax-box">${syntaxRowsHtml}</div>
              ${gotchaHtml}
            </div>

            <div class="flashcard-progress-track ${this.fcFrozen ? "paused" : ""}" id="fc-progress-track">
              <div class="flashcard-progress-fill" id="fc-progress-fill" style="transform: scaleX(${remaining});"></div>
            </div>

            <div class="flashcard-hint-row">
              <span><kbd>Space</kbd> pause / resume</span>
              <span class="flashcard-hint-mid">any key to skip</span>
              <button type="button" class="action-link" id="fc-btn-skip">${skipLabel}</button>
            </div>
          </div>
          ${gateOverlay}
        </div>
      </div>
    `;

    const gateEl = this.root.querySelector("#fc-entry-gate");
    if (gateEl) {
      gateEl.addEventListener("click", () => this._revealGatedFlashcard());
    }

    const panelEl = this.root.querySelector("#fc-panel");
    if (panelEl && !this.fcAwaitingStart) {
      panelEl.addEventListener("click", (e) => {
        if (e.target.closest("#fc-btn-skip")) return;
        this.fcFrozen = !this.fcFrozen;
        if (!this.fcFrozen) {
          this.fcLastTickMs = Date.now();
        }
        this._updateFlashcardPauseUI();
      });
    }

    const skipBtn = this.root.querySelector("#fc-btn-skip");
    if (skipBtn) {
      skipBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this._dismissFlashcard(false);
      });
    }

    const topicBtn = this.root.querySelector("#endless-topic-btn");
    if (topicBtn) {
      topicBtn.addEventListener("click", () => this._openTopicPicker());
    }
  }

  _renderTask() {
    const topic = getTopicById(this.currentTopicId);
    const sub = getSubtopicById(this.currentSubtopicId);
    const rating = getSubtopicRating(this.currentSubtopicId);
    const deltaHtml = this._renderLastDelta();
    const given = (this.currentTask.given || "").trim();
    const givenHtml = given
      ? `<p class="task-given"><span class="task-given-label">Given:</span><code>${escapeHtml(given)}</code></p>`
      : "";

    this.root.innerHTML = `
      <div class="endless-container">
        ${this._renderMetaStrip(topic, sub, rating)}
        <div class="endless-task-stage">
          ${givenHtml}
          <h1 class="endless-prompt">${escapeHtml(this.currentTask.prompt)}</h1>

          <div class="endless-code-box" id="endless-code-box" tabindex="-1">
            <textarea
              class="endless-mobile-input"
              id="endless-mobile-input"
              autocapitalize="off"
              autocomplete="off"
              autocorrect="off"
              spellcheck="false"
              inputmode="text"
              enterkeyhint="next"
              aria-label="Code input"
            ></textarea>
            <div class="endless-code-display" id="endless-code-display"></div>
            <div class="focus-overlay hidden" id="endless-focus-overlay">
              <span>Click or tap to focus</span>
            </div>
          </div>

          <div class="endless-feedback-line">
            <span class="endless-strike-info" id="endless-strike-info"></span>
            ${deltaHtml}
          </div>

          <div class="task-actions">
            <button class="action-link" id="endless-btn-flashcard" title="Show flashcard (0 RR for this question)">
              flashcard <span style="opacity:0.65;">(0 RR)</span>
            </button>
            <button class="action-link" id="endless-btn-skip" title="Alt + S">
              <kbd>Alt</kbd>+<kbd>S</kbd> skip
            </button>
          </div>
        </div>
      </div>
    `;

    const fcBtn = this.root.querySelector("#endless-btn-flashcard");
    if (fcBtn) {
      fcBtn.addEventListener("click", () => this._openHelpFlashcard());
    }

    const skipBtn = this.root.querySelector("#endless-btn-skip");
    if (skipBtn) {
      skipBtn.addEventListener("click", () => this._finishCurrentTask("skipped"));
    }

    const topicBtn = this.root.querySelector("#endless-topic-btn");
    if (topicBtn) {
      topicBtn.addEventListener("click", () => this._openTopicPicker());
    }

    const codeBox = this.root.querySelector("#endless-code-box");
    const mobileInput = this.root.querySelector("#endless-mobile-input");
    const focusOverlay = this.root.querySelector("#endless-focus-overlay");
    if (codeBox && mobileInput) {
      mobileInput.addEventListener("input", (e) => {
        if (!this.active || this.paused || this.subView !== "TASK" || this.transitioning) {
          mobileInput.value = "";
          return;
        }
        // Only handle soft-keyboard/IME inputs that weren't already processed on keydown
        if (e.inputType === "deleteContentBackward") {
          this._processInputKey("Backspace");
        } else if (e.inputType === "insertLineBreak") {
          this._processInputKey("Enter");
        } else if (typeof e.data === "string" && e.data.length > 0) {
          for (const ch of e.data) {
            this._processInputKey(ch);
          }
        }
        mobileInput.value = "";
      });
      mobileInput.addEventListener("blur", () => {
        if (this.active && !this.paused && this.subView === "TASK" && !this.transitioning) {
          if (focusOverlay) focusOverlay.classList.remove("hidden");
          if (this.taskTimer) this.taskTimer.pause();
          this._syncStopwatchUI(false);
        }
      });
      mobileInput.addEventListener("focus", () => {
        if (focusOverlay) focusOverlay.classList.add("hidden");
        if (this.active && !this.paused && this.subView === "TASK" && !this.transitioning) {
          if (this.taskTimer) this.taskTimer.resume();
          this._syncStopwatchUI(true);
          this._syncSymbolBarVisibility();
          this.symbolBar?.syncPositionSoon(codeBox);
        }
      });
      codeBox.addEventListener("click", (ev) => {
        if (this.validator) {
          const displayEl = this.root.querySelector("#endless-code-display");
          const vs = this.validator.getState();
          const nextPos = resolveClickCursorPos(
            displayEl,
            "data-buf-idx",
            ev.clientX,
            ev.clientY,
            (vs.chunkBuffer || "").length
          );
          this.validator.setCursorPos(nextPos);
          this._updateCodeDisplay();
        }
        mobileInput.focus({ preventScroll: true });
      });
      if (focusOverlay) {
        focusOverlay.addEventListener("click", (e) => {
          e.stopPropagation();
          mobileInput.focus({ preventScroll: true });
        });
      }
      mobileInput.focus({ preventScroll: true });
    }

    this._updateCodeDisplay();
  }

  _renderLastDelta() {
    if (!this.lastDeltaInfo) return "";
    const { ratingBefore, ratingAfter, delta } = this.lastDeltaInfo;
    if (delta === 0) return "";
    const cls = delta > 0 ? "pos" : "neg";
    const sign = delta > 0 ? "+" : "";
    return `<span class="endless-delta-toast ${cls}">last: ${ratingBefore} → ${ratingAfter} (${sign}${delta})</span>`;
  }

  _updateCodeDisplay() {
    const display = this.root.querySelector("#endless-code-display");
    const strikeInfo = this.root.querySelector("#endless-strike-info");
    if (!display || !this.validator) return;

    const vs = this.validator.getState();
    const buf = vs.chunkBuffer || "";
    const pos = Math.max(0, Math.min(vs.cursorPos ?? buf.length, buf.length));
    const expected = vs.activeChunkText || "";

    let html = `<span class="endless-typed">${escapeHtml(vs.typed)}</span>`;
    for (let i = 0; i < pos; i++) {
      const ch = buf[i];
      const ok = i < expected.length && ch === expected[i];
      html += `<span class="${ok ? "endless-typed" : "endless-wrong-char"}" data-buf-idx="${i}">${escapeHtml(ch)}</span>`;
    }
    html += `<span class="endless-caret"></span>`;
    for (let i = pos; i < buf.length; i++) {
      const ch = buf[i];
      const ok = i < expected.length && ch === expected[i];
      html += `<span class="${ok ? "endless-typed" : "endless-wrong-char"}" data-buf-idx="${i}">${escapeHtml(ch)}</span>`;
    }

    if (vs.showGhost && vs.ghostText) {
      html += `<span class="endless-ghost">${escapeHtml(vs.ghostText)}</span>`;
    } else if (vs.waitingForNewline) {
      html += `<span class="endless-newline-hint">↵ press Space</span>`;
    } else if (vs.typed.length === 0 && !vs.chunkBuffer) {
      html += `<span class="endless-blind-placeholder">Type solution from memory...</span>`;
    }

    display.innerHTML = html;

    if (strikeInfo) {
      if (vs.showGhost) {
        strikeInfo.className = "endless-strike-info ghost-on";
        strikeInfo.textContent = `chunk ghost active · strikes: ${vs.totalStrikes}`;
      } else if (vs.chunkStrikes === 1) {
        strikeInfo.className = "endless-strike-info warn";
        strikeInfo.textContent = `strike 1/2 — one more reveals active chunk`;
      } else if (vs.waitingForNewline) {
        strikeInfo.className = "endless-strike-info";
        strikeInfo.textContent = `end of line — press Space to auto-indent`;
      } else {
        strikeInfo.className = "endless-strike-info";
        strikeInfo.textContent = vs.totalStrikes > 0 ? `strikes: ${vs.totalStrikes}` : "";
      }
    }
  }

  selectTopic(topicId) {
    const topic = getTopicById(topicId);
    if (!topic) return;

    this._stopFlashcardLoop();
    this._stopTaskTimer();
    clearTimeout(this.passAdvanceTimerId);
    clearTimeout(this.completeTimerId);
    this.paused = false;
    this.pausedAtMs = 0;
    this.transitioning = false;
    this.currentTaskRRBlocked = false;
    this.skippedFlashcardForSub.clear();
    this.fcCursorBySub.clear();
    this.currentCardIndex = null;
    this.subtopicOrder = [];
    this.bossOrder = [];
    this.currentTask = null;
    this.currentContext = "LEARN";
    this.bossTierLabel = "LIGHT";
    this.currentTopicId = topic.id;
    this.manualTopicId = topic.id;
    this.currentSubtopicId = null;
    this.fcSubtopic = null;
    this.fcOnDone = null;
    this.fcBannerNote = null;
    this.fcElapsedMs = 0;
    this.fcFrozen = false;
    this.fcAwaitingStart = false;
    this.validator = null;
    this.lastDeltaInfo = null;

    updateEndlessState({
      currentBand: topic.band,
      currentTopicId: topic.id,
      currentPhase: "LEARN",
      phaseIndex: 0,
      remediationQueue: []
    });

    this._notifyBand();
    showToast(`Topic: ${topic.shortTitle}`, "info", 1400);
    if (this.active) {
      this._advance();
    }
  }

  _openTopicPicker() {
    if (!this.active || typeof document === "undefined") return;
    const wasPaused = this.paused;
    if (!wasPaused) {
      this.paused = true;
      this.pausedAtMs = performance.now();
      if (this.taskTimer) this.taskTimer.pause();
    this._syncStopwatchUI(false);
      if (this.subView === "FLASHCARD") {
        this.fcFrozen = true;
        this._updateFlashcardPauseUI();
      }
    }

    const e = getState().endless;
    const completed = new Set(e.completedTopicIds || []);
    const modal = document.createElement("div");
    modal.className = "endless-pause-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Select Endless Topic");

    const buttonsHtml = TOPICS.map((t, idx) => {
      const isCur = t.id === e.currentTopicId;
      const isDone = completed.has(t.id);
      const tag = isCur ? "current" : isDone ? "cleared" : `B${t.band}`;
      return `
        <button type="button" class="btn-secondary" data-pick-topic="${t.id}" style="display:flex;justify-content:space-between;align-items:center;">
          <span>${idx + 1}. ${escapeHtml(t.title)}</span>
          <span style="font-size:0.72rem;color:${isCur ? "var(--accent)" : isDone ? "var(--success)" : "var(--text-sub)"};">${tag}</span>
        </button>
      `;
    }).join("");

    modal.innerHTML = `
      <div class="endless-pause-card" style="max-width:420px;">
        <div>
          <p class="endless-pause-eyebrow">ENDLESS MODE</p>
          <h2 class="endless-pause-title">Select Topic</h2>
        </div>
        <div class="endless-pause-actions">
          ${buttonsHtml}
          <button type="button" class="btn-secondary" id="topic-picker-close" style="margin-top:4px;opacity:0.8;">Cancel (Esc)</button>
        </div>
      </div>
    `;

    const closeOnly = () => {
      window.removeEventListener("keydown", onKey, true);
      animateModalClose(modal, () => {
        modal.remove();
        if (!wasPaused) this.resume();
      }, 140);
    };

    const onKey = (ev) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        ev.stopPropagation();
        closeOnly();
      }
    };

    window.addEventListener("keydown", onKey, true);
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) closeOnly();
    });
    modal.querySelector("#topic-picker-close")?.addEventListener("click", closeOnly);
    modal.querySelectorAll("[data-pick-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.dataset.pickTopic;
        window.removeEventListener("keydown", onKey, true);
        modal.remove();
        this.selectTopic(tid);
      });
    });

    document.body.appendChild(modal);
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => modal.classList.add("is-open"));
      });
    } else {
      modal.classList.add("is-open");
    }
  }

  _renderTopicComplete(topic, totalCompleted) {
    this.root.innerHTML = `
      <div class="endless-container">
        <div class="topic-complete-banner">
          <p class="topic-complete-eyebrow">TOPIC COMPLETE · ${totalCompleted}/${TOPICS.length}</p>
          <h2 class="topic-complete-title">${escapeHtml(topic.title)}</h2>
          <p class="topic-complete-sub">Advancing to next topic...</p>
        </div>
      </div>
    `;
  }

  _renderAllDone() {
    const e = getState().endless;
    this.root.innerHTML = `
      <div class="endless-container">
        <div class="endless-all-done">
          <p class="topic-complete-eyebrow">ALL ${TOPICS.length} TOPICS CLEARED</p>
          <h2 class="topic-complete-title">v1 Curriculum Complete</h2>
          <p class="topic-complete-sub">Best blind streak: ${e.bestBlindStreak || 0} · Use Library or Blitz to keep sharpening, or check Stats to drill weak subtopics.</p>
        </div>
      </div>
    `;
  }
}
