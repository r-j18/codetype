// Reusable Monkeytype-speed UI transition helpers (GPU-only, zero input blocking)

export const VIEW_ORDER = {
  endless: 0,
  blitz: 1,
  library: 2,
  stats: 3
};

export function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Position the sliding amber indicator pill behind the active nav tab.
 * Uses GPU `transform: translateX(...)` + `width`.
 */
export function updateSlidingPill(navContainer, activeBtn, pillEl) {
  if (!navContainer || !activeBtn || !pillEl) return;
  const left = activeBtn.offsetLeft;
  const width = activeBtn.offsetWidth;
  pillEl.style.width = `${width}px`;
  pillEl.style.transform = `translateX(${left}px)`;
  pillEl.classList.add("is-ready");
}

/**
 * Apply a directional entrance animation, cancelling any in-flight class cleanly.
 * @param {HTMLElement|null} el
 * @param {"right"|"left"} direction - "right" slides in from +X, "left" from -X
 * @param {"view"|"sub"} variant
 */
export function animateDirectionalEnter(el, direction = "right", variant = "view") {
  if (!el || prefersReducedMotion()) return;
  const rightCls = variant === "sub" ? "sub-enter-right" : "view-enter-right";
  const leftCls = variant === "sub" ? "sub-enter-left" : "view-enter-left";

  el.classList.remove(rightCls, leftCls);
  void el.offsetWidth; // Force reflow so rapid switches restart cleanly
  el.classList.add(direction === "left" ? leftCls : rightCls);
}

/**
 * Animate a modal/backdrop exit before invoking `onDone` (never snaps off abruptly).
 */
export function animateModalClose(backdropEl, onDone, durationMs = 140) {
  if (!backdropEl || prefersReducedMotion()) {
    if (onDone) onDone();
    return;
  }
  if (backdropEl.classList.contains("is-closing")) return;
  backdropEl.classList.add("is-closing");
  setTimeout(() => {
    if (onDone) onDone();
  }, durationMs);
}

/**
 * Floating bottom-center toast helper.
 * @param {string} msg
 * @param {"info"|"success"|"warn"|"error"} type
 * @param {number} durationMs
 */
export function showToast(msg, type = "info", durationMs = 1800) {
  if (typeof document === "undefined") return;
  let host = document.getElementById("toast-host");
  if (!host) {
    host = document.createElement("div");
    host.id = "toast-host";
    host.className = "ct-toast-host";
    host.setAttribute("aria-live", "polite");
    document.body.appendChild(host);
  }

  const toast = document.createElement("div");
  toast.className = `ct-toast ${type}`;
  toast.textContent = msg;
  host.appendChild(toast);

  setTimeout(() => {
    if (prefersReducedMotion()) {
      toast.remove();
      return;
    }
    toast.classList.add("is-closing");
    setTimeout(() => toast.remove(), 170);
  }, durationMs);
}

const PAUSE_ICONS = {
  home: `<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>`,
  endless: `<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"/></svg>`,
  blitz: `<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  library: `<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  stats: `<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`
};

/**
 * Shared 3-column pause modal shell for Endless & Blitz modes.
 */
export function buildPauseModalMarkup({ eyebrow, subtitle, switchTarget, switchLabel, actionsHtml }) {
  return `
    <div class="endless-pause-card">
      <div class="pause-header-row">
        <div class="pause-nav-group">
          <button type="button" class="pause-icon-btn" data-pause-nav="home" aria-label="Home" title="Home">${PAUSE_ICONS.home}</button>
          <button type="button" class="pause-icon-btn" data-pause-nav="stats" aria-label="Stats" title="Stats">${PAUSE_ICONS.stats}</button>
        </div>
        <div class="pause-header-center">
          <p class="endless-pause-eyebrow">${eyebrow}</p>
          <h2 class="endless-pause-title">Paused</h2>
        </div>
        <div class="pause-nav-group">
          <button type="button" class="pause-icon-btn" data-pause-nav="library" aria-label="Library" title="Library">${PAUSE_ICONS.library}</button>
          <button type="button" class="pause-icon-btn" data-pause-nav="${switchTarget}" aria-label="${switchLabel}" title="${switchLabel}">${PAUSE_ICONS[switchTarget] || ""}</button>
        </div>
      </div>
      <p class="endless-pause-sub">${subtitle}</p>
      <div class="endless-pause-actions">
        ${actionsHtml}
      </div>
    </div>
  `;
}

/**
 * Hit-test typed character spans `[attrName]` to place a mid-buffer caret on click/tap.
 */
export function resolveClickCursorPos(containerEl, attrName, clientX, clientY, fallbackEnd) {
  if (!containerEl) return fallbackEnd;
  const spans = containerEl.querySelectorAll(`[${attrName}]`);
  if (spans.length === 0) return fallbackEnd;

  let bestPos = fallbackEnd;
  let bestScore = Infinity;

  for (const sp of spans) {
    const idx = Number(sp.getAttribute(attrName));
    const r = sp.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;

    if (clientY >= r.top && clientY <= r.bottom && clientX >= r.left && clientX <= r.right) {
      const midX = r.left + r.width / 2;
      return clientX < midX ? idx : idx + 1;
    }

    const dy = clientY < r.top ? r.top - clientY : clientY > r.bottom ? clientY - r.bottom : 0;
    const midX = r.left + r.width / 2;
    const dx = Math.abs(clientX - midX);
    const score = dy * 1000 + dx;
    if (score < bestScore) {
      bestScore = score;
      bestPos = clientX < midX ? idx : idx + 1;
    }
  }
  return bestPos;
}
