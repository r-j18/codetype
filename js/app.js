// Top-level view router for CodeType (Endless | Blitz | Library | Stats)

import { sound } from "./audio.js";
import { loadState, setActiveView, getPlayerRank } from "./storage.js";
import { EndlessEngine } from "./endless/endlessEngine.js";
import { BlitzEngine } from "./blitz/blitzEngine.js";
import { PracticeRunner } from "./practice/practiceRunner.js";
import { LibraryView } from "./views/libraryView.js";
import { StatsView } from "./stats/statsView.js";
import { VIEW_ORDER, updateSlidingPill, animateDirectionalEnter, animateModalClose, showToast } from "./ui/transitions.js";
import { RANK_TIERS, getRankInfo, RR_PER_RANK } from "./core/rankEngine.js";
import { initAccountModal } from "./ui/accountModal.js";

initAccountModal({
  onCloudPull: () => {
    if (typeof updateTopRankPill === 'function') updateTopRankPill();
    switchView(activeView, { preserveLibraryState: true, preserveStatsState: true });
  },
  onToast: (msg) => showToast(msg)
});

const touchPauseBtn = document.getElementById("touch-pause-btn");
touchPauseBtn?.addEventListener("click", () => {
  if (activeView === "endless") endlessEngine.pause();
  else if (activeView === "blitz") blitzEngine.pause();
});

const el = {
  homeView: document.getElementById("home-view"),
  endlessView: document.getElementById("endless-view"),
  arenaView: document.getElementById("arena-view"),
  resultsView: document.getElementById("results-view"),
  practiceView: document.getElementById("practice-view"),
  libraryView: document.getElementById("library-view"),
  statsView: document.getElementById("stats-view"),

  brandReset: document.getElementById("brand-reset"),
  brandBadge: document.getElementById("brand-badge"),
  navContainer: document.getElementById("nav-tabs"),
  navPill: document.getElementById("nav-pill"),
  navTabs: document.querySelectorAll("#nav-tabs .ctrl-btn"),
  blitzControls: document.getElementById("blitz-controls"),
  endlessControls: document.getElementById("endless-controls"),
  endlessBandIndicator: document.getElementById("endless-band-indicator"),
  toggleSound: document.getElementById("toggle-sound"),
  soundState: document.getElementById("sound-state"),
  rankPill: document.getElementById("top-rank-pill"),
  rankImg: document.getElementById("top-rank-img"),
  rankDot: document.getElementById("top-rank-dot"),
  rankText: document.getElementById("top-rank-text"),
  rankDelta: document.getElementById("top-rank-delta")
};

let activeView = null;
let returnViewFromPractice = "library";

const endlessEngine = new EndlessEngine(el.endlessView, {
  onBandChange: (label) => {
    if (el.endlessBandIndicator) el.endlessBandIndicator.textContent = label;
  },
  onNavigate: (view) => switchView(view),
  onRankResult: (res) => handleRankResult(res)
});

const blitzEngine = new BlitzEngine({
  arenaView: el.arenaView,
  resultsView: el.resultsView,
  modeContainer: document.getElementById("mode-selector"),
  modePill: document.getElementById("mode-pill"),
  modeButtons: document.querySelectorAll("#mode-selector .ctrl-btn"),
  scopeDropdown: document.getElementById("blitz-scope-dropdown"),
  scopeTrigger: document.getElementById("blitz-scope-trigger"),
  scopeLabel: document.getElementById("blitz-scope-label"),
  scopeMenu: document.getElementById("blitz-scope-menu"),
  roundBadge: document.getElementById("blitz-round-badge"),
  btnResetRound: document.getElementById("btn-reset-round"),
  toggleGhost: document.getElementById("toggle-ghost"),
  ghostState: document.getElementById("ghost-state"),

  hudTimer: document.getElementById("hud-timer"),
  hudTimerLabel: document.getElementById("hud-timer-label"),
  hudTimerWrap: document.querySelector(".hud-stat.primary"),
  hudTasks: document.getElementById("hud-tasks"),
  hudTpm: document.getElementById("hud-tpm"),
  hudWpm: document.getElementById("hud-wpm"),
  hudAcc: document.getElementById("hud-acc"),

  taskCategory: document.getElementById("task-category"),
  revisionModePill: document.getElementById("revision-mode-pill"),
  taskPb: document.getElementById("task-pb"),
  taskGiven: document.getElementById("task-given"),
  taskGivenText: document.getElementById("task-given-text"),
  taskPrompt: document.getElementById("task-prompt"),
  hintBanner: document.getElementById("hint-banner"),
  hintText: document.getElementById("hint-text"),

  codeBox: document.getElementById("code-box"),
  codeDisplay: document.getElementById("code-display"),
  caret: document.getElementById("caret"),
  hiddenInput: document.getElementById("hidden-input"),
  focusOverlay: document.getElementById("focus-overlay"),

  btnHint: document.getElementById("btn-hint"),
  btnSkip: document.getElementById("btn-skip"),
  btnRestart: document.getElementById("btn-restart"),
  btnFinish: document.getElementById("btn-finish"),

  resultsSubtitle: document.getElementById("results-subtitle"),
  newPbBadge: document.getElementById("new-pb-badge"),
  resTpm: document.getElementById("res-tpm"),
  resWpm: document.getElementById("res-wpm"),
  resTasks: document.getElementById("res-tasks"),
  resAcc: document.getElementById("res-acc"),
  btnPlayAgain: document.getElementById("btn-play-again"),
  btnPracticeMissed: document.getElementById("btn-practice-missed"),
  revisionList: document.getElementById("revision-list")
}, {
  onNavigate: (view) => switchView(view),
  onRankResult: (res) => handleRankResult(res)
});

