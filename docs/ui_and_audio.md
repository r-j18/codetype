# UI Theme, Motion System & Web Audio

## Visual & Layout Rules (`css/variables.css`, `css/styles.css`)
- Monkeytype-inspired dark-grey palette (`#323437` main, `#2c2e31` sub, `#25272a` elevated, `#d1d0c5` text, `#646669` muted, `#e2b714` amber accent, `#ca4754` soft error red, `#7ec87e` success).
- Top-right navigation tabs (`endless | blitz | library | stats`), Rank Pill, and `sound` toggle stay pinned in a constant position; mode-specific controls sit in `.sub-bar` below.

## Motion System (`css/animations.css`, `js/ui/transitions.js`)
- GPU-only `transform`/`opacity` animations (`140ms–210ms`, `cubic-bezier(0.22, 1, 0.36, 1)`), respecting `@media (prefers-reduced-motion: reduce)`.
- Sliding amber pills on `#nav-tabs` and `#mode-selector`, directional view slides (`±18px`, `200ms`), sub-view drill-down slides (`±14px`, `170ms`), smooth modal enter/exit (`140ms`), and bottom-center `showToast(msg, type)`.

## Web Audio Synth (`js/audio.js`)
- 100% Web Audio API (zero external audio files): micro-varied key-tick, soft low thud on rescue, 2-note pass chime, gentle flashcard dismiss blip, warm 3-note finish chord, ascending `rankUp()` chime, and soft `derank()` tone. Respects `sound: on/off` and `Ctrl+M`.
