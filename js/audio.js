// Upgraded 100% Web Audio API tactile sound engine (zero external audio files)
// - Subtle mechanical key-tick with pitch/velocity micro-variation
// - Soft, low muted thud for a Hardstop strike (non-harsh)
// - Clean 2-note ascending chime on task pass
// - Gentle soft whoosh/blip when a flashcard dismisses
// - Warm 3-note chord on Topic Complete / Blitz Finish

class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  _ensureCtx() {
    try {
      if (!this.ctx && typeof window !== "undefined") {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended" && typeof this.ctx.resume === "function") {
        const p = this.ctx.resume();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
    } catch {
      // Never let Web Audio failures break gameplay or timers
    }
  }

  _tone(freq, startOffset, duration, type = "sine", volume = 0.04, endFreq = null) {
    if (!this.enabled) return;
    this._ensureCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + startOffset;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.006, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  // Subtle mechanical key-tick with slight pitch & velocity micro-variation
  tick() {
    if (!this.enabled) return;
    this._ensureCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const jitterFreq = 520 + (Math.random() - 0.5) * 90;
    const jitterVol = 0.022 + (Math.random() - 0.5) * 0.008;

    // Tiny filtered click body
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(jitterFreq, now);
    osc.frequency.exponentialRampToValueAtTime(jitterFreq * 0.45, now + 0.022);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1900, now);

    gain.gain.setValueAtTime(jitterVol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.028);
  }

  // Soft, low muted thud for a Hardstop strike (non-harsh)
  error() {
    this._tone(138, 0, 0.095, "sine", 0.065, 68);
  }

  // Clean 2-note ascending chime on task pass
  pass() {
    this._tone(587.33, 0, 0.09, "sine", 0.042);     // D5
    this._tone(880.0, 0.06, 0.14, "sine", 0.042);   // A5
  }

  // Gentle soft whoosh/blip when a flashcard dismisses
  dismiss() {
    if (!this.enabled) return;
    this._ensureCtx();
    if (!this.ctx) return;

    this._tone(340, 0, 0.065, "sine", 0.024, 510);
  }

  // Warm 3-note chord on Topic Complete / Blitz Finish
  finish() {
    this._tone(392.0, 0, 0.36, "sine", 0.042);      // G4
    this._tone(493.88, 0.07, 0.34, "sine", 0.038);  // B4
    this._tone(587.33, 0.14, 0.42, "sine", 0.04);   // D5
  }

  // Ascending chime on Rank-Up
  rankUp() {
    this._tone(523.25, 0, 0.14, "sine", 0.045);     // C5
    this._tone(659.25, 0.08, 0.16, "sine", 0.045);  // E5
    this._tone(783.99, 0.16, 0.22, "sine", 0.048);  // G5
    this._tone(1046.5, 0.25, 0.34, "sine", 0.05);   // C6
  }

  // Soft low tone on Derank
  derank() {
    this._tone(246.94, 0, 0.16, "sine", 0.038, 174.61);
  }
}

export const sound = new SoundEngine();