const practiceRunner = new PracticeRunner(el.practiceView, {
  onClose: () => {
    switchView(returnViewFromPractice, {
      preserveLibraryState: returnViewFromPractice === "library",
      preserveStatsState: returnViewFromPractice === "stats"
    });
  }
});

const libraryView = new LibraryView(el.libraryView, {
  onDrillSubtopic: (subtopicId) => {
    returnViewFromPractice = "library";
    deactivateAll();
    document.body.classList.remove("is-library-active");
    el.libraryView.classList.add("hidden");
    el.blitzControls.classList.add("hidden");
    el.endlessControls.classList.add("hidden");
    el.brandBadge.textContent = "PRACTICE";
    practiceRunner.startQuickPractice(subtopicId, "Back to Library");
  },
  onDrillTopic: (topicId) => {
    returnViewFromPractice = "library";
    deactivateAll();
    document.body.classList.remove("is-library-active");
    el.libraryView.classList.add("hidden");
    el.blitzControls.classList.add("hidden");
    el.endlessControls.classList.add("hidden");
    el.brandBadge.textContent = "TOPIC DRILL";
    practiceRunner.startTopicPractice(topicId, "Back to Library");
  },
  onDrillBoss: (topicId) => {
    returnViewFromPractice = "library";
    deactivateAll();
    document.body.classList.remove("is-library-active");
    el.libraryView.classList.add("hidden");
    el.blitzControls.classList.add("hidden");
    el.endlessControls.classList.add("hidden");
    el.brandBadge.textContent = "BOSS DRILL";
    practiceRunner.startBossPractice(topicId, "Back to Library");
  }
});

const statsView = new StatsView(el.statsView, {
  onDrillInBlitz: (topicId) => {
    blitzEngine.drillTopic(topicId);
    switchView("blitz");
  },
  onReattempt: (attempt) => {
    returnViewFromPractice = "stats";
    deactivateAll();
    el.statsView.classList.add("hidden");
    el.blitzControls.classList.add("hidden");
    el.endlessControls.classList.add("hidden");
    el.brandBadge.textContent = "REATTEMPT";
    practiceRunner.startReattempt(attempt, "Back to Stats");
  },
  onDataChanged: () => {
    endlessEngine.mount();
    blitzEngine.resetSession(false, false);
    refreshRankPill();
  }
});

let rankDeltaTimer = null;
function refreshRankPill(delta = null) {
  const pr = getPlayerRank();
  const info = getRankInfo(pr.totalRR);
  if (el.rankText) {
    el.rankText.textContent = info.isRadiant
      ? `${info.name} · ${info.totalRR} RR`
      : `${info.name} · ${info.rrInTier} RR`;
  }
  if (el.rankDot) el.rankDot.style.background = info.tint;
  if (el.rankImg && el.rankImg.getAttribute("src") !== info.img) {
    el.rankImg.style.display = "";
    if (el.rankDot) el.rankDot.style.display = "none";
    el.rankImg.alt = info.name;
    el.rankImg.src = info.img;
  }

  if (delta !== null && delta !== 0 && el.rankDelta) {
    clearTimeout(rankDeltaTimer);
    const sign = delta > 0 ? "+" : "";
    el.rankDelta.textContent = `${sign}${delta} RR`;
    el.rankDelta.className = `rank-delta-pop ${delta > 0 ? "pos" : "neg"}`;
    rankDeltaTimer = setTimeout(() => {
      el.rankDelta.classList.add("hidden");
    }, 1500);
  }
}

