// Mobile & Tablet Input Controller + Docked C++ Symbol Strip (#mobile-symbol-bar)
// - Hybrid Modality Detection (Soft Keyboard vs Physical Keyboard)
// - Space-triggered Smart Symbol Auto-Fill toggle ([auto: on/off])
// - pointerdown + preventDefault() on all strip buttons so tapping never blurs input

const AUTO_STORAGE_KEY = "codetype_symbol_auto_v1";
const STRIP_SYMBOLS = [";", "(", ")", "{", "}", "<", ">", "[", "]", "_", "->"];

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
    this.baseViewportH =
      typeof window !== "undefined" ? (window.visualViewport?.height || window.innerHeight) : 800;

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

    if (typeof window !== "undefined" && window.visualViewport) {
      window.visualViewport.addEventListener("resize", this._onViewportChange);
      window.visualViewport.addEventListener("scroll", this._onViewportChange);
    }
  }

  _render() {
    if (!this.barEl) return;
    const symBtns = STRIP_SYMBOLS.map(
      (sym) => `<button type="button" class="sym-btn" data-sym="${sym}">${sym}</button>`
    ).join("");

    this.barEl.innerHTML = `
      <div class="sym-scroll">
        <button type="button" class="sym-btn sym-auto ${this.autoEnabled ? "active" : ""}" id="sym-btn-auto">
          auto: ${this.autoEnabled ? "on" : "off"}
        </button>
        ${symBtns}
      </div>
      <div class="sym-actions">
        <button type="button" class="sym-btn sym-act" id="sym-btn-hint">Hint</button>
        <button type="button" class="sym-btn sym-act" id="sym-btn-skip">Skip</button>
        <button type="button" class="sym-btn sym-act" id="sym-btn-pause">Pause</button>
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
    if (!vv) return;
    const bottomOffset = Math.max(0, window.innerHeight - (vv.height + vv.offsetTop));
    this.barEl.style.bottom = `${bottomOffset}px`;
  }

  show() {
    this.visible = true;
    if (this.barEl) {
      this.barEl.classList.remove("hidden");
      this._updatePosition();
    }
  }

  hide() {
    this.visible = false;
    if (this.barEl) {
      this.barEl.classList.add("hidden");
    }
  }

  destroy() {
    if (typeof window !== "undefined" && window.visualViewport) {
      window.visualViewport.removeEventListener("resize", this._onViewportChange);
      window.visualViewport.removeEventListener("scroll", this._onViewportChange);
    }
    this.barEl?.remove();
    this.barEl = null;
  }
}
