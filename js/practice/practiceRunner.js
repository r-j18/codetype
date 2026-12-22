// Shared Unrated Practice Runner for:
// - Library Quick Practice (3 fresh non-repeating questions via generator.js)
// - Exact Reattempt (identical prompt, target, chunks, signature — zero mutation)
// Always uses inputValidator.js (hardstop + chunk rescue + multiline auto-flow).
// Always logs to attemptLog with rated: false.

import { getSubtopicById, getTopicById } from "../curriculum/topics/index.js";
import { generateQuestion, generateBatch, generateFromBlueprints, cloneExactQuestion } from "../curriculum/generator.js";
import { getSubtopicTier } from "../curriculum/rating.js";
import { logAttempt } from "../storage.js";
import { createValidator } from "../endless/inputValidator.js";
import { sound } from "../audio.js";
import { prefersReducedMotion, resolveClickCursorPos } from "../ui/transitions.js";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDuration(ms) {
  return `${(ms / 1000).toFixed(1)}s`;
}

export class PracticeRunner {
  constructor(rootEl, options = {}) {
    this.root = rootEl;
    this.onClose = options.onClose || (() => {});

    this.active = false;
    this.mode = "quick_practice"; // "quick_practice" | "reattempt"
    this.practiceKind = "subtopic"; // "subtopic" | "topic" | "boss"
    this.topicId = null;
    this.returnLabel = "Back";
    this.subtopic = null;
    this.questions = [];
    this.index = 0;
    this.results = [];
    this.validator = null;
    this.taskStartMs = 0;
    this.transitioning = false;
    this.advanceTimerId = null;
    this.inSummary = false;

    this._onKeyDown = this._handleKeyDown.bind(this);
  }

  startQuickPractice(subtopicId, returnLabel = "Back to Library") {
    const sub = getSubtopicById(subtopicId);
    if (!sub) return;

    this.mode = "quick_practice";
    this.practiceKind = "subtopic";
    this.topicId = sub.topicId;
    this.returnLabel = returnLabel;
    this.subtopic = sub;
    const tier = getSubtopicTier(sub.id);
    this.questions = generateBatch(sub, 3, {
      topicId: sub.topicId,
      subtopicId: sub.id,
      preferredTier: tier
    });
    this.index = 0;
    this.results = [];
    this.inSummary = false;
    this.activate();
    this._startCurrentQuestion();
  }

  startTopicPractice(topicId, returnLabel = "Back to Library") {
    const topic = getTopicById(topicId);
    if (!topic || !Array.isArray(topic.subtopics) || topic.subtopics.length === 0) return;

    this.mode = "quick_practice";
    this.practiceKind = "topic";
    this.topicId = topic.id;
    this.returnLabel = returnLabel;
    this.subtopic = null;

    const shuffledSubs = [...topic.subtopics].sort(() => Math.random() - 0.5);
    const count = Math.min(4, shuffledSubs.length);
    const picked = shuffledSubs.slice(0, count);
    this.questions = picked.map((sub) =>
      generateQuestion(sub, {
        topicId: topic.id,
        subtopicId: sub.id,
        preferredTier: getSubtopicTier(sub.id)
      })
    );
    this.index = 0;
    this.results = [];
    this.inSummary = false;
    this.activate();
    this._startCurrentQuestion();
  }

  startBossPractice(topicId, returnLabel = "Back to Library") {
    const topic = getTopicById(topicId);
    if (!topic) return;

    const pool =
      topic.bossTasks?.hard?.length
        ? topic.bossTasks.hard
        : topic.bossTasks?.light || [];
    if (pool.length === 0) {
      this.startTopicPractice(topicId, returnLabel);
      return;
    }

    this.mode = "quick_practice";
    this.practiceKind = "boss";
    this.topicId = topic.id;
    this.returnLabel = returnLabel;
    this.subtopic = null;

    const shuffledBosses = [...pool].sort(() => Math.random() - 0.5);
    const chosen = shuffledBosses.slice(0, Math.min(2, shuffledBosses.length));
    this.questions = chosen.map((bp) =>
      generateFromBlueprints([bp], {
        topicId: topic.id,
        subtopicId: bp.subtopicId || "",
        isBoss: true,
        record: false
      })
    );
    this.index = 0;
    this.results = [];
    this.inSummary = false;
    this.activate();
    this._startCurrentQuestion();
  }

  startReattempt(attempt, returnLabel = "Back") {
    if (!attempt || !attempt.target) return;

    this.mode = "reattempt";
    this.returnLabel = returnLabel;
    this.subtopic = getSubtopicById(attempt.subtopicId) || null;
    this.questions = [cloneExactQuestion(attempt)];
    this.index = 0;
    this.results = [];
    this.inSummary = false;
    this.activate();
    this._startCurrentQuestion();
  }

