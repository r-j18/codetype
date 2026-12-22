# CodeType — C++ DSA & STL Trainer

A fast, Monkeytype-inspired C++ DSA & STL typing trainer built with **vanilla HTML, CSS, and native ES Modules** (`type="module"`). Zero build step, zero npm dependencies, static-hosting ready.

---

## Quick Start

Because the app uses native ES Modules, serve it over HTTP (opening `index.html` via `file://` will be blocked by browser CORS):

```bash
# Python 3
python3 -m http.server 8080

# or Node
npx serve .
```

Then open `http://localhost:8080`.

---

## Features

- **Home & Navigation:** Landing page with 4 mode cards (`Endless`, `Blitz`, `Library`, `Stats`), top-left `</> codetype` home button, and URL-hash tab persistence on reload.
- **Endless Mode:** Banded C++ curriculum (5 topics, 23 subtopics, 2 bands) with 5s interleaved flashcards (`Space` pause/resume, any key skip), `flashcard (0 RR)` help button, `Esc` pause menu (`Resume`, `Show Flashcard`, `Restart Topic`), clickable Topic Picker, dynamic Light/Hard Boss rounds (2/3 blind rule), mandatory Remediation Gate, and cross-topic callbacks.
- **Forgiving Chunk Engine:** Free typing + `Backspace` inside the active chunk, Damerau-Levenshtein 1-edit typo tolerance (zero penalty), automatic Chunk Rescue on real drift/delimiter mismatch or `Tab`, and `Space`/`Enter` multiline newline + auto-indentation.
- **Blitz Mode:** `60s` countdown or `infinite` mode, Topic Scope dropdown, progressive round difficulty, `ghost: off` blind default (`Ctrl+G` toggle, unrated when ghost or Revision Mode is active), and post-run Revision Sheet.
- **Library & Practice Runner:** `Topic → Subtopic → Flashcards / Attempted Questions`, 2-click spoiler gate on unseen flashcards, unrated `Practice (3 Qs)`, and exact `Reattempt`.
- **Personal Rank & Stats:** 9-tier Valorant-style Rank Ladder (`Iron` → `Radiant`, `200 RR` per tier), Beat-Best-Time + WPM + Hot Streak bonuses, rotating solve-time stopwatch (pauses on blur/tab hide), 3-column single-frame Stats dashboard, and JSON Export/Import/Reset (`codetype_state_v2`).
- **Web Audio Synth:** 100% Web Audio API tactile key-ticks, rescue thuds, pass chimes, and rank-up/derank cues (`Ctrl+M` to mute).

---

## Project Structure

