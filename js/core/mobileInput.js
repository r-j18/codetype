// Mobile & Tablet Input Controller + Docked C++ Symbol Strip (#mobile-symbol-bar)
// - Hybrid Modality Detection (Soft Keyboard vs Physical Keyboard)
// - Automatic Smart Symbol Auto-Fill toggle ([auto: on/off])
// - pointerdown + preventDefault() on all strip buttons so tapping never blurs input
// - Compact icon buttons for Hint / Skip / Pause

const AUTO_STORAGE_KEY = "codetype_symbol_auto_v1";
const STRIP_SYMBOLS = [
  "=", "==", "!=", "<=", ">=",
  "+", "-", "*", "/", "%", "++", "--",
  "&&", "||", "::", "->", "<<", ">>",
  ";", "(", ")", "{", "}", "<", ">", "[", "]",
  "_", ".", ",", ":", "?", "!", "&", "|", "^", "~", "'", '"', "\\"
];

const ICON_HINT = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/></svg>`;
const ICON_SKIP = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>`;
const ICON_PAUSE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function isSymbolAutoFillEnabled() {
  try {
    const saved = localStorage.getItem(AUTO_STORAGE_KEY);
    if (saved === "on") return true;
    if (saved === "off") return false;
  } catch {
    // ignore storage errors
  }
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(pointer: coarse)").matches;
  }
  return false;
}

export function setSymbolAutoFillPref(enabled) {
  try {
    localStorage.setItem(AUTO_STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // ignore storage errors
  }
}

export class MobileSymbolBar {
  constructor(options = {}) {
    this.onInsert = options.onInsert || (() => {});
    this.onHint = options.onHint || (() => {});
    this.onSkip = options.onSkip || (() => {});
    this.onPause = options.onPause || (() => {});
    this.onAutoChange = options.onAutoChange || (() => {});

    this.autoEnabled = isSymbolAutoFillEnabled();
    this.visible = false;
    this.barEl = null;
    this._posTimers = [];

    this._onViewportChange = this._updatePosition.bind(this);
    this._mount();
  }

  _mount() {
    if (typeof document === "undefined") return;
    let bar = document.getElementById("mobile-symbol-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "mobile-symbol-bar";
      bar.className = "mobile-symbol-bar hidden";
      bar.setAttribute("role", "toolbar");
      bar.setAttribute("aria-label", "C++ Symbol Bar");
      document.body.appendChild(bar);
    }
    this.barEl = bar;
    this._render();

    if (typeof window !== "undefined") {
      window.addEventListener("resize", this._onViewportChange);
      if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", this._onViewportChange);
        window.visualViewport.addEventListener("scroll", this._onViewportChange);
      }
    }
  }

  _render() {
    if (!this.barEl) return;
    const symBtns = STRIP_SYMBOLS.map(
      (sym) => `<button type="button" class="sym-btn" data-sym="${escapeAttr(sym)}">${escapeAttr(sym)}</button>`
    ).join("");

    this.barEl.innerHTML = `
      <div class="sym-scroll">
        <button type="button" class="sym-btn sym-auto ${this.autoEnabled ? "active" : ""}" id="sym-btn-auto" title="Toggle symbol auto-fill">
          auto:${this.autoEnabled ? "on" : "off"}
        </button>
        ${symBtns}
      </div>
      <div class="sym-actions">
        <button type="button" class="sym-btn sym-act" id="sym-btn-hint" title="Hint" aria-label="Hint">${ICON_HINT}</button>
        <button type="button" class="sym-btn sym-act" id="sym-btn-skip" title="Skip" aria-label="Skip">${ICON_SKIP}</button>
        <button type="button" class="sym-btn sym-act" id="sym-btn-pause" title="Pause" aria-label="Pause">${ICON_PAUSE}</button>
      </div>
    `;

    // Use pointerdown + preventDefault() so tapping never blurs the typing box
    const bindTap = (el, fn) => {
      if (!el) return;
      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        fn();
      });
    };

    bindTap(this.barEl.querySelector("#sym-btn-auto"), () => {
      this.autoEnabled = !this.autoEnabled;
      setSymbolAutoFillPref(this.autoEnabled);
      this._render();
      this.onAutoChange(this.autoEnabled);
    });

    this.barEl.querySelectorAll("[data-sym]").forEach((btn) => {
      bindTap(btn, () => this.onInsert(btn.dataset.sym));
    });

    bindTap(this.barEl.querySelector("#sym-btn-hint"), () => this.onHint());
    bindTap(this.barEl.querySelector("#sym-btn-skip"), () => this.onSkip());
    bindTap(this.barEl.querySelector("#sym-btn-pause"), () => this.onPause());
  }

  _updatePosition() {
    if (!this.barEl || !this.visible || typeof window === "undefined") return;
    const vv = window.visualViewport;
    if (!vv) {
      this.barEl.style.bottom = "0px";
      return;
    }
    const bottomOffset = Math.max(0, Math.round(window.innerHeight - (vv.height + vv.offsetTop)));
    this.barEl.style.bottom = `${bottomOffset}px`;
    this.barEl.style.left = `${Math.max(0, Math.round(vv.offsetLeft))}px`;
    this.barEl.style.width = `${Math.round(vv.width)}px`;
  }

  syncPositionSoon(focusTarget = null) {
    this._clearPosTimers();
    this._updatePosition();
    for (const delay of [80, 220, 400]) {
      const id = setTimeout(() => {
        this._updatePosition();
        if (focusTarget && delay === 220 && typeof focusTarget.scrollIntoView === "function") {
          focusTarget.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, delay);
      this._posTimers.push(id);
    }
  }

  _clearPosTimers() {
    for (const id of this._posTimers) clearTimeout(id);
    this._posTimers = [];
  }

  show() {
    this.visible = true;
    if (this.barEl) {
      this.barEl.classList.remove("hidden");
      this.syncPositionSoon();
    }
  }

  hide() {
    this.visible = false;
    this._clearPosTimers();
    if (this.barEl) {
      this.barEl.classList.add("hidden");
    }
  }

  destroy() {
    this._clearPosTimers();
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", this._onViewportChange);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener("resize", this._onViewportChange);
        window.visualViewport.removeEventListener("scroll", this._onViewportChange);
      }
    }
    this.barEl?.remove();
    this.barEl = null;
  }
}
