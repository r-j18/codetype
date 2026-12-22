// Library View: Topic -> Subtopic -> Flashcards / Attempted Questions
// Unseen flashcards are greyed out/blurred and require 2 clicks with inline warning.
// Includes Quick Practice (3 Qs) and shared Exact Reattempt buttons.

import { TOPICS, BAND_LABELS, getTopicById, getSubtopicById } from "../curriculum/topics/index.js";
import { getSubtopicRating, ratingToTier, getTierLabel } from "../curriculum/rating.js";
import { getState, hasSeenFlashcard } from "../storage.js";
import { animateDirectionalEnter } from "../ui/transitions.js";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDuration(ms) {
  return `${((ms || 0) / 1000).toFixed(1)}s`;
}

export class LibraryView {
  constructor(rootEl, options = {}) {
    this.root = rootEl;
    this.onQuickPractice = options.onQuickPractice || (() => {});
    this.onReattempt = options.onReattempt || (() => {});

    this.selectedTopicId = null;
    this.selectedSubtopicId = null;
    this.detailTab = "flashcards"; // "flashcards" | "attempts"

    // 2-click spoiler gate tracking (session-only; does NOT mark Endless seen)
    this.spoilerStage = new Map(); // subtopicId -> 0 (locked) | 1 (warned) | 2 (revealed)
    this.pendingSlideDir = null;
    this.justRevealedSubId = null;
  }

  resetToRoot() {
    this.selectedTopicId = null;
    this.selectedSubtopicId = null;
    this.detailTab = "flashcards";
    this.pendingSlideDir = null;
    this.justRevealedSubId = null;
  }

  render() {
    const dir = this.pendingSlideDir;
    this.pendingSlideDir = null;

    if (this.selectedSubtopicId) {
      this._renderSubtopicDetail(this.selectedSubtopicId);
    } else if (this.selectedTopicId) {
      this._renderSubtopicList(this.selectedTopicId);
    } else {
      this._renderTopicList();
    }

    if (dir) {
      const container = this.root.querySelector(".lib-container");
      animateDirectionalEnter(container, dir, "sub");
    }
  }