```text
codetype/
├── index.html                  # App shell: fixed top nav (endless | blitz | library | stats)
├── assets/ranks/               # Valorant-style rank PNGs (iron.png -> radiant.png)
├── css/
│   ├── variables.css           # Monkeytype dark-grey theme tokens
│   ├── styles.css              # Shared layout, topbar, Blitz UI, custom dropdown
│   ├── endless.css             # Flashcard, stopwatch, Forgiving Chunk typing box, pause modal
│   ├── library.css             # Topic/subtopic browser, 2-click spoiler gate, attempt cards
│   ├── stats.css               # Rank Hero Card, Rank Ladder, time buckets, data controls
│   └── animations.css          # GPU-only motion system + prefers-reduced-motion
├── js/
│   ├── app.js                  # Top-level view router & Rank-Up/Derank UI handler
│   ├── audio.js                # 100% Web Audio API synth (no external audio files)
│   ├── storage.js              # localStorage (codetype_state_v2), JSON Export/Import, Reset
│   ├── core/
│   │   ├── inputValidator.js   # Forgiving Chunk Engine (Damerau-Levenshtein editDist)
│   │   ├── rankEngine.js       # 9-tier Rank Ladder, RR scoring, Beat-Best-Time bonus
│   │   └── taskTimer.js        # Auto-pausing solve timer (visibilitychange / blur / Esc)
│   ├── curriculum/
│   │   ├── pools.js            # Shared semantic variable bundles & flip dictionaries
│   │   ├── rating.js           # Per-subtopic skill calibration (0–100, Endless only)
│   │   ├── generator.js        # Parametric blueprint generator + 8–10 anti-repeat cooldown
│   │   └── topics/             # v1: 5 topics, 23 subtopics, Light/Hard Bosses
│   ├── endless/
│   │   ├── endlessEngine.js    # Banded progression, 5s flashcards, Boss scaling, Remediation
│   │   ├── chunker.js          # Explicit chunk loader & fallback tokenizer
│   │   └── inputValidator.js   # Re-export of js/core/inputValidator.js
│   ├── blitz/
│   │   ├── blitzEngine.js      # 60s / Infinite Blitz, Topic Scope, progressive rounds
│   │   └── matcher.js          # Flexible whitespace & std:: normalizer
│   ├── practice/
│   │   └── practiceRunner.js   # Shared unrated runner for Quick Practice (3 Qs) & Reattempt
│   ├── library/
│   │   └── libraryView.js      # Topic -> Subtopic -> Flashcards / Attempted Questions
│   ├── stats/
│   │   └── statsView.js        # Rank Hero, Ladder, Time Buckets, 3-level drill-down
│   └── ui/
│       └── transitions.js      # Sliding pill, directional slides, modal close, showToast
└── docs/                       # Modular system documentation (+ docs/old/ archives)
```

---

## Key Conventions for Contributors

1. **Zero Build Step:** Keep everything pure ES Modules. Always include `.js` extensions in relative imports.
2. **C++ Style:** Assume `using namespace std;` (never require `std::`), use `nullptr` (never `NULL`), and default to `int` / `string`.
3. **Chunk Integrity:** Every blueprint's `chunkTpls` must join verbatim to the exact `target` string (`chunks.join("") === target`). `generator.js` throws on mismatch.
4. **Adding a Topic:**
   - Create `js/curriculum/topics/0X_name.js` with `subtopics` (`T1`/`T2`/`T3` blueprints, `>= 10` unique signatures per subtopic) and `bossTasks: { light, hard }`.
   - Register it in `js/curriculum/topics/index.js` under `TOPICS` and `BANDS`.
5. **Tuning Rank / RR:** Edit `RR_PER_RANK`, `ENDLESS_BASE_TABLE`, `BLITZ_BASE_TABLE`, or `BEAT_BEST_BONUS` in `js/core/rankEngine.js`.

---

## Keyboard Shortcuts

| Context | Shortcut | Action |
|---|---|---|
| Global | `Ctrl + M` | Toggle Web Audio sound |
| Endless (Gated Card) | `Space` | Reveal first flashcard & start 5s timer |
| Endless (Flashcard) | `Space` | Pause / resume 5s timer |
| Endless (Flashcard) | Any other key | Skip flashcard to recall |
| Endless / Blitz | `Esc` | Open / close Pause menu |
| Endless / Practice | `Tab` | Trigger Chunk Rescue (reveal active chunk) |
| Endless / Practice | `Space` / `Enter` (at `\n`) | Auto-newline + leading indentation |
| Blitz | `Ctrl + G` | Toggle ghost text |
| Blitz | `Ctrl + H` | Show hint |
| Blitz | `Enter` / `Alt + S` | Skip to next question |

---

## Documentation

Detailed per-system specs live in [`docs/`](docs/):
- [`docs/architecture.md`](docs/architecture.md)
- [`docs/curriculum.md`](docs/curriculum.md)
- [`docs/question_engine.md`](docs/question_engine.md)
- [`docs/rank_engine.md`](docs/rank_engine.md)
- [`docs/endless_and_validator.md`](docs/endless_and_validator.md)
- [`docs/blitz_library_stats.md`](docs/blitz_library_stats.md)
- [`docs/ui_and_audio.md`](docs/ui_and_audio.md)
- [`docs/persistence.md`](docs/persistence.md)
