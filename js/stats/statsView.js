// Stats & Analytics Page:
// Overview strip + 3-level drill-down (Topic -> Subtopic -> Attempted Questions)
// Shared Reattempt button + bottom Export JSON / Import JSON / Reset Progress controls

import { TOPICS, BAND_LABELS, getTopicById, getSubtopicById } from "../curriculum/topics/index.js";
import { getSubtopicRating, ratingToTier, getTierLabel } from "../curriculum/rating.js";
import {
  getState,
  getSubtopicStats,
  getPlayerRank,
  downloadBackup,
  importJSON,
  resetAll
} from "../storage.js";
import { RANK_TIERS, getRankInfo, RR_PER_RANK } from "../core/rankEngine.js";
import { animateDirectionalEnter, animateModalClose, showToast } from "../ui/transitions.js";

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

export class StatsView {
  constructor(rootEl, options = {}) {
    this.root = rootEl;
    this.onDrillInBlitz = options.onDrillInBlitz || (() => {});
    this.onReattempt = options.onReattempt || (() => {});
    this.onDataChanged = options.onDataChanged || (() => {});

    this.selectedTopicId = null;
    this.selectedSubtopicId = null;
    this.importStatus = null; // { ok: boolean, message: string }
    this.showResetModal = false;
    this.showRankLadderModal = false;
    this.pendingSlideDir = null;
  }

  resetToRoot() {
    this.selectedTopicId = null;
    this.selectedSubtopicId = null;
    this.importStatus = null;
    this.showResetModal = false;
    this.showRankLadderModal = false;
    this.pendingSlideDir = null;
  }

  render() {
    const dir = this.pendingSlideDir;
    this.pendingSlideDir = null;
    const s = getState();
    const isRoot = !this.selectedTopicId && !this.selectedSubtopicId;
    const modalHtml = this.showResetModal ? this._renderResetModal() : "";

    if (isRoot) {
      const overviewHtml = this._renderOverview(s);
      const timeBucketsHtml = this._renderTimeBuckets(s.playerRank?.timeStats?.byBucket, "Avg & Best Times");
      const { leftHtml, rightHtml } = this._renderSplitTopics(s);
      const dataControlsHtml = this._renderDataControls();

      this.root.innerHTML = `
        <div class="stats-container">
          <div class="stats-dashboard">
            <div class="stats-col-side">
              <span class="stats-col-label">Band 1 · ${escapeHtml(BAND_LABELS[1] || "Foundations")}</span>
              ${leftHtml}
            </div>
            <div class="stats-col-center">
              ${overviewHtml}
              ${timeBucketsHtml}
            </div>
            <div class="stats-col-side">
              <span class="stats-col-label">Band 2 · ${escapeHtml(BAND_LABELS[2] || "Patterns & Structures")}</span>
              ${rightHtml}
            </div>
          </div>
          ${dataControlsHtml}
        </div>
        ${modalHtml}
      `;
    } else {
      const mainHtml = this.selectedSubtopicId
        ? this._renderSubtopicAttempts(this.selectedSubtopicId, s)
        : this._renderTopicSubtopics(this.selectedTopicId, s);

      this.root.innerHTML = `
        <div class="stats-container">
          <div class="stats-main-stage">${mainHtml}</div>
        </div>
        ${modalHtml}
      `;
    }

    if (dir) {
      const stage = this.root.querySelector(".stats-main-stage");
      animateDirectionalEnter(stage, dir, "sub");
    }

    this._bindEvents(s);
  }

  openRankModal() {
    this.showRankLadderModal = true;
    this.showRankDetailsLadder = false;
    this.render();
  }