  _renderTopicList() {
    const cards = TOPICS.map((topic, idx) => {
      const seenCount = topic.subtopics.filter((s) => hasSeenFlashcard(s.id)).length;
      return `
        <button class="lib-card" data-topic-id="${topic.id}">
          <div class="lib-card-meta">
            <span>Topic ${idx + 1} · Band ${topic.band}</span>
            <span>${BAND_LABELS[topic.band] || ""}</span>
          </div>
          <div class="lib-card-title">${escapeHtml(topic.title)}</div>
          <div class="lib-card-foot">
            <span>${topic.subtopics.length} subtopics</span>
            <span class="${seenCount === topic.subtopics.length ? "lib-seen-dot" : ""}">${seenCount}/${topic.subtopics.length} seen</span>
          </div>
        </button>
      `;
    }).join("");

    this.root.innerHTML = `
      <div class="lib-container">
        <div class="lib-header">
          <div>
            <div class="lib-breadcrumb">
              <span class="lib-crumb-btn current">Library</span>
            </div>
            <h2 class="lib-title">C++ Topics (v1 · ${TOPICS.length} Topics)</h2>
          </div>
        </div>
        <div class="lib-grid">${cards}</div>
      </div>
    `;

    this.root.querySelectorAll("[data-topic-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.selectedTopicId = btn.dataset.topicId;
        this.selectedSubtopicId = null;
        this.pendingSlideDir = "right";
        this.render();
      });
    });
  }

  _renderSubtopicList(topicId) {
    const topic = getTopicById(topicId);
    if (!topic) {
      this.selectedTopicId = null;
      this.render();
      return;
    }

    const attempts = getState().attemptLog || [];
    const cards = topic.subtopics
      .map((sub) => {
        const seen = hasSeenFlashcard(sub.id);
        const rating = getSubtopicRating(sub.id);
        const tier = ratingToTier(rating);
        const count = attempts.filter((a) => a.subtopicId === sub.id).length;
        return `
          <button class="lib-card" data-subtopic-id="${sub.id}">
            <div class="lib-card-meta">
              <span>${getTierLabel(tier)} · ${rating}</span>
              <span class="${seen ? "lib-seen-dot" : "lib-locked-dot"}">${seen ? "seen" : "locked"}</span>
            </div>
            <div class="lib-card-title">${escapeHtml(sub.title)}</div>
            <div class="lib-card-foot">
              <span>${sub.blueprints.length} blueprints</span>
              <span>${count} attempts</span>
            </div>
          </button>
        `;
      })
      .join("");

    this.root.innerHTML = `
      <div class="lib-container">
        <div class="lib-header">
          <div>
            <div class="lib-breadcrumb">
              <button class="lib-crumb-btn" id="lib-back-topics">Library</button>
              <span>/</span>
              <span class="lib-crumb-btn current">${escapeHtml(topic.shortTitle)}</span>
            </div>
            <h2 class="lib-title">${escapeHtml(topic.title)}</h2>
          </div>
        </div>
        <div class="lib-grid">${cards}</div>
      </div>
    `;

    this.root.querySelector("#lib-back-topics")?.addEventListener("click", () => {
      this.selectedTopicId = null;
      this.pendingSlideDir = "left";
      this.render();
    });

    this.root.querySelectorAll("[data-subtopic-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.selectedSubtopicId = btn.dataset.subtopicId;
        this.detailTab = "flashcards";
        this.pendingSlideDir = "right";
        this.render();
      });
    });
  }

  _renderSubtopicDetail(subtopicId) {
    const sub = getSubtopicById(subtopicId);
    if (!sub) {
      this.selectedSubtopicId = null;
      this.render();
      return;
    }

    const topic = getTopicById(sub.topicId);
    const attempts = (getState().attemptLog || [])
      .filter((a) => a.subtopicId === sub.id)
      .slice()
      .reverse();

    const seen = hasSeenFlashcard(sub.id);
    const stage = seen ? 2 : this.spoilerStage.get(sub.id) || 0;

    let bodyHtml = "";
    if (this.detailTab === "flashcards") {
      const overlayHtml =
        stage < 2
          ? `
            <div class="lib-spoiler-overlay" id="lib-spoiler-gate" role="button" tabindex="0">
              <span class="lib-spoiler-lock">Unseen in Endless Mode</span>
              ${
                stage === 1
                  ? `<p class="lib-spoiler-warning">Not reached in Endless Mode yet — click again to reveal flashcard.</p>`
                  : `<p class="lib-spoiler-sub">Click twice to reveal this flashcard early.</p>`
              }
            </div>
          `
          : "";

      const justRevealed = this.justRevealedSubId === sub.id;
      if (justRevealed) this.justRevealedSubId = null;

      bodyHtml = `
        <div class="lib-flashcard-wrap ${stage < 2 ? "lib-flashcard-blurred" : ""} ${justRevealed ? "just-revealed" : ""}">
          <div class="flashcard-panel">
            <div class="flashcard-header">
              <div class="flashcard-title-group">
                <span class="flashcard-eyebrow">${seen ? "SEEN IN ENDLESS" : stage === 2 ? "MANUALLY REVEALED" : "LOCKED FLASHCARD"}</span>
                <h3 class="flashcard-title">${escapeHtml(sub.title)}</h3>
              </div>
            </div>
            <div class="flashcard-rows">
              <div class="flashcard-row">
                <span class="flashcard-label">Syntax</span>
                <code class="flashcard-syntax">${escapeHtml(sub.flashcard.syntax)}</code>
              </div>
              <div class="flashcard-row">
                <span class="flashcard-label">Gotcha / Complexity</span>
                <p class="flashcard-text">${escapeHtml(sub.flashcard.gotcha)}</p>
              </div>
              <div class="flashcard-row">
                <span class="flashcard-label">Use Case</span>
                <p class="flashcard-text">${escapeHtml(sub.flashcard.useCase)}</p>
              </div>
            </div>
          </div>
          ${overlayHtml}
        </div>

        <div class="lib-practice-bar">
          <button class="btn-primary" id="lib-btn-practice">Practice (3 Qs)</button>
          <span class="lib-spoiler-sub">Unrated · logs to Attempt History without changing Endless ratings</span>
        </div>
      `;
    } else {
      if (attempts.length === 0) {
        bodyHtml = `<div class="rev-empty">No attempted questions recorded for this subtopic yet.</div>`;
      } else {
        const listHtml = attempts
          .map((att, idx) => {
            const deltaText = att.rated && att.ratingBefore !== null && att.ratingAfter !== null
              ? `${att.ratingBefore} → ${att.ratingAfter}`
              : `unrated · ${att.mode.replace("_", " ")}`;
            return `
              <div class="lib-attempt-item ${att.outcome}">
                <div class="rev-top">
                  <span class="rev-prompt">${escapeHtml(att.prompt)}</span>
                  <span class="lib-badge ${att.outcome}">${att.outcome}</span>
                </div>
                <code class="rev-code">${escapeHtml(att.target)}</code>
                <div class="lib-attempt-foot">
                  <div class="lib-badges">
                    <span class="lib-badge">${att.strikes} strikes</span>
                    <span class="lib-badge">${formatDuration(att.durationMs)}</span>
                    <span class="lib-badge">${escapeHtml(deltaText)}</span>
                  </div>
                  <button class="lib-reattempt-btn" data-attempt-idx="${idx}">Reattempt</button>
                </div>
              </div>
            `;
          })
          .join("");
        bodyHtml = `<div class="lib-attempt-list">${listHtml}</div>`;
      }
    }

    this.root.innerHTML = `
      <div class="lib-container">
        <div class="lib-header">
          <div>
            <div class="lib-breadcrumb">
              <button class="lib-crumb-btn" id="lib-back-topics">Library</button>
              <span>/</span>
              <button class="lib-crumb-btn" id="lib-back-subtopics">${escapeHtml(topic?.shortTitle || "")}</button>
              <span>/</span>
              <span class="lib-crumb-btn current">${escapeHtml(sub.title)}</span>
            </div>
            <h2 class="lib-title">${escapeHtml(sub.title)}</h2>
          </div>
        </div>

        <div class="lib-detail-tabs" role="tablist">
          <button class="lib-tab-btn ${this.detailTab === "flashcards" ? "active" : ""}" data-tab="flashcards">Flashcards</button>
          <button class="lib-tab-btn ${this.detailTab === "attempts" ? "active" : ""}" data-tab="attempts">Attempted Questions (${attempts.length})</button>
        </div>

        ${bodyHtml}
      </div>
    `;

    this.root.querySelector("#lib-back-topics")?.addEventListener("click", () => {
      this.selectedTopicId = null;
      this.selectedSubtopicId = null;
      this.pendingSlideDir = "left";
      this.render();
    });

    this.root.querySelector("#lib-back-subtopics")?.addEventListener("click", () => {
      this.selectedSubtopicId = null;
      this.pendingSlideDir = "left";
      this.render();
    });

    this.root.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTab = btn.dataset.tab;
        if (nextTab === this.detailTab) return;
        const dir = nextTab === "attempts" ? "right" : "left";
        this.detailTab = nextTab;
        this.render();
        const body =
          this.root.querySelector(".lib-flashcard-wrap") ||
          this.root.querySelector(".lib-attempt-list") ||
          this.root.querySelector(".rev-empty");
        animateDirectionalEnter(body, dir, "sub");
      });
    });

    const gate = this.root.querySelector("#lib-spoiler-gate");
    if (gate) {
      gate.addEventListener("click", () => {
        const cur = this.spoilerStage.get(sub.id) || 0;
        const next = Math.min(2, cur + 1);
        this.spoilerStage.set(sub.id, next);
        if (next === 2) this.justRevealedSubId = sub.id;
        this.render();
      });
    }

    this.root.querySelector("#lib-btn-practice")?.addEventListener("click", () => {
      this.onQuickPractice(sub.id);
    });

    this.root.querySelectorAll("[data-attempt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.attemptIdx);
        const att = attempts[idx];
        if (att) this.onReattempt(att);
      });
    });
  }
}
