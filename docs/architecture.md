# Architecture & Core Conventions

- **Tech Stack:** Vanilla HTML, CSS, and native ES Modules (`type="module"`). Zero build step, static-hosting ready.
- **Language:** C++17/20 only (`using namespace std;` assumed, `nullptr` instead of `NULL`, default to `int` and `string`).
- **Entry & Shell:** `index.html` + `js/app.js` top-level router (`endless | blitz | library | stats`).

## Module Layout
- `js/core/` — `rankEngine.js`, `inputValidator.js` (Forgiving Chunk Engine), `taskTimer.js`
- `js/curriculum/` — `pools.js`, `rating.js`, `generator.js`, `topics/index.js`, `topics/01..05_*.js`
- `js/endless/` — `endlessEngine.js`, `chunker.js`, `inputValidator.js` (re-export)
- `js/blitz/` — `blitzEngine.js`, `matcher.js`
- `js/practice/` — `practiceRunner.js`
- `js/library/` — `libraryView.js`
- `js/stats/` — `statsView.js`
- `js/ui/` — `transitions.js`
- `js/` — `app.js`, `audio.js`, `storage.js`
