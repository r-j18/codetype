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