function showRankUpModal(oldRank, newRank) {
  sound.rankUp();
  const modal = document.createElement("div");
  modal.className = "modal-backdrop";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.innerHTML = `
    <div class="modal-card rankup-card" style="border-color: ${newRank.tint}44;">
      <p class="endless-pause-eyebrow" style="color:${newRank.tint};">RANK UP</p>
      <h2 class="modal-title">Promoted to ${newRank.name}</h2>
      <div class="rankup-badges">
        <img class="rankup-img old" src="${oldRank.img}" alt="${oldRank.name}" onerror="this.style.display='none'" />
        <span class="rankup-arrow">→</span>
        <img class="rankup-img" src="${newRank.img}" alt="${newRank.name}" onerror="this.style.display='none'" />
      </div>
      <p class="modal-copy">${newRank.totalRR} Total RR</p>
      <button class="btn-primary" id="rankup-dismiss">Continue (Space / Enter)</button>
    </div>
  `;

  const close = () => {
    window.removeEventListener("keydown", onKey, true);
    animateModalClose(modal, () => modal.remove(), 140);
  };
  const onKey = (e) => {
    if (e.key === " " || e.key === "Enter" || e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  };

  window.addEventListener("keydown", onKey, true);
  modal.addEventListener("click", (ev) => {
    if (ev.target === modal) close();
  });
  modal.querySelector("#rankup-dismiss")?.addEventListener("click", close);
  document.body.appendChild(modal);
}

function handleRankResult(res) {
  if (!res || (!res.rated && !res.awarded)) return;
  refreshRankPill(res.delta);

  if (res.rankUp) {
    showRankUpModal(res.oldRank, res.newRank);
  } else if (res.derank) {
    sound.derank();
    showToast(`Demoted to ${res.newRank.name} · ${res.newRank.rrInTier} RR`, "warn", 2200);
  }
}

function deactivateAll() {
  endlessEngine.deactivate();
  blitzEngine.deactivate();
  practiceRunner.deactivate();
  libraryView.deactivate();
}

function switchView(view, options = {}) {
  const validViews = ["home", "endless", "blitz", "library", "stats"];
  if (!validViews.includes(view)) view = "home";

  const prevView = activeView;
  const oldIdx = prevView && prevView in VIEW_ORDER ? VIEW_ORDER[prevView] : null;
  const newIdx = view in VIEW_ORDER ? VIEW_ORDER[view] : null;
  const direction = oldIdx !== null && newIdx !== null && newIdx < oldIdx ? "left" : "right";

  activeView = view;
  if (typeof document !== "undefined") {
    document.body.classList.toggle("is-library-active", view === "library");
  }
  if (view !== "home") setActiveView(view);
  if (typeof window !== "undefined" && window.location) {
    const nextHash = `#${view}`;
    if (window.location.hash !== nextHash) {
      history.replaceState(null, "", nextHash);
    }
  }
  deactivateAll();

  let activeBtn = null;
  el.navTabs.forEach((btn) => {
    const isActive = btn.dataset.view === view;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
    if (isActive) activeBtn = btn;
  });

  updateSlidingPill(el.navContainer, activeBtn, el.navPill);

  el.homeView.classList.toggle("hidden", view !== "home");
  el.endlessView.classList.toggle("hidden", view !== "endless");
  el.arenaView.classList.toggle("hidden", view !== "blitz");
  el.resultsView.classList.add("hidden");
  el.practiceView.classList.add("hidden");
  el.libraryView.classList.toggle("hidden", view !== "library");
  el.statsView.classList.toggle("hidden", view !== "stats");

  el.blitzControls.classList.toggle("hidden", view !== "blitz");
  el.endlessControls.classList.toggle("hidden", view !== "endless");

  const touchPauseBtnEl = document.getElementById("touch-pause-btn");
  if (touchPauseBtnEl) {
    touchPauseBtnEl.classList.toggle("hidden", view !== "endless" && view !== "blitz");
  }
  if (view === "home") {
    el.brandBadge.textContent = "C++";
    if (prevView !== null) animateDirectionalEnter(el.homeView, "left", "view");
  } else if (view === "endless") {
    el.brandBadge.textContent = "ENDLESS";
    if (prevView !== null) endlessEngine.restartTopic();
    endlessEngine.activate();
    if (prevView !== null) animateDirectionalEnter(el.endlessView, direction, "view");
  } else if (view === "blitz") {
    el.brandBadge.textContent = blitzEngine.mode === "infinite" ? "INFINITE" : "DSA BLITZ";
    blitzEngine.resetSession(false, false);
    blitzEngine.activate();
    if (prevView !== null) animateDirectionalEnter(el.arenaView, direction, "view");
  } else if (view === "library") {
    el.brandBadge.textContent = "LIBRARY";
    if (!options.preserveLibraryState) {
      libraryView.resetToRoot();
    }
    libraryView.render();
    if (prevView !== null) animateDirectionalEnter(el.libraryView, direction, "view");
  } else {
    el.brandBadge.textContent = "STATS";
    if (!options.preserveStatsState) {
      statsView.resetToRoot();
    }
    statsView.render();
    if (prevView !== null) animateDirectionalEnter(el.statsView, direction, "view");
  }
}

function toggleSoundMode() {
  sound.enabled = !sound.enabled;
  el.soundState.textContent = sound.enabled ? "on" : "off";
  el.toggleSound.classList.toggle("active", sound.enabled);
  if (activeView === "blitz" && !practiceRunner.active) blitzEngine.focusInput();
}

// Global shortcuts
window.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.key.toLowerCase() === "m") {
    e.preventDefault();
    toggleSoundMode();
    return;
  }

  if (practiceRunner.active) return;

  if (activeView === "blitz") {
    blitzEngine.handleKeyDown(e);
  }
});

