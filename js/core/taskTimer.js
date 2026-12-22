// Clean Task Timer for Endless Mode
// Starts when prompt card is visible, unblurred, and unpaused.
// Pauses automatically on tab hide (visibilitychange), window blur, or modal/pause state.

export function createTaskTimer(options = {}) {
  const onTick = options.onTick || (() => {});
  let running = false;
  let paused = false;
  let accumulatedMs = 0;
  let lastStartMs = 0;
  let intervalId = null;
  let destroyed = false;

  function getElapsedMs() {
    if (!running || paused) return Math.round(accumulatedMs);
    return Math.round(accumulatedMs + Math.max(0, performance.now() - lastStartMs));
  }

  function startInterval() {
    clearInterval(intervalId);
    intervalId = setInterval(() => {
      if (running && !paused && !destroyed) {
        onTick(getElapsedMs());
      }
    }, 100);
  }

  function pause() {
    if (!running || paused || destroyed) return;
    accumulatedMs += Math.max(0, performance.now() - lastStartMs);
    paused = true;
    clearInterval(intervalId);
    intervalId = null;
  }

  function resume() {
    if (!running || !paused || destroyed) return;
    if (typeof document !== "undefined" && document.hidden) return;
    paused = false;
    lastStartMs = performance.now();
    startInterval();
  }

  function handleVisibility() {
    if (typeof document === "undefined") return;
    if (document.hidden) {
      pause();
    } else {
      resume();
    }
  }

  function handleBlur() {
    pause();
  }

  function handleFocus() {
    resume();
  }

  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", handleVisibility);
  }
  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);
  }

  return {
    start() {
      if (destroyed) return;
      accumulatedMs = 0;
      running = true;
      paused = typeof document !== "undefined" && Boolean(document.hidden);
      lastStartMs = performance.now();
      if (!paused) startInterval();
    },

    pause,
    resume,
    getElapsedMs,

    stop() {
      const finalMs = getElapsedMs();
      running = false;
      paused = false;
      clearInterval(intervalId);
      intervalId = null;
      return finalMs;
    },

    destroy() {
      destroyed = true;
      running = false;
      clearInterval(intervalId);
      intervalId = null;
      if (typeof document !== "undefined" && typeof document.removeEventListener === "function") {
        document.removeEventListener("visibilitychange", handleVisibility);
      }
      if (typeof window !== "undefined" && typeof window.removeEventListener === "function") {
        window.removeEventListener("blur", handleBlur);
        window.removeEventListener("focus", handleFocus);
      }
    }
  };
}