  _renderRankHero(withLadderToggle = false) {
    const pr = getPlayerRank();
    const info = getRankInfo(pr.totalRR);
    const peakInfo = getRankInfo(pr.peakRR);
    const pct = info.isRadiant ? 100 : Math.min(100, Math.round((info.rrInTier / RR_PER_RANK) * 100));
    const last10 = (pr.recentDeltas || []).slice(-10).reverse();

    const deltasHtml =
      last10.length === 0
        ? `<span class="rank-hero-sub">No rated RR changes yet — complete tasks in Endless or Blitz.</span>`
        : last10
            .map((d) => {
              const cls = d.delta > 0 ? "pos" : d.delta < 0 ? "neg" : "";
              const sign = d.delta > 0 ? "+" : "";
              return `<span class="rank-delta-chip ${cls}">${sign}${d.delta} RR · ${escapeHtml(d.mode)}</span>`;
            })
            .join("");

    return `
      <section class="rank-hero-card" aria-label="Personal Rank">
        <div class="rank-hero-wash" style="background: radial-gradient(circle at 12% 30%, ${info.tint}, transparent 65%);"></div>
        <div class="rank-hero-top">
          <div class="rank-hero-id">
            <img class="rank-hero-img" src="${info.img}" alt="${info.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-block';" />
            <span class="rank-hero-dot" style="display:none;background:${info.tint};"></span>
            <div>
              <div class="rank-hero-name" style="color:${info.tint};">${info.name}</div>
              <div class="rank-hero-sub">${info.isRadiant ? `${info.totalRR} RR (Radiant)` : `${info.rrInTier} / ${RR_PER_RANK} RR · Total ${info.totalRR} RR`}</div>
            </div>
          </div>
          <div class="rank-hero-metrics">
            <span>Peak: <strong>${peakInfo.name} (${peakInfo.totalRR} RR)</strong></span>
            <span>Streak: <strong>${pr.blindStreak}</strong></span>
            <span>Best Streak: <strong>${pr.bestBlindStreak}</strong></span>
            ${withLadderToggle ? `<button type="button" class="lib-reattempt-btn" id="modal-toggle-ladder">${this.showRankDetailsLadder ? "Hide Ladder" : "All Ranks"}</button>` : ""}
          </div>
        </div>
        <div class="rank-progress-track">
          <div class="rank-progress-fill" style="width:${pct}%;background:${info.tint};"></div>
        </div>
        <div class="rank-deltas-strip">${deltasHtml}</div>
      </section>
    `;
  }

  _renderRankLadderModal(info) {
    const itemsHtml = RANK_TIERS.map((t) => {
      const minRR = t.index * RR_PER_RANK;
      const rangeLabel = t.index === 8 ? `${minRR}+ RR` : `${minRR}–${minRR + RR_PER_RANK - 1}`;
      const isCur = t.index === info.rankIndex;
      return `
        <div class="rank-ladder-item ${isCur ? "current" : ""}">
          <img class="rank-ladder-img" src="${t.img}" alt="${t.name}" onerror="this.style.display='none'" />
          <span class="rank-ladder-name" style="color:${t.tint};">${t.name}</span>
          <span class="rank-ladder-rr">${rangeLabel}</span>
        </div>
      `;
    }).join("");

    return `
      <div class="modal-backdrop" id="stats-rank-modal" role="dialog" aria-modal="true" aria-label="Rank Details">
        <div class="modal-card rank-ladder-modal-card">
          <div class="rev-top">
            <div>
              <p class="endless-pause-eyebrow" style="color:${info.tint};">PERSONAL RANK</p>
              <h3 class="modal-title">${info.name} · ${info.totalRR} RR</h3>
            </div>
            <button type="button" class="btn-secondary" id="modal-close-rank">Close</button>
          </div>
          ${this._renderRankHero(true)}
          ${this.showRankDetailsLadder ? `<div class="rank-ladder-strip">${itemsHtml}</div>` : ""}
        </div>
      </div>
    `;
  }

  _renderTimeBuckets(bucketMap, heading) {
    const labels = [
      ["t1", "T1"],
      ["t2", "T2"],
      ["t3", "T3"],
      ["lightBoss", "Light Boss"],
      ["hardBoss", "Hard Boss"]
    ];
    const cards = labels
      .map(([key, label]) => {
        const b = bucketMap?.[key];
        const has = b && b.count > 0;
        const avgStr = has ? formatDuration(Math.round(b.totalMs / b.count)) : "—";
        const bestStr = has && b.bestMs !== null ? `best ${formatDuration(b.bestMs)}` : "no clears";
        return `
          <div class="time-bucket-card">
            <span class="time-bucket-label">${label}</span>
            <span class="time-bucket-val">${avgStr}</span>
            <span class="time-bucket-best">${bestStr}</span>
          </div>
        `;
      })
      .join("");

    return `
      <section aria-label="${escapeHtml(heading)}">
        <h3 class="stats-data-title" style="margin-bottom: 10px;">${escapeHtml(heading)}</h3>
        <div class="time-stats-grid">${cards}</div>
      </section>
    `;
  }

