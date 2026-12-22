// 60s Blitz Mode Engine (Unified C++ Curriculum, Topic Scope Picker,
// Progressive Round Difficulty, Unrated & Rating-Isolated)

import { TOPICS, getAllSubtopics, getTopicById } from "../curriculum/topics/index.js";
import { generateQuestion } from "../curriculum/generator.js";
import { getSubtopicRating } from "../curriculum/rating.js";
import { getState, updateBlitzState, saveBlitzPB, logAttempt } from "../storage.js";
import { isTaskSolved } from "./matcher.js";
import { sound } from "../audio.js";
import { prefersReducedMotion, animateDirectionalEnter, animateModalClose, buildPauseModalMarkup, resolveClickCursorPos, updateSlidingPill } from "../ui/transitions.js";
import { applyTaskRR, applyBlitzRoundBonus } from "../core/rankEngine.js";
import { MobileSymbolBar, isSymbolAutoFillEnabled } from "../core/mobileInput.js";
import { AUTO_FILL_TOKENS, lineStartOf, lineEndOf, moveCursorVertical } from "../core/inputValidator.js";

const BLITZ_SECONDS = 60;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Progressive round difficulty distribution:
 * Round 1:  70% T1 / 30% T2
 * Round 2:  20% T1 / 60% T2 / 20% T3
 * Round 3+: 40% T2 / 60% T3
 */
export function pickTierForRound(round, rng = Math.random) {
  const r = rng();
  if (round <= 1) {
    return r < 0.7 ? 1 : 2;
  }
  if (round === 2) {
    if (r < 0.2) return 1;
    if (r < 0.8) return 2;
    return 3;
  }
  return r < 0.4 ? 2 : 3;
}

export function getRoundFocusLabel(round) {
  if (round <= 1) return `Round ${round} · T1 Focus`;
  if (round === 2) return `Round ${round} · T2 Focus`;
  return `Round ${round} · T3 Focus`;
}

export class BlitzEngine {
  constructor(els, options = {}) {
    this.el = els;
    this.onNavigate = options.onNavigate || (() => {});
    this.onRankResult = options.onRankResult || (() => {});
    this.active = false;
    this.paused = false;
    this.pausedAtMs = 0;
    this.pauseEl = null;

    const savedBlitz = getState().blitz || {};
    this.selectedTopics =
      Array.isArray(savedBlitz.selectedTopics) && savedBlitz.selectedTopics.length > 0
        ? [...savedBlitz.selectedTopics]
        : ["all"];

    this.mode = "blitz"; // "blitz" | "infinite"
    this.ghostMode = false;
    this.blitzRound = 1;
    this.revisionPool = null;

    this.running = false;
    this.finished = false;
    this.timeLeft = BLITZ_SECONDS;
    this.timerId = null;
    this.startTimeMs = 0;
    this.endTimeMs = 0;

    this.subtopicQueue = [];
    this.currentTask = null;
    this.cursorPos = 0;
    this.taskStartMs = 0;
    this.taskErrors = 0;
    this.taskHinted = false;

    this.solvedCount = 0;
    this.totalKeystrokes = 0;
    this.correctKeystrokes = 0;
    this.solvedChars = 0;
    this.history = [];
    this.caretIdleTimer = null;
    this.scopeOpen = false;
    this.scopeCloseTimer = null;

    this._onDocClick = (e) => {
      if (this.scopeOpen && this.el.scopeDropdown && !this.el.scopeDropdown.contains(e.target)) {
        this._closeScopeMenu();
      }
    };

    this._bindEvents();
    this._renderScopeSelect();
    this.updateRoundBadge();
    this.resetSession(false, false);
  }

