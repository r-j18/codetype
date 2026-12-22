## 6. Mobile & Tablet Optimization (`css/responsive.css`, `js/core/mobileInput.js`)

### 1. Unified Input Proxy (Soft + Physical Keyboards)
* **Hidden Input Proxy:** Route typing in `#endless-view`, `#arena-view`, and `#practice-view` through a visually hidden `<textarea>` (`autocorrect="off"`, `autocapitalize="none"`, `autocomplete="off"`, `spellcheck="false"`, `inputmode="text"`, `enterkeyhint="next"`).
* **Android/iOS Soft Keyboard Handling:** Soft keyboards frequently emit `key: "Unidentified"` (`keyCode: 229`) on `keydown`. Consume text via `beforeinput` / `input` (`insertText`, `deleteContentBackward`, `insertLineBreak`), clearing the proxy value after each event so predictive buffers never desync `chunkBuffer`.
* **Desktop & Tablet Hardware Keyboard:** Standard `keydown` shortcuts (`Tab`, `Esc`, `Alt+S`, `Ctrl+H`, `Ctrl+M`) continue to work with zero added latency.
* **Hybrid Modality Detection (Tablet Mix):**
  * Detect **Soft Keyboard Active** when a touch focus occurs AND `window.visualViewport.height` shrinks by `> 120px` (or `pointer: coarse` with no physical `keydown` detected).
  * Detect **Physical Keyboard Active** when non-229 `keydown` events arrive without a `visualViewport` shrink.
  * Automatically show the C++ Symbol Strip + enable Smart Symbol Auto-Fill in **Soft Keyboard** mode, and auto-hide the strip + disable auto-fill in **Physical Keyboard** mode (with a manual toggle override).

### 2. Space-Triggered Symbol Auto-Fill & Auto-Indent + Docked Symbol Strip
* **Auto-Fill Token Set:** `->`, `;`, `(`, `)`, `{`, `}`, `<`, `>`, `[`, `]`, `_`, `.`, `,` (match 2-char `->` before single chars).
* **When Active:** Automatically `ON` in Soft Keyboard mode (phones / touch tablets), `OFF` in Physical Keyboard mode—with a manual `auto: on / off` pill on the symbol strip (persisted in `localStorage`).
* **Space Key Resolution Order (when `chunkBuffer` has zero errors):**
  1. **Literal Space:** If the next expected char is `' '`, commit `' '` normally.
  2. **Newline + Auto-Indent:** If the next expected char is `\n`, commit `\n` plus all leading indentation spaces on the next line, landing the cursor on the first non-space character.
  3. **Symbol Auto-Fill (when `auto: on`):** If the next expected text starts with a token from the Auto-Fill Set, consume the contiguous run of matching symbols (crossing chunk boundaries cleanly when a chunk ends/starts with symbols, e.g., `x` + `Space` → `);`).
     * **Chain Auto-Indent:** If the filled symbol run lands directly on `\n`, immediately commit `\n` + all leading indentation spaces on the next line in the same tap (e.g., `v.push_back(x` + `Space` → completes `);`, breaks line, and indents to the next statement).
     * **Chain Post-Punctuation Space:** If a filled `,` or `;` is immediately followed by a single `' '` (e.g., `a, b` or `i = 0; i`), consume that trailing `' '` too so the next identifier can be typed right away.
  4. **Mismatch Guard:** If `chunkBuffer` currently has an error (red chars), `Space` does NOT auto-fill—it falls through to the forgiving validator so the user can `Backspace` and fix the typo.
* **Docked C++ Symbol Strip (`#mobile-symbol-bar`):**
  * Slim (`40px`), horizontally scrollable matte dark-grey strip pinned above the virtual keyboard via `window.visualViewport` (`env(safe-area-inset-bottom)` fallback).
  * **Buttons:** `[auto]` toggle | `;` `(` `)` `{` `}` `<` `>` `[` `]` `_` `->` | right-pinned `Hint` (`Tab` rescue), `Skip`, `Pause` (`Esc` menu).
  * Use `pointerdown` + `e.preventDefault()` on all strip buttons so tapping never blurs the code box or pauses the timer.
  
### 3. Compact Scrollable Top Bar & Touch Controls
* **Top Bar (`< 1024px`):**
  * Remains a single compact top row (`height: 48px`, `padding: 0 10px`).
  * Left: `</>` icon only below `480px` (`</> codetype` at `>= 480px`).
  * Center: horizontally scrollable tab strip (`Endless`, `Blitz`, `Library`, `Stats`) using `overflow-x: auto; white-space: nowrap; scrollbar-width: none; -webkit-overflow-scrolling: touch;` with subtle right-edge fade mask.
  * Right: compact Rank Pill (`18px` PNG + short RR) and sound toggle.
* **Touch Replacements for Desktop Keys:**
  * Blurred start / focus-pause overlays: tap anywhere on the overlay to focus input and resume (`Space` equivalent).
  * Primer Flashcard: tap card to pause/resume countdown; tap inline `skip to recall →` pill to start typing immediately.
  * Apply `touch-action: manipulation` across buttons and interactive cards to eliminate `300ms` tap delay and accidental double-tap zoom.

### 4. Responsive Breakpoints & Viewport Locking
* **Tablet (`640px – 1024px`):**
  * `#home-view`: `2 × 2` mode card grid.
  * `#stats-view`: `2`-column layout (Overview + Buckets stacked cleanly above Band 1 | Band 2).
  * Code box: `font-size: 1.05rem`, comfortable `44px` minimum touch targets.
* **Phone (`< 640px`):**
  * `#home-view`: single-column stacked mode cards with compact padding.
  * `#stats-view`: single-column vertical flow (Rank Hero → 2-col overview grid → 5 bucket rows → Band 1 → Band 2).
  * Code box: `font-size: 0.95rem`, `overflow-x: auto` for long lines, auto-scrolls horizontally to keep the active cursor centered.
  * Dynamic viewport height (`100dvh`) + `visualViewport` resize listener so the prompt, code box, and symbol strip always fit above the soft keyboard without page bounce.