  activate() {
    if (!this.active) {
      this.active = true;
      window.addEventListener("keydown", this._onKeyDown);
    }
    this.root.classList.remove("hidden", "practice-exit");
    if (!prefersReducedMotion()) {
      this.root.classList.remove("practice-enter");
      void this.root.offsetWidth;
      this.root.classList.add("practice-enter");
    }
  }

  deactivate() {
    this.active = false;
    window.removeEventListener("keydown", this._onKeyDown);
    clearTimeout(this.advanceTimerId);
    this.transitioning = false;
    this.root.classList.remove("practice-enter", "practice-exit");
    this.root.classList.add("hidden");
  }

  _close() {
    const cb = this.onClose;
    if (!prefersReducedMotion() && !this.root.classList.contains("practice-exit")) {
      this.active = false;
      window.removeEventListener("keydown", this._onKeyDown);
      clearTimeout(this.advanceTimerId);
      this.root.classList.remove("practice-enter");
      this.root.classList.add("practice-exit");
      setTimeout(() => {
        this.deactivate();
        cb();
      }, 140);
      return;
    }
    this.deactivate();
    cb();
  }

  _startCurrentQuestion() {
    const q = this.questions[this.index];
    if (!q) {
      this._renderSummary();
      return;
    }
    this.validator = createValidator(q.target, q.chunks, {
      chunkAlts: q.chunkAlts || null
    });
    this.taskStartMs = performance.now();
    this.transitioning = false;
    this._renderTask(q);
  }

  _finishCurrent(outcome) {
    if (this.transitioning) return;
    this.transitioning = true;

    const q = this.questions[this.index];
    const vs = this.validator.getState();
    const durationMs = Math.max(0, Math.round(performance.now() - this.taskStartMs));

    logAttempt({
      mode: this.mode,
      rated: false,
      topicId: q.topicId || this.subtopic?.topicId || "",
      subtopicId: q.subtopicId || this.subtopic?.id || "",
      signature: q.signature || "",
      given: q.given || "",
      prompt: q.prompt,
      target: q.target,
      chunks: q.chunks,
      chunkAlts: q.chunkAlts || null,
      outcome,
      strikes: vs.totalStrikes,
      durationMs,
      ratingBefore: null,
      ratingAfter: null
    });

    this.results.push({
      question: q,
      outcome,
      strikes: vs.totalStrikes,
      durationMs
    });

    const box = this.root.querySelector("#practice-code-box");
    if (outcome === "skipped") {
      sound.error();
      if (box) box.classList.add("strike-flash");
    } else {
      sound.pass();
      if (box) box.classList.add("pass-flash");
    }

    this.advanceTimerId = setTimeout(() => {
      if (!this.active) return;
      this.index += 1;
      if (this.index < this.questions.length) {
        this._startCurrentQuestion();
      } else {
        this._renderSummary();
      }
    }, outcome === "skipped" ? 240 : 200);
  }

  _handleKeyDown(e) {
    if (!this.active || this.inSummary || this.transitioning) return;

    if (e.key === "Escape") {
      e.preventDefault();
      this._close();
      return;
    }

    if (e.ctrlKey || e.metaKey) return;

    if (e.altKey && e.key.toLowerCase() === "s") {
      e.preventDefault();
      this._finishCurrent("skipped");
      return;
    }

    if (e.altKey) return;

    const NAV_KEYS = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"]);
    if (e.key === " " || e.key === "Tab" || e.key === "Enter" || e.key === "Backspace" || e.key === "Delete" || NAV_KEYS.has(e.key)) {
      e.preventDefault();
    }

    if (!this.validator) return;
    const res = this.validator.processKey(e.key);
    if (res.action === "ignore") return;

    if (res.action === "nav") {
      this._updateCodeDisplay();
      return;
    }

    if (res.action === "commit" || res.action === "buffer") {
      sound.tick();
      this._updateCodeDisplay();
      if (res.complete) {
        const outcome = this.validator.getState().wasRescued ? "rescued" : "blind";
        this._finishCurrent(outcome);
      }
      return;
    }

    if (res.action === "rescue" || res.action === "strike") {
      sound.error();
      this._triggerStrikeFlash();
      this._updateCodeDisplay();
    }
  }

  _triggerStrikeFlash() {
    const box = this.root.querySelector("#practice-code-box");
    if (!box) return;
    box.classList.remove("strike-flash");
    void box.offsetWidth;
    box.classList.add("strike-flash");
    setTimeout(() => box.classList.remove("strike-flash"), 200);
  }