  _bindEvents() {
    this.el.hiddenInput.addEventListener("input", (e) => {
      if (!this.active || this.finished) return;
      this._processBlitzInput(e.inputType);
    });

    this.el.hiddenInput.addEventListener("focus", () => {
      this._syncSymbolBarVisibility();
      this.symbolBar?.syncPositionSoon(this.el.codeBox);
    });

    this.el.hiddenInput.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        return;
      }
      if (e.key === "Enter" && this.active && !this.finished && !this.paused) {
        e.preventDefault();
        this.handleSkip();
        return;
      }
      if (!this.active || this.finished || this.paused) return;

      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        this._handleCursorNav(e.key);
        return;
      }

      if (e.key === "Backspace") {
        e.preventDefault();
        const val = this.el.hiddenInput.value;
        if (this.cursorPos > 0) {
          this.el.hiddenInput.value = val.slice(0, this.cursorPos - 1) + val.slice(this.cursorPos);
          this.cursorPos -= 1;
          this._syncTextareaSelection();
          this._renderCodeDisplay(this.el.hiddenInput.value);
        }
        return;
      }

      if (e.key === "Delete") {
        e.preventDefault();
        const val = this.el.hiddenInput.value;
        if (this.cursorPos < val.length) {
          this.el.hiddenInput.value = val.slice(0, this.cursorPos) + val.slice(this.cursorPos + 1);
          this._syncTextareaSelection();
          this._renderCodeDisplay(this.el.hiddenInput.value);
        }
      }
    });

    this.el.hiddenInput.addEventListener("blur", () => {
      if (this.active && !this.finished && !this.paused) {
        this.el.focusOverlay.classList.remove("hidden");
        if (this.running && !this.blurredAtMs) {
          this.blurredAtMs = performance.now();
          clearInterval(this.timerId);
        }
      }
    });

    this.el.codeBox.addEventListener("click", (ev) => {
      const typed = this.el.hiddenInput.value;
      const nextPos = Math.min(
        typed.length,
        resolveClickCursorPos(this.el.codeDisplay, "data-char-idx", ev.clientX, ev.clientY, typed.length)
      );
      this.cursorPos = nextPos;
      this.focusInput();
      this._syncTextareaSelection();
      if (this.currentTask && !this.finished) {
        this._renderCodeDisplay(typed);
      }
    });
    this.el.focusOverlay.addEventListener("click", () => this.focusInput());

    this.el.modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.dataset.mode;
        if (nextMode === this.mode) return;
        const dir = nextMode === "infinite" ? "right" : "left";
        this.mode = nextMode;
        this.el.modeButtons.forEach((b) => b.classList.toggle("active", b === btn));
        this._syncModePill();
        this.resetSession(false, false);
        if (this.active) {
          this.el.hiddenInput.blur();
          this.el.focusOverlay.classList.remove("hidden");
          animateDirectionalEnter(this.el.arenaView, dir, "view");
        }
      });
    });

    this.el.toggleGhost.addEventListener("click", () => this.toggleGhostMode());
    this.el.btnHint.addEventListener("click", () => this.showHint());
    this.el.btnSkip.addEventListener("click", () => this.handleSkip());
    this.el.btnRestart.addEventListener("click", () => this.resetSession(false, true));
    this.el.btnFinish.addEventListener("click", () => this.finishSession());
    this.el.btnPlayAgain.addEventListener("click", () => this.resetSession(false, true));

    if (this.el.scopeTrigger) {
      this.el.scopeTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.scopeOpen) {
          this._closeScopeMenu();
        } else {
          this._openScopeMenu();
        }
      });
    }

    document.addEventListener("click", this._onDocClick);

    if (this.el.btnResetRound) {
      this.el.btnResetRound.addEventListener("click", () => {
        this.blitzRound = 1;
        this.updateRoundBadge();
        this.resetSession(false, this.active);
      });
    }
  }

  _getScopeLabel(val) {
    if (val === "all") return `All Topics (1–${TOPICS.length})`;
    if (val === "weakest") return "Weakest Topics";
    const idx = TOPICS.findIndex((t) => t.id === val);
    if (idx >= 0) return `${idx + 1}. ${TOPICS[idx].shortTitle}`;
    return `All Topics (1–${TOPICS.length})`;
  }

  _renderScopeSelect() {
    if (!this.el.scopeMenu) return;
    const current = this.selectedTopics[0] || "all";

    if (this.el.scopeLabel) {
      this.el.scopeLabel.textContent = this._getScopeLabel(current);
    }

    const itemsHtml = [
      `<button type="button" class="ct-dropdown-item ${current === "all" ? "active" : ""}" data-scope="all" role="option" aria-selected="${current === "all"}">
        <span>All Topics</span><span class="ct-dropdown-item-meta">1–${TOPICS.length}</span>
      </button>`,
      `<button type="button" class="ct-dropdown-item ${current === "weakest" ? "active" : ""}" data-scope="weakest" role="option" aria-selected="${current === "weakest"}">
        <span>Weakest Topics</span><span class="ct-dropdown-item-meta">adaptive</span>
      </button>`,
      `<div class="ct-dropdown-sep" role="separator"></div>`,
      ...TOPICS.map((t, idx) => {
        const isActive = current === t.id;
        return `<button type="button" class="ct-dropdown-item ${isActive ? "active" : ""}" data-scope="${t.id}" role="option" aria-selected="${isActive}">
          <span>${idx + 1}. ${escapeHtml(t.shortTitle)}</span><span class="ct-dropdown-item-meta">B${t.band}</span>
        </button>`;
      })
    ];

    this.el.scopeMenu.innerHTML = itemsHtml.join("");
    this.el.scopeMenu.querySelectorAll("[data-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.scope;
        this._closeScopeMenu();
        this.setTopicScope([val]);
      });
    });
  }

  _openScopeMenu() {
    if (!this.el.scopeMenu || !this.el.scopeDropdown) return;
    clearTimeout(this.scopeCloseTimer);
    this.scopeOpen = true;
    this._renderScopeSelect();
    this.el.scopeDropdown.classList.add("is-open");
    this.el.scopeTrigger?.setAttribute("aria-expanded", "true");
    this.el.scopeMenu.classList.remove("hidden", "is-closing");
    if (!prefersReducedMotion()) {
      this.el.scopeMenu.classList.remove("is-opening");
      void this.el.scopeMenu.offsetWidth;
      this.el.scopeMenu.classList.add("is-opening");
    }
  }

  _closeScopeMenu() {
    if (!this.scopeOpen || !this.el.scopeMenu || !this.el.scopeDropdown) return;
    this.scopeOpen = false;
    this.el.scopeDropdown.classList.remove("is-open");
    this.el.scopeTrigger?.setAttribute("aria-expanded", "false");
    if (prefersReducedMotion()) {
      this.el.scopeMenu.classList.add("hidden");
      return;
    }
    this.el.scopeMenu.classList.remove("is-opening");
    this.el.scopeMenu.classList.add("is-closing");
    this.scopeCloseTimer = setTimeout(() => {
      this.el.scopeMenu.classList.add("hidden");
      this.el.scopeMenu.classList.remove("is-closing");
    }, 130);
  }

  setTopicScope(topicIds) {
    this.selectedTopics = Array.isArray(topicIds) && topicIds.length > 0 ? [...topicIds] : ["all"];
    this.blitzRound = 1;
    updateBlitzState({ selectedTopics: this.selectedTopics });
    this._renderScopeSelect();
    this.updateRoundBadge();
    this.resetSession(false, this.active);
  }

  drillTopic(topicId) {
    this.setTopicScope([topicId]);
  }

  updateRoundBadge() {
    if (this.el.roundBadge) {
      this.el.roundBadge.textContent = getRoundFocusLabel(this.blitzRound);
    }
  }

  _syncModePill() {
    if (!this.el.modeContainer || !this.el.modePill) return;
    const activeBtn = Array.from(this.el.modeButtons).find((b) => b.dataset.mode === this.mode);
    updateSlidingPill(this.el.modeContainer, activeBtn, this.el.modePill);
  }

  activate() {
    this.active = true;
    this.el.arenaView.classList.toggle("hidden", this.finished);
    this.el.resultsView.classList.toggle("hidden", !this.finished);
    this._updatePBDisplay();
    this.updateRoundBadge();
    requestAnimationFrame(() => this._syncModePill());
    if (!this.finished && !this.running) {
      this.el.focusOverlay.classList.remove("hidden");
    } else if (!this.finished) {
      this.focusInput();
    }
    this._syncSymbolBarVisibility();
  }

  deactivate() {
    this.active = false;
    this.paused = false;
    this.pausedAtMs = 0;
    this._hidePauseMenu(true);
    this._closeScopeMenu();
    this.symbolBar?.hide();
    clearInterval(this.timerId);
    this.running = false;
  }

  pause() {
    if (!this.active || this.paused) return;
    this.paused = true;
    this.pausedAtMs = performance.now();
    clearInterval(this.timerId);
    this.el.focusOverlay?.classList.add("hidden");
    this.symbolBar?.hide();
    this._showPauseMenu();
  }

  resume() {
    if (!this.paused) return;
    const pauseDuration = Math.max(0, performance.now() - this.pausedAtMs);
    this.paused = false;
    this.pausedAtMs = 0;
    this._hidePauseMenu();

    if (this.running) {
      this.startTimeMs += pauseDuration;
      this.taskStartMs += pauseDuration;
      this._startTimerInterval();
    }
    if (!this.finished) this.focusInput();
    this._syncSymbolBarVisibility();
  }

  _syncTextareaSelection() {
    try {
      this.el.hiddenInput.setSelectionRange(this.cursorPos, this.cursorPos);
    } catch {
      // ignore if hiddenInput is not selectable
    }
  }

  _handleCursorNav(key) {
    const val = this.el.hiddenInput.value;
    if (key === "ArrowLeft") this.cursorPos = Math.max(0, this.cursorPos - 1);
    else if (key === "ArrowRight") this.cursorPos = Math.min(val.length, this.cursorPos + 1);
    else if (key === "ArrowUp") this.cursorPos = moveCursorVertical(val, this.cursorPos, -1);
    else if (key === "ArrowDown") this.cursorPos = moveCursorVertical(val, this.cursorPos, 1);
    else if (key === "Home") this.cursorPos = lineStartOf(val, this.cursorPos);
    else if (key === "End") this.cursorPos = lineEndOf(val, this.cursorPos);
    this._syncTextareaSelection();
    this._pulseCaret();
    this._renderCodeDisplay(val);
  }

  _processBlitzInput(inputType = "insertText") {
    this._startTimerIfNeeded();
    this._pulseCaret();

    let val = this.el.hiddenInput.value;
    const sel = this.el.hiddenInput.selectionStart;
    this.cursorPos = Math.max(0, Math.min(typeof sel === "number" ? sel : val.length, val.length));
    const target = this.currentTask.target;
    const isInsert = inputType && inputType.startsWith("insert") && val.length > 0;

    if (isInsert) {
      const idx = Math.max(0, this.cursorPos - 1);
      this.totalKeystrokes += 1;

      if (!this.ghostMode || (idx < target.length && val[idx] === target[idx])) {
        this.correctKeystrokes += 1;
        sound.tick();
      } else {
        this.taskErrors += 1;
        sound.error();
      }

      // Automatic symbol auto-fill when auto: on and typed prefix matches cleanly at end of buffer
      if (isSymbolAutoFillEnabled() && this.cursorPos === val.length && val === target.slice(0, val.length)) {
        let pos = val.length;
        let lastTok = null;
        while (pos < target.length) {
          const tok = AUTO_FILL_TOKENS.find((t) => target.startsWith(t, pos));
          if (!tok) break;
          lastTok = tok;
          pos += tok.length;
        }
        if (pos > val.length) {
          if ((lastTok === "," || lastTok === ";") && target[pos] === " ") {
            pos += 1;
          }
          val = target.slice(0, pos);
          this.el.hiddenInput.value = val;
          this.cursorPos = val.length;
          this._syncTextareaSelection();
        }
      }
    }

    this._renderCodeDisplay(val);
    this._updateHUD();

    if (isTaskSolved(val, this.currentTask)) {
      this._handlePass();
    }
  }

  _ensureSymbolBar() {
    if (this.symbolBar || typeof document === "undefined") return;
    this.symbolBar = new MobileSymbolBar({
      onInsert: (sym) => {
        if (!this.active || this.paused || this.finished) return;
        const val = this.el.hiddenInput.value;
        const pos = Math.max(0, Math.min(this.cursorPos, val.length));
        this.el.hiddenInput.value = val.slice(0, pos) + sym + val.slice(pos);
        this.cursorPos = pos + sym.length;
        this._syncTextareaSelection();
        this._processBlitzInput("insertText");
        this.focusInput();
      },
      onHint: () => {
        if (!this.active || this.paused || this.finished) return;
        this.showHint();
      },
      onSkip: () => {
        if (!this.active || this.paused || this.finished) return;
        this.handleSkip();
      },
      onPause: () => {
        this.pause();
      },
      onAutoChange: () => {}
    });
  }

  _syncSymbolBarVisibility() {
    const isTouchOrTablet =
      typeof window !== "undefined" &&
      ((typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches) ||
        window.innerWidth <= 1180);
    if (this.active && !this.paused && !this.finished && isTouchOrTablet) {
      this._ensureSymbolBar();
      this.symbolBar?.show();
    } else {
      this.symbolBar?.hide();
    }
  }

  _showPauseMenu() {
    this._hidePauseMenu(true);
    if (typeof document === "undefined") return;

    const overlay = document.createElement("div");
    overlay.className = "endless-pause-backdrop";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Blitz Mode Paused");
    overlay.innerHTML = buildPauseModalMarkup({
      eyebrow: this.mode === "infinite" ? "INFINITE MODE" : "BLITZ MODE",
      subtitle: `${this.solvedCount} tasks solved · ${this.mode === "infinite" ? "no limit" : `${Math.ceil(this.timeLeft)}s left`}`,
      switchTarget: "endless",
      switchLabel: "Endless",
      actionsHtml: `
        <button class="btn-secondary pause-resume-btn" id="blitz-pause-resume">Resume (Esc)</button>
        <button class="btn-secondary" id="blitz-pause-restart">Restart Run</button>
      `
    });

    overlay.querySelector("#blitz-pause-resume")?.addEventListener("click", () => this.resume());
    overlay.querySelector("#blitz-pause-restart")?.addEventListener("click", () => {
      this.paused = false;
      this._hidePauseMenu(true);
      this.resetSession(false, true);
    });
    overlay.querySelectorAll("[data-pause-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetView = btn.dataset.pauseNav;
        this.paused = false;
        this._hidePauseMenu(true);
        this.onNavigate(targetView);
      });
    });

    overlay.addEventListener("click", (ev) => {
      if (ev.target === overlay) this.resume();
    });

    document.body.appendChild(overlay);
    this.pauseEl = overlay;
    if (prefersReducedMotion()) {
      overlay.classList.add("is-open");
    } else {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (this.pauseEl === overlay) overlay.classList.add("is-open");
        });
      });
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

  handleKeyDown(e) {
    if (!this.active) return false;

    if (e.key === "Escape") {
      e.preventDefault();
      if (this.scopeOpen) {
        this._closeScopeMenu();
        this.focusInput();
        return true;
      }
      if (this.paused) {
        this.resume();
      } else {
        this.pause();
      }
      return true;
    }

    if (this.paused) return false;

    if (e.key === "Enter" && !this.finished && !this.scopeOpen && document.activeElement !== this.el.scopeTrigger) {
      e.preventDefault();
      this.handleSkip();
      return true;
    }

    if (e.ctrlKey && e.key.toLowerCase() === "g") {
      e.preventDefault();
      this.toggleGhostMode();
      return true;
    }

    if (e.ctrlKey && e.key.toLowerCase() === "h") {
      e.preventDefault();
      this.showHint();
      return true;
    }

    if ((e.altKey && e.key.toLowerCase() === "s") || (e.ctrlKey && e.key === "ArrowRight")) {
      e.preventDefault();
      this.handleSkip();
      return true;
    }

    if (
      !this.finished &&
      !this.scopeOpen &&
      document.activeElement !== this.el.hiddenInput &&
      document.activeElement !== this.el.scopeTrigger &&
      e.key.length === 1 &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      this.focusInput();
    }
    return false;
  }

  handleResize() {
    if (this.active) {
      this._syncModePill();
      if (!this.finished && this.currentTask) {
        this._renderCodeDisplay(this.el.hiddenInput.value);
      }
    }
  }

  _getScopedSubtopics() {
    const allSubs = getAllSubtopics();
    const sel = this.selectedTopics || ["all"];

    if (sel.includes("all")) {
      return allSubs;
    }

    if (sel.includes("weakest")) {
      const sorted = [...allSubs].sort(
        (a, b) => getSubtopicRating(a.id) - getSubtopicRating(b.id)
      );
      return sorted.slice(0, Math.min(8, sorted.length));
    }

    const filtered = allSubs.filter((s) => sel.includes(s.topicId));
    return filtered.length > 0 ? filtered : allSubs;
  }

  _nextTask() {
    if (this.revisionPool && this.revisionPool.length > 0) {
      if (this.subtopicQueue.length === 0) {
        this.subtopicQueue = shuffle(this.revisionPool);
      }
      return this.subtopicQueue.pop();
    }

    if (this.subtopicQueue.length === 0) {
      this.subtopicQueue = shuffle(this._getScopedSubtopics());
    }
    const sub = this.subtopicQueue.pop();
    const preferredTier = pickTierForRound(this.blitzRound);
    return generateQuestion(sub, {
      topicId: sub.topicId,
      subtopicId: sub.id,
      preferredTier
    });
  }

  _formatElapsed(sec) {
    const totalSec = Math.max(0, Math.floor(sec));
    const mins = Math.floor(totalSec / 60);
    const remSec = totalSec % 60;
    return `${mins}:${String(remSec).padStart(2, "0")}`;
  }

  _updatePBDisplay() {
    if (this.mode === "infinite") {
      this.el.taskPb.textContent = "∞ no time limit";
      return;
    }
    const pb = getState().blitz?.pb;
    this.el.taskPb.textContent =
      pb && (pb.tpm > 0 || pb.wpm > 0)
        ? `PB: ${pb.tpm.toFixed(1)} tasks/m · ${pb.wpm} wpm`
        : "PB: —";
  }

  resetSession(keepRevisionPool = false, shouldFocus = true) {
    clearInterval(this.timerId);
    if (!keepRevisionPool) {
      this.revisionPool = null;
    }

    this.running = false;
    this.finished = false;
    this.timeLeft = BLITZ_SECONDS;
    this.startTimeMs = 0;
    this.endTimeMs = 0;
    this.blurredAtMs = 0;
    this.solvedCount = 0;
    this.totalKeystrokes = 0;
    this.correctKeystrokes = 0;
    this.solvedChars = 0;
    this.history = [];
    this.subtopicQueue = [];

    if (this.active) {
      this.el.resultsView.classList.add("hidden");
      this.el.arenaView.classList.remove("hidden");
    }

    this.el.hudTimerWrap.classList.remove("low-time");
    this.el.hudTimerLabel.textContent = this.mode === "infinite" ? "elapsed" : "sec";
    this.el.btnFinish.classList.toggle("hidden", this.mode !== "infinite");
    this.el.btnPlayAgain.textContent =
      this.mode === "infinite" ? "New Infinite Run (Esc)" : `Next 60s Blitz (Esc)`;
    this.el.revisionModePill.classList.toggle("hidden", !this.revisionPool);
    if (this.el.revisionModePill) {
      this.el.revisionModePill.title = "Click to exit Revision Mode";
      this.el.revisionModePill.style.cursor = "pointer";
      this.el.revisionModePill.textContent = "REVISION MODE · exit ×";
      this.el.revisionModePill.onclick = () => this.resetSession(false, true);
    }

    this.updateRoundBadge();
    this._updatePBDisplay();
    this._loadNextTask();
    this._updateHUD();
    if (shouldFocus && this.active) this.focusInput();
  }

  _startTimerIfNeeded() {
    if (this.running || this.finished || !this.active || this.paused) return;
    this.running = true;
    this.startTimeMs = performance.now();
    this.taskStartMs = this.startTimeMs;
    this._startTimerInterval();
  }

  _startTimerInterval() {
    clearInterval(this.timerId);
    if (this.mode === "infinite") {
      this.timerId = setInterval(() => this._updateHUD(), 200);
      return;
    }

    this.timerId = setInterval(() => {
      const elapsed = (performance.now() - this.startTimeMs) / 1000;
      this.timeLeft = Math.max(0, BLITZ_SECONDS - elapsed);

      if (this.timeLeft <= 10) {
        this.el.hudTimerWrap.classList.add("low-time");
      }

      this._updateHUD();

      if (this.timeLeft <= 0) {
        this.finishSession();
      }
    }, 100);
  }

  _loadNextTask() {
    this.currentTask = this._nextTask();
    this.taskStartMs = performance.now();
    this.taskErrors = 0;
    this.taskHinted = false;

    const topic = getTopicById(this.currentTask.topicId);
    const tierTag = this.currentTask.tier ? ` · T${this.currentTask.tier}` : "";
    this.el.taskCategory.textContent = `${topic ? topic.shortTitle : "C++"}${tierTag}`;
    const given = (this.currentTask.given || "").trim();
    if (this.el.taskGiven && this.el.taskGivenText) {
      if (given) {
        this.el.taskGivenText.textContent = given;
        this.el.taskGiven.classList.remove("hidden");
      } else {
        this.el.taskGivenText.textContent = "";
        this.el.taskGiven.classList.add("hidden");
      }
    }
    this.el.taskPrompt.textContent = this.currentTask.prompt;
    this.el.hintBanner.classList.add("hidden");
    this.el.hintText.textContent = this.currentTask.target;

    this.el.hiddenInput.value = "";
    this.cursorPos = 0;
    this._renderCodeDisplay("");
  }

  _flashBox(className) {
    this.el.codeBox.classList.remove("flash-pass", "flash-skip");
    void this.el.codeBox.offsetWidth;
    this.el.codeBox.classList.add(className);
    setTimeout(() => this.el.codeBox.classList.remove(className), 220);
  }

  _logBlitzAttempt(outcome, durationMs) {
    if (!this.currentTask) return;
    logAttempt({
      mode: "blitz",
      rated: false,
      topicId: this.currentTask.topicId || "",
      subtopicId: this.currentTask.subtopicId || "",
      signature: this.currentTask.signature || "",
      given: this.currentTask.given || "",
      prompt: this.currentTask.prompt,
      target: this.currentTask.target,
      chunks: this.currentTask.chunks || [this.currentTask.target],
      chunkAlts: this.currentTask.chunkAlts || null,
      outcome,
      strikes: this.taskErrors,
      durationMs,
      ratingBefore: null,
      ratingAfter: null
    });
  }

  _handlePass() {
    const durationSec = (performance.now() - this.taskStartMs) / 1000;
    const outcome = this.taskHinted || this.taskErrors >= 2 ? "rescued" : "blind";

    this.solvedCount += 1;
    this.solvedChars += this.currentTask.target.length;
    this.history.push({
      task: this.currentTask,
      status: "solved",
      durationSec,
      errors: this.taskErrors,
      hinted: this.taskHinted
    });

    this._logBlitzAttempt(outcome, Math.round(durationSec * 1000));

    if (!this.revisionPool && !this.ghostMode) {
      const taskWpm =
        durationSec > 0 ? Math.round((this.currentTask.target.length / 5) / (durationSec / 60)) : 0;
      const rescuedChunks = outcome === "rescued" ? Math.max(1, this.taskErrors >= 3 ? 3 : 2) : 0;
      const rrResult = applyTaskRR({
        mode: "blitz",
        tier: this.currentTask.tier || 1,
        topicId: this.currentTask.topicId || "",
        outcome,
        rescuedChunks,
        wpm: taskWpm,
        elapsedMs: Math.round(durationSec * 1000)
      });
      this.onRankResult(rrResult);
    }

    sound.pass();
    this._flashBox("flash-pass");
    this._loadNextTask();
    this._updateHUD();
  }

  handleSkip() {
    if (!this.active || this.finished) return;
    this._startTimerIfNeeded();

    const durationSec = (performance.now() - this.taskStartMs) / 1000;
    this.history.push({
      task: this.currentTask,
      status: "skipped",
      durationSec,
      errors: this.taskErrors,
      hinted: this.taskHinted
    });

    this._logBlitzAttempt("skipped", Math.round(durationSec * 1000));

    if (!this.revisionPool && !this.ghostMode) {
      const rrResult = applyTaskRR({
        mode: "blitz",
        tier: this.currentTask.tier || 1,
        outcome: "skipped",
        rescuedChunks: 0,
        wpm: 0
      });
      this.onRankResult(rrResult);
    }

    sound.error();
    this._flashBox("flash-skip");
    this._loadNextTask();
    this._updateHUD();
    this.focusInput();
  }

  showHint() {
    if (!this.active || this.finished || !this.currentTask) return;
    this.taskHinted = true;
    this.el.hintBanner.classList.remove("hidden");
    this.focusInput();
  }

  _getElapsedSec() {
    if (this.running) {
      return Math.max(0.5, (performance.now() - this.startTimeMs) / 1000);
    }
    if (this.finished) {
      if (this.mode === "infinite") {
        return this.startTimeMs > 0 ? Math.max(0.5, (this.endTimeMs - this.startTimeMs) / 1000) : 0;
      }
      return BLITZ_SECONDS;
    }
    return 0;
  }

  _calcMetrics() {
    const elapsedSec = this._getElapsedSec();
    const elapsedMin = elapsedSec / 60;
    const tpm = elapsedMin > 0 ? this.solvedCount / elapsedMin : 0;
    const wpm = elapsedMin > 0 ? Math.round((this.correctKeystrokes / 5) / elapsedMin) : 0;
    const acc =
      this.totalKeystrokes > 0
        ? Math.round((this.correctKeystrokes / this.totalKeystrokes) * 100)
        : 100;
    return { tpm, wpm, acc };
  }

  _updateHUD() {
    const { tpm, wpm, acc } = this._calcMetrics();
    if (this.mode === "blitz" && !this.revisionPool && !this.ghostMode) {
      const bonusRes = applyBlitzRoundBonus({ solvedCount: this.solvedCount, accuracy: acc });
      if (bonusRes.awarded) {
        this.onRankResult(bonusRes);
      }
    }
    if (this.mode === "infinite") {
      const rawElapsed = this.running
        ? (performance.now() - this.startTimeMs) / 1000
        : this.finished && this.startTimeMs > 0
          ? (this.endTimeMs - this.startTimeMs) / 1000
          : 0;
      this.el.hudTimer.textContent = this._formatElapsed(rawElapsed);
    } else {
      this.el.hudTimer.textContent = Math.ceil(this.timeLeft);
    }
    this.el.hudTasks.textContent = this.solvedCount;
    this.el.hudTpm.textContent = tpm.toFixed(1);
    this.el.hudWpm.textContent = wpm;
    this.el.hudAcc.textContent = `${acc}%`;
  }

  finishSession() {
    clearInterval(this.timerId);
    this.running = false;
    this.finished = true;
    this.endTimeMs = performance.now();
    sound.finish();

    const { tpm, wpm, acc } = this._calcMetrics();
    if (this.mode === "blitz" && !this.revisionPool && !this.ghostMode) {
      const bonusRes = applyBlitzRoundBonus({ solvedCount: this.solvedCount, accuracy: acc });
      if (bonusRes.awarded) {
        this.onRankResult(bonusRes);
      }
    }
    const isNewPB =
      this.mode === "blitz" &&
      !this.revisionPool &&
      this.solvedCount > 0 &&
      saveBlitzPB(tpm, wpm);

    const roundCompleted = this.blitzRound;
    if (this.mode === "blitz" && !this.revisionPool) {
      this.blitzRound += 1;
      this.updateRoundBadge();
    }

    if (this.mode === "infinite") {
      const elapsed = this.startTimeMs > 0 ? (this.endTimeMs - this.startTimeMs) / 1000 : 0;
      this.el.resultsSubtitle.textContent = `INFINITE SESSION · ${this._formatElapsed(elapsed)} · UNRATED`;
    } else {
      this.el.resultsSubtitle.textContent = `${BLITZ_SECONDS}s BLITZ · ROUND ${roundCompleted} COMPLETE · UNRATED`;
    }

    this.el.newPbBadge.classList.toggle("hidden", !isNewPB);
    this.el.resTpm.textContent = tpm.toFixed(1);
    this.el.resWpm.textContent = wpm;
    this.el.resTasks.textContent = this.solvedCount;
    this.el.resAcc.textContent = `${acc}%`;

    this._renderRevisionSheet();

    this.el.arenaView.classList.add("hidden");
    this.el.resultsView.classList.remove("hidden");
  }

  _renderRevisionSheet() {
    const flagged = this.history.filter(
      (h) => h.status === "skipped" || h.hinted || h.errors >= 2 || h.durationSec >= 7
    );

    const seen = new Map();
    for (const item of flagged) {
      const key = item.task.signature || item.task.id;
      if (!seen.has(key) || item.status === "skipped") {
        seen.set(key, item);
      }
    }
    const items = Array.from(seen.values());

    this.el.revisionList.innerHTML = "";
    if (items.length === 0) {
      this.el.revisionList.innerHTML = `<div class="rev-empty">Clean run — no skipped, hinted, or high-error tasks to revise!</div>`;
      this.el.btnPracticeMissed.classList.add("hidden");
      return;
    }

    this.el.btnPracticeMissed.classList.remove("hidden");
    this.el.btnPracticeMissed.onclick = () => {
      this.revisionPool = items.map((i) => i.task);
      this.resetSession(true, true);
    };

    for (const item of items) {
      const cls = item.status === "skipped" ? "skipped" : item.hinted ? "hinted" : "slow";
      const tags = [];
      if (item.status === "skipped") tags.push("skipped");
      if (item.hinted) tags.push("hinted");
      if (item.errors >= 2) tags.push(`${item.errors} typos`);
      if (item.durationSec >= 7 && item.status !== "skipped") {
        tags.push(`${item.durationSec.toFixed(1)}s`);
      }

      const card = document.createElement("div");
      card.className = `rev-item ${cls}`;
      card.innerHTML = `
        <div class="rev-top">
          <span class="rev-prompt">${escapeHtml(item.task.prompt)}</span>
          <span class="rev-status">${tags.join(" · ")}</span>
        </div>
        <code class="rev-code">${escapeHtml(item.task.target)}</code>
      `;
      this.el.revisionList.appendChild(card);
    }
  }

  _renderCodeDisplay(typed) {
    const target = this.currentTask.target;
    this.el.codeDisplay.innerHTML = "";

    if (!this.ghostMode && typed.length === 0) {
      const ph = document.createElement("span");
      ph.className = "blind-placeholder";
      ph.textContent = "Type solution from memory... (Ctrl+G for ghost text)";
      this.el.codeDisplay.appendChild(ph);
      this._positionCaret(null, true);
      return;
    }

    const maxLen = this.ghostMode ? Math.max(target.length, typed.length) : typed.length;
    const spans = [];

    for (let i = 0; i < maxLen; i++) {
      const span = document.createElement("span");
      span.className = "char";

      if (i < typed.length) {
        span.setAttribute("data-char-idx", String(i));
        if (this.ghostMode) {
          if (i < target.length) {
            span.textContent = target[i];
            span.classList.add(typed[i] === target[i] ? "correct" : "incorrect");
          } else {
            span.textContent = typed[i];
            span.classList.add("extra");
          }
        } else {
          span.textContent = typed[i];
          span.classList.add("correct");
        }
      } else {
        span.textContent = target[i];
      }

      this.el.codeDisplay.appendChild(span);
      spans.push(span);
    }

    const pos = Math.max(0, Math.min(this.cursorPos, typed.length));
    if (pos === 0 && spans.length > 0) {
      this._positionCaret(spans[0], false, "before");
    } else if (pos < spans.length) {
      this._positionCaret(spans[pos], false, "before");
    } else if (spans.length > 0) {
      this._positionCaret(spans[spans.length - 1], false, "after");
    } else {
      this._positionCaret(null, true);
    }
  }

  _positionCaret(targetSpan, atStart, side = "before") {
    const boxRect = this.el.codeBox.getBoundingClientRect();
    const displayRect = this.el.codeDisplay.getBoundingClientRect();

    if (atStart || !targetSpan) {
      this.el.caret.style.left = `${displayRect.left - boxRect.left + this.el.codeBox.scrollLeft}px`;
      this.el.caret.style.top = `${displayRect.top - boxRect.top + 3}px`;
      return;
    }

    const spanRect = targetSpan.getBoundingClientRect();
    const left =
      (side === "after" ? spanRect.right : spanRect.left) -
      boxRect.left +
      this.el.codeBox.scrollLeft;
    const top = spanRect.top - boxRect.top + 2;

    this.el.caret.style.left = `${left}px`;
    this.el.caret.style.top = `${top}px`;
  }

  _pulseCaret() {
    this.el.caret.classList.add("typing");
    clearTimeout(this.caretIdleTimer);
    this.caretIdleTimer = setTimeout(() => this.el.caret.classList.remove("typing"), 450);
  }

  toggleGhostMode() {
    this.ghostMode = !this.ghostMode;
    this.el.ghostState.textContent = this.ghostMode ? "on" : "off";
    this.el.toggleGhost.classList.toggle("active", this.ghostMode);
    if (this.active && !this.finished) {
      this._renderCodeDisplay(this.el.hiddenInput.value);
      this.focusInput();
    }
  }

  focusInput() {
    this.el.focusOverlay.classList.add("hidden");
    if (this.blurredAtMs > 0 && this.running && !this.paused && !this.finished) {
      const blurDur = Math.max(0, performance.now() - this.blurredAtMs);
      this.startTimeMs += blurDur;
      this.taskStartMs += blurDur;
      this.blurredAtMs = 0;
      this._startTimerInterval();
    }
    this.el.hiddenInput.focus({ preventScroll: true });
  }
}