  _renderOverview(s) {
    const log = s.attemptLog || [];
    const totalAttempts = log.length;
    const blindCount = log.filter((a) => a.outcome === "blind").length;
    const blindAcc = totalAttempts > 0 ? Math.round((blindCount / totalAttempts) * 100) : 0;
    const cleared = (s.endless?.completedTopicIds || []).length;
    const bestStreak = s.endless?.bestBlindStreak || 0;
    const pbWpm = s.blitz?.pb?.wpm || 0;
    const pbTpm = s.blitz?.pb?.tpm || 0;

    const totalStrikes = log.reduce((sum, a) => sum + (a.strikes || 0), 0);
    const avgDurationMs =
      totalAttempts > 0
        ? Math.round(log.reduce((sum, a) => sum + (a.durationMs || 0), 0) / totalAttempts)
        : 0;

    return `
      <section class="stats-overview" aria-label="Overview Metrics">
        <div class="stat-tile">
          <span class="stat-tile-label">Total Attempts</span>
          <span class="stat-tile-value">${totalAttempts}</span>
        </div>
        <div class="stat-tile accent">
          <span class="stat-tile-label">Blind Accuracy</span>
          <span class="stat-tile-value">${totalAttempts > 0 ? `${blindAcc}%` : "—"}</span>
        </div>
        <div class="stat-tile">
          <span class="stat-tile-label">Avg Solve Time</span>
          <span class="stat-tile-value">${totalAttempts > 0 ? formatDuration(avgDurationMs) : "—"}</span>
        </div>
        <div class="stat-tile">
          <span class="stat-tile-label">Total Mistakes</span>
          <span class="stat-tile-value">${totalStrikes}</span>
        </div>
        <div class="stat-tile">
          <span class="stat-tile-label">Topics Cleared</span>
          <span class="stat-tile-value">${cleared} / ${TOPICS.length}</span>
        </div>
        <div class="stat-tile">
          <span class="stat-tile-label">Best Blind Streak</span>
          <span class="stat-tile-value">${bestStreak}</span>
        </div>
        <div class="stat-tile">
          <span class="stat-tile-label">Best Blitz</span>
          <span class="stat-tile-value">${pbWpm > 0 ? `${pbWpm} wpm` : "—"}</span>
        </div>
        <div class="stat-tile">
          <span class="stat-tile-label">Best Tasks/Min</span>
          <span class="stat-tile-value">${pbTpm > 0 ? pbTpm.toFixed(1) : "—"}</span>
        </div>
      </section>
    `;
  }

  _renderSplitTopics(s) {
    const completed = new Set(s.endless?.completedTopicIds || []);
    const renderCard = (topic, idx) => {
      const ratings = topic.subtopics.map((sub) => getSubtopicRating(sub.id));
      const avgRating = ratings.length > 0
        ? Math.round(ratings.reduce((a, b) => a + b, 0) / ratings.length)
        : 0;
      const tier = ratingToTier(avgRating);
      const isDone = completed.has(topic.id);

      return `
        <div class="stats-topic-card stats-topic-compact">
          <div class="stats-topic-main" data-open-topic="${topic.id}">
            <div class="lib-card-meta">
              <span>Topic ${idx + 1}</span>
              <span class="${isDone ? "lib-seen-dot" : ""}">${isDone ? "cleared" : `${topic.subtopics.length} subtopics`}</span>
            </div>
            <div class="lib-card-title stats-topic-title">${escapeHtml(topic.title)}</div>
            <div class="rating-bar-track">
              <div class="rating-bar-fill tier-${tier}" style="width: ${avgRating}%;"></div>
            </div>
            <div class="lib-card-foot stats-topic-foot">
              <span>${getTierLabel(tier)} · ${avgRating}/100</span>
              <span style="color:var(--accent);">Inspect →</span>
            </div>
          </div>
        </div>
      `;
    };

    const indexed = TOPICS.map((t, i) => ({ t, i }));
    const leftHtml = indexed.filter((x) => x.t.band === 1).map((x) => renderCard(x.t, x.i)).join("");
    const rightHtml = indexed.filter((x) => x.t.band === 2).map((x) => renderCard(x.t, x.i)).join("");
    return { leftHtml, rightHtml };
  }