  _renderTask(q) {
    const topic = getTopicById(q.topicId || this.subtopic?.topicId);
    const subTitle = this.subtopic?.title || getSubtopicById(q.subtopicId)?.title || "";
    const modeLabel =
      this.mode === "reattempt"
        ? "REATTEMPT · UNRATED"
        : `QUICK PRACTICE · ${this.index + 1}/${this.questions.length} · UNRATED`;

    const given = (q.given || "").trim();
    const givenHtml = given
      ? `<p class="task-given"><span class="task-given-label">Given:</span><code>${escapeHtml(given)}</code></p>`
      : "";

    this.root.innerHTML = `
      <div class="endless-container">
        <div class="endless-meta-strip">
          <div class="endless-meta-left">
            <span class="endless-pill accent">${modeLabel}</span>
            ${topic ? `<span class="endless-pill">${escapeHtml(topic.shortTitle)}</span>` : ""}
            ${subTitle ? `<span class="endless-pill">${escapeHtml(subTitle)}</span>` : ""}
          </div>
          <div class="endless-meta-right">
            <button class="action-link" id="practice-btn-exit">${escapeHtml(this.returnLabel)} (Esc)</button>
          </div>
        </div>

        <div class="endless-task-stage">
          ${givenHtml}
          <h1 class="endless-prompt">${escapeHtml(q.prompt)}</h1>

          <div class="endless-code-box" id="practice-code-box" tabindex="0">
            <div class="endless-code-display" id="practice-code-display"></div>
          </div>

          <div class="endless-feedback-line">
            <span class="endless-strike-info" id="practice-strike-info"></span>
            <span class="endless-delta-toast">unrated · ratings unchanged</span>
          </div>

          <div class="task-actions">
            <button class="action-link" id="practice-btn-skip" title="Alt + S">
              <kbd>Alt</kbd>+<kbd>S</kbd> skip
            </button>
          </div>
        </div>
      </div>
    `;

    this.root.querySelector("#practice-btn-exit")?.addEventListener("click", () => this._close());
    this.root.querySelector("#practice-btn-skip")?.addEventListener("click", () => this._finishCurrent("skipped"));
    const codeBox = this.root.querySelector("#practice-code-box");
    if (codeBox) {
      codeBox.addEventListener("click", (ev) => {
        if (this.validator) {
          const displayEl = this.root.querySelector("#practice-code-display");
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
        codeBox.focus({ preventScroll: true });
      });
      codeBox.focus({ preventScroll: true });
    }

    this._updateCodeDisplay();
  }

  _updateCodeDisplay() {
    const display = this.root.querySelector("#practice-code-display");
    const strikeInfo = this.root.querySelector("#practice-strike-info");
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

  _renderSummary() {
    this.inSummary = true;
    sound.finish();

    const title = this.mode === "reattempt" ? "Reattempt Complete" : "Quick Practice Complete";
    const blindCount = this.results.filter((r) => r.outcome === "blind").length;

    const itemsHtml = this.results
      .map((r) => {
        const cls = r.outcome === "blind" ? "blind" : r.outcome === "rescued" ? "rescued" : "skipped";
        return `
          <div class="practice-summary-item ${cls}">
            <div class="rev-top">
              <span class="rev-prompt">${escapeHtml(r.question.prompt)}</span>
              <span class="rev-status">${r.outcome} · ${r.strikes} strikes · ${formatDuration(r.durationMs)}</span>
            </div>
            <code class="rev-code">${escapeHtml(r.question.target)}</code>
          </div>
        `;
      })
      .join("");

    this.root.innerHTML = `
      <div class="endless-container">
        <div class="results-header">
          <div>
            <p class="results-eyebrow">${this.mode === "reattempt" ? "EXACT REATTEMPT" : "QUICK PRACTICE"} · UNRATED</p>
            <h2 class="results-title">${title}</h2>
          </div>
          <span class="endless-pill accent">${blindCount}/${this.results.length} blind</span>
        </div>

        <div class="revision-list">${itemsHtml}</div>

        <div class="results-actions">
          ${this.mode === "quick_practice" && (this.subtopic || this.topicId) ? `<button class="btn-primary" id="practice-run-more">${this.practiceKind === "boss" ? "Run Another Boss" : this.practiceKind === "topic" ? "Run Topic Again" : "Run 3 More"}</button>` : ""}
          <button class="btn-secondary" id="practice-btn-back">${escapeHtml(this.returnLabel)}</button>
        </div>
      </div>
    `;

    this.root.querySelector("#practice-btn-back")?.addEventListener("click", () => this._close());
    this.root.querySelector("#practice-run-more")?.addEventListener("click", () => {
      if (this.practiceKind === "boss" && this.topicId) {
        this.startBossPractice(this.topicId, this.returnLabel);
      } else if (this.practiceKind === "topic" && this.topicId) {
        this.startTopicPractice(this.topicId, this.returnLabel);
      } else if (this.subtopic) {
        this.startQuickPractice(this.subtopic.id, this.returnLabel);
      }
    });
  }
}