window.addEventListener("resize", () => {
  const activeBtn = el.navContainer?.querySelector(".ctrl-btn.active");
  updateSlidingPill(el.navContainer, activeBtn, el.navPill);
  if (!practiceRunner.active && activeView === "blitz") {
    blitzEngine.handleResize();
  }
});

el.navTabs.forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

function showPersonalRankModal() {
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
            return `<span class="rank-delta-chip ${cls}">${sign}${d.delta} RR · ${d.mode}</span>`;
          })
          .join("");

  const ladderHtml = RANK_TIERS.map((t) => {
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

  const modal = document.createElement("div");
  modal.className = "modal-backdrop";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Personal Rank");
  modal.innerHTML = `
    <div class="modal-card rank-ladder-modal-card">
      <div class="rev-top">
        <div>
          <p class="endless-pause-eyebrow" style="color:${info.tint};">PERSONAL RANK</p>
          <h3 class="modal-title">${info.name} · ${info.totalRR} RR</h3>
        </div>
        <button type="button" class="btn-secondary" id="modal-close-rank">Close</button>
      </div>
      <section class="rank-hero-card" aria-label="Personal Rank">
        <div class="rank-hero-wash" style="background: radial-gradient(circle at 12% 30%, ${info.tint}, transparent 65%);"></div>
        <div class="rank-hero-top">
          <div class="rank-hero-id">
            <button type="button" class="rank-hero-logo-btn" id="modal-rank-logo-btn" title="Click to view all ranks">
              <img class="rank-hero-img" src="${info.img}" alt="${info.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-block';" />
              <span class="rank-hero-dot" style="display:none;background:${info.tint};"></span>
            </button>
            <div>
              <div class="rank-hero-name" style="color:${info.tint};">${info.name}</div>
              <div class="rank-hero-sub">${info.isRadiant ? `${info.totalRR} RR (Radiant)` : `${info.rrInTier} / ${RR_PER_RANK} RR · Total ${info.totalRR} RR`}</div>
            </div>
          </div>
          <div class="rank-hero-metrics">
            <span>Peak: <strong>${peakInfo.name} (${peakInfo.totalRR} RR)</strong></span>
            <span>Streak: <strong>${pr.blindStreak}</strong></span>
            <span>Best Streak: <strong>${pr.bestBlindStreak}</strong></span>
          </div>
        </div>
        <div class="rank-progress-track">
          <div class="rank-progress-fill" style="width:${pct}%;background:${info.tint};"></div>
        </div>
        <div class="rank-deltas-strip">${deltasHtml}</div>
      </section>
      <div class="rank-ladder-strip hidden" id="modal-rank-ladder">${ladderHtml}</div>
    </div>
  `;

  const close = () => {
    window.removeEventListener("keydown", onKey, true);
    animateModalClose(modal, () => modal.remove(), 140);
  };
  const onKey = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  };

  window.addEventListener("keydown", onKey, true);
  modal.addEventListener("click", (ev) => {
    if (ev.target === modal) close();
  });
  modal.querySelector("#modal-close-rank")?.addEventListener("click", close);
  modal.querySelector("#modal-rank-logo-btn")?.addEventListener("click", () => {
    modal.querySelector("#modal-rank-ladder")?.classList.toggle("hidden");
  });
  document.body.appendChild(modal);
}

el.toggleSound.addEventListener("click", toggleSoundMode);
el.rankPill?.addEventListener("click", showPersonalRankModal);

el.brandReset.addEventListener("click", () => {
  switchView("home");
});

document.querySelectorAll("[data-home-nav]").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.homeNav));
});

// Boot — stay on current hash tab on reload, or open Home on fresh visit
endlessEngine.mount();
refreshRankPill();
loadState();
const hashView = typeof window !== "undefined" ? window.location.hash.replace(/^#/, "") : "";
const initialView = ["home", "endless", "blitz", "library", "stats"].includes(hashView) ? hashView : "home";
switchView(initialView);