  _renderTopicSubtopics(topicId, s) {
    const topic = getTopicById(topicId);
    if (!topic) {
      this.selectedTopicId = null;
      queueMicrotask(() => this.render());
      return "";
    }

    const log = s.attemptLog || [];
    const rows = topic.subtopics
      .map((sub) => {
        const st = getSubtopicStats(sub.id);
        const tier = ratingToTier(st.rating);
        const subLogs = log.filter((a) => a.subtopicId === sub.id);
        const count = subLogs.length;
        const subStrikes = subLogs.reduce((sum, a) => sum + (a.strikes || 0), 0);
        const subAvgMs =
          count > 0 ? Math.round(subLogs.reduce((sum, a) => sum + (a.durationMs || 0), 0) / count) : 0;

        return `
          <button class="stats-sub-row" data-open-subtopic="${sub.id}">
            <div class="stats-sub-top">
              <span class="stats-sub-title">${escapeHtml(sub.title)}</span>
              <span class="lib-badge">${getTierLabel(tier)} · ${st.rating}/100</span>
            </div>
            <div class="rating-bar-track">
              <div class="rating-bar-fill tier-${tier}" style="width: ${st.rating}%;"></div>
            </div>
            <div class="stats-sub-counts">
              <span class="c-blind">${st.blindClears} blind</span>
              <span class="c-rescued">${st.rescuedClears} rescued</span>
              <span class="c-skip">${st.skips} skipped</span>
              <span>${subStrikes} mistakes</span>
              ${count > 0 ? `<span>avg ${formatDuration(subAvgMs)}</span>` : ""}
              <span style="margin-left:auto;">${count} logged →</span>
            </div>
          </button>
        `;
      })
      .join("");

    return `
      <section>
        <div class="lib-header" style="margin-bottom: 14px;">
          <div>
            <div class="lib-breadcrumb">
              <button class="lib-crumb-btn" id="stats-back-topics">Stats</button>
              <span>/</span>
              <span class="lib-crumb-btn current">${escapeHtml(topic.shortTitle)}</span>
            </div>
            <h2 class="lib-title">${escapeHtml(topic.title)}</h2>
          </div>
        </div>
        <div class="stats-sub-list">${rows}</div>
      </section>
      ${this._renderTimeBuckets(s.playerRank?.timeStats?.byTopic?.[topic.id], `${topic.shortTitle} — Avg & Best Times`)}
    `;
  }

  _renderSubtopicAttempts(subtopicId, s) {
    const sub = getSubtopicById(subtopicId);
    if (!sub) {
      this.selectedSubtopicId = null;
      queueMicrotask(() => this.render());
      return "";
    }
    const topic = getTopicById(sub.topicId);
    const attempts = (s.attemptLog || [])
      .filter((a) => a.subtopicId === sub.id)
      .slice()
      .reverse();

    const listHtml =
      attempts.length === 0
        ? `<div class="rev-empty">No attempted questions recorded for this subtopic yet.</div>`
        : attempts
            .map((att, idx) => {
              const ratingBadge =
                att.rated && att.ratingBefore !== null && att.ratingAfter !== null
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
                      <span class="lib-badge">${escapeHtml(ratingBadge)}</span>
                    </div>
                    <button class="lib-reattempt-btn" data-stats-reattempt="${idx}">Reattempt</button>
                  </div>
                </div>
              `;
            })
            .join("");

    return `
      <section>
        <div class="lib-header" style="margin-bottom: 14px;">
          <div>
            <div class="lib-breadcrumb">
              <button class="lib-crumb-btn" id="stats-back-topics">Stats</button>
              <span>/</span>
              <button class="lib-crumb-btn" id="stats-back-subtopics">${escapeHtml(topic?.shortTitle || "")}</button>
              <span>/</span>
              <span class="lib-crumb-btn current">${escapeHtml(sub.title)}</span>
            </div>
            <h2 class="lib-title">${escapeHtml(sub.title)} — Attempt Log</h2>
          </div>
        </div>
        <div class="lib-attempt-list">${listHtml}</div>
      </section>
    `;
  }

  _renderDataControls() {
    const statusHtml = this.importStatus
      ? `<p class="stats-import-status ${this.importStatus.ok ? "" : "err"}">${escapeHtml(this.importStatus.message)}</p>`
      : "";

    return `
      <section class="stats-data-section" aria-label="Data Management">
        <div class="stats-data-info">
          <span class="stats-data-title">On-Device Data</span>
          <span class="stats-data-sub">Export, import, or reset local progress (codetype_state_v2).</span>
        </div>
        <div class="stats-data-actions">
          <button class="btn-secondary" id="stats-btn-export">Export JSON</button>
          <button class="btn-secondary" id="stats-btn-import">Import JSON</button>
          <input type="file" accept=".json,application/json" id="stats-import-file" class="hidden-file-input" />
          <button class="btn-danger-ghost" id="stats-btn-reset">Reset Progress</button>
        </div>
        ${statusHtml}
      </section>
    `;
  }

  _renderResetModal() {
    return `
      <div class="modal-backdrop" id="stats-reset-modal" role="dialog" aria-modal="true" aria-labelledby="reset-modal-title">
        <div class="modal-card">
          <h3 class="modal-title" id="reset-modal-title">Reset All Progress?</h3>
          <p class="modal-copy">Reset all topic progress, ratings, cooldowns, and attempt logs? Export a backup first if needed.</p>
          <div class="modal-actions">
            <button class="btn-secondary" id="modal-cancel-reset">Cancel</button>
            <button class="btn-danger" id="modal-confirm-reset">Reset Everything</button>
          </div>
        </div>
      </div>
    `;
  }

  _bindEvents(s) {
    // No rank modal bindings needed in statsView (handled by top-bar rank pill)

    this.root.querySelectorAll("[data-open-topic]").forEach((el) => {
      el.addEventListener("click", () => {
        this.selectedTopicId = el.dataset.openTopic;
        this.selectedSubtopicId = null;
        this.importStatus = null;
        this.pendingSlideDir = "right";
        this.render();
      });
    });

    this.root.querySelectorAll("[data-open-subtopic]").forEach((el) => {
      el.addEventListener("click", () => {
        this.selectedSubtopicId = el.dataset.openSubtopic;
        this.importStatus = null;
        this.pendingSlideDir = "right";
        this.render();
      });
    });

    this.root.querySelectorAll("[data-drill-topic]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        this.onDrillInBlitz(el.dataset.drillTopic);
      });
    });

    this.root.querySelector("#stats-back-topics")?.addEventListener("click", () => {
      this.selectedTopicId = null;
      this.selectedSubtopicId = null;
      this.pendingSlideDir = "left";
      this.render();
    });

    this.root.querySelector("#stats-back-subtopics")?.addEventListener("click", () => {
      this.selectedSubtopicId = null;
      this.pendingSlideDir = "left";
      this.render();
    });

    if (this.selectedSubtopicId) {
      const attempts = (s.attemptLog || [])
        .filter((a) => a.subtopicId === this.selectedSubtopicId)
        .slice()
        .reverse();

      this.root.querySelectorAll("[data-stats-reattempt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const att = attempts[Number(btn.dataset.statsReattempt)];
          if (att) this.onReattempt(att);
        });
      });
    }

    // Data controls
    this.root.querySelector("#stats-btn-export")?.addEventListener("click", () => {
      downloadBackup();
      this.importStatus = { ok: true, message: "Backup downloaded." };
      showToast("JSON Exported", "success");
      this.render();
    });

    const fileInput = this.root.querySelector("#stats-import-file");
    this.root.querySelector("#stats-btn-import")?.addEventListener("click", () => {
      fileInput?.click();
    });

    fileInput?.addEventListener("change", () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const res = importJSON(String(reader.result || ""));
        if (res.ok) {
          this.importStatus = { ok: true, message: "Backup imported successfully." };
          showToast("Backup Imported", "success");
          this.selectedTopicId = null;
          this.selectedSubtopicId = null;
          this.onDataChanged();
        } else {
          this.importStatus = { ok: false, message: res.error || "Import failed." };
          showToast("Import Failed", "error");
        }
        this.render();
      };
      reader.readAsText(file);
    });

    const closeModalAnimated = (after) => {
      const modal = this.root.querySelector("#stats-reset-modal");
      animateModalClose(modal, () => {
        this.showResetModal = false;
        if (after) after();
        this.render();
      }, 140);
    };

    this.root.querySelector("#stats-btn-reset")?.addEventListener("click", () => {
      this.showResetModal = true;
      this.render();
    });

    const modalEl = this.root.querySelector("#stats-reset-modal");
    if (modalEl) {
      modalEl.addEventListener("click", (ev) => {
        if (ev.target === modalEl) closeModalAnimated();
      });
    }

    this.root.querySelector("#modal-cancel-reset")?.addEventListener("click", () => {
      closeModalAnimated();
    });

    this.root.querySelector("#modal-confirm-reset")?.addEventListener("click", () => {
      closeModalAnimated(() => {
        resetAll();
        this.selectedTopicId = null;
        this.selectedSubtopicId = null;
        this.importStatus = { ok: true, message: "All local progress has been reset." };
        showToast("Progress Reset", "warn");
        this.onDataChanged();
      });
    });
  }
}
