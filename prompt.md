# PROMPT.md — Phased Implementation Guide for `agy`

You are upgrading the existing **CodeType** vanilla HTML/CSS/ES Modules web app (`codetype/`) according to **`spec.md`** and **`curriculum.md`**.

## Core Directives (Read First)
1. **Zero Build Step:** Keep everything pure vanilla HTML, CSS, and native ES Modules (`type="module"`). No frameworks, no bundlers, no external npm dependencies.
2. **Preserve the Minimal Greyish UI:**
   * Keep the exact Monkeytype-inspired dark-grey aesthetic already established in `css/variables.css` and `css/styles.css` (`#323437` main bg, `#2c2e31` sub bg, `#d1d0c5` text, `#646669` muted/ghost text, `#e2b714` amber accent, `#ca4754` soft error red, `JetBrains Mono` + `Inter`).
   * Keep all primary navigation tabs **`endless` | `blitz` | `library` | `stats`** cleanly up in the **top bar** alongside the minimal controls. No sidebars, no flashy gradients, no clutter.
3. **C++ Only:** Remove C, Python, and legacy category pills (`all`, `stl / ds`, `algo`, `ptrs & bits`). All C++ code assumes `using namespace std;` and uses `nullptr`.
4. **Upgrade Web Audio (`js/audio.js`):** Keep it 100% Web Audio API (zero external audio files), but polish the sound design so it feels crisp and tactile:
   * Subtle mechanical key-tick with slight pitch/velocity micro-variation (not robotic).
   * Soft, low muted thud for a Hardstop strike (non-harsh).
   * Clean 2-note ascending chime on task pass.
   * Gentle soft whoosh/blip when a flashcard dismisses.
   * Warm 3-note chord on Topic Complete / Blitz Finish.
   * Respect the top-bar `sound: on/off` toggle and `Ctrl+M` shortcut everywhere.

---

## Execution Plan — Implement in 5 Clean Phases
Do **not** dump everything in one pass. Complete and verify each phase before moving to the next.

### Phase 1: Cleanup, Storage & Core Curriculum Engine
* Remove `js/data/c.js`, `js/data/python.js`, and legacy category buttons from `index.html`.
* Update the top bar in `index.html` to include the 4 minimal tabs: **`endless`**, **`blitz`**, **`library`**, **`stats`**, plus context-aware controls (e.g., sound toggle, mode-specific pills).
* Implement **`js/storage.js`** using `localStorage` key `codetype_state_v2` per `spec.md` §11 (ratings, `seenFlashcards`, per-subtopic `recentSignatures` capped at 10, `attemptLog`, `endless` state, `blitz` state, plus `exportJSON()`, `importJSON()`, and `resetAll()`).
* Implement **`js/curriculum/pools.js`**, **`js/curriculum/rating.js`**, and **`js/curriculum/generator.js`**:
  * Support matched slot tuples (never independent Cartesian products on matched pools).
  * Assert `chunks.join("") === target` on every generated question.
  * Enforce the per-subtopic **8–10 question anti-repeat cooldown** via `recentSignatures`.

### Phase 2: Populate Topics 1–8 (`js/curriculum/topics/`)
* Translate all 8 topics, 42 subtopics, 167 parametric blueprints, and 32 multiline Boss tasks from **`curriculum.md`** into:
  * `01_stl_basics.js` through `08_linked_lists.js`
  * `index.js` (ordered registry with Difficulty Bands 1, 2, 3)
* Double-check: zero `std::`, zero `NULL`, and every blueprint's `chunkTpls` join cleanly to valid C++.

### Phase 3: Modular Input Validator, Multiline Auto-Flow & Endless Mode
* Implement **`js/endless/chunker.js`** and **`js/endless/inputValidator.js`**:
  * Default `STRIKE_STRATEGY = "hardstop"` (Strike 1 rejects key without registering; Strike 2 reveals light-grey ghost text **strictly for the remaining untyped characters of the active chunk only**).
  * Keep `"chunk_buffer"` cleanly stubbed behind the exact same strategy interface.
  * Implement **Multiline Boss Auto-Flow**: when `target[cursor] === "\n"`, pressing **`Space`** (or `Enter`) auto-commits `"\n"` plus all leading indentation spaces on the next line so the user only hits `Space` and keeps typing.
* Implement **`js/endless/endlessEngine.js`** and **`css/endless.css`**:
  * Banded random topic progression (Band 1 → Band 2 → Band 3).
  * Interleaved `Flashcard → Blind Recall`: 5s smooth draining bar, **`Space`** to dismiss early (without typing a space), **hold `S`** to freeze the timer until released.
  * Mastered subtopics (`rating >= 75`) skip the flashcard; if Question 1 is missed/rescued, immediately drop rating and show the flashcard before Question 2.
  * Boss Round (3–4 tasks, no flashcards) → mandatory **Remediation Gate** (must clear weak concepts blind on a *different* generated question before topic completes).
  * Unpredictable Cross-Topic Callbacks (`nextCallbackIn = randomInt(7, 15)`).

### Phase 4: Blitz Mode Upgrades, Library & Shared Practice Runner
* Update **`js/blitz/blitzEngine.js`** (keeping core 60s mechanics intact):
  * Wire it to the unified C++ curriculum generator.
  * Add Topic Scope selector (`All Topics`, `Weakest Topics`, or specific Topic(s) 1–8).
  * Add progressive round difficulty (Round 1 → Round 2 → Round 3+) without affecting Endless ratings (`rated: false`).
* Implement **`js/practice/practiceRunner.js`**:
  * Shared unrated runner using `inputValidator.js` for both **Quick Practice** (3 fresh non-repeating questions for a subtopic) and **Exact Reattempt** (identical `prompt`, `target`, `chunks`, `signature` with zero mutation).
  * Log all runs to `attemptLog` with `rated: false` and `mode: "quick_practice"` or `"reattempt"`.
* Implement **`js/library/libraryView.js`** and **`css/library.css`**:
  * `Topic → Subtopic →` toggle between **Flashcards** and **Attempted Questions**.
  * Unseen flashcards (not in `seenFlashcards`) appear greyed out/blurred and require **2 clicks with an inline warning** to reveal.
  * Add **`Practice (3 Qs)`** button under each subtopic's flashcard and **`Reattempt`** under every attempted question.

### Phase 5: Stats Page, Upgraded Audio & Final Verification
* Implement **`js/stats/statsView.js`** and **`css/stats.css`**:
  * Overview strip + 3-level drill-down (`Topic → Subtopic → Attempted Questions`) showing outcome (`blind` / `rescued` / `skipped`), strike count, solve time, rating delta or `unrated` badge, and the shared **`Reattempt`** button.
  * Place **Export JSON**, **Import JSON**, and **Reset Progress** (with confirmation modal) cleanly at the **bottom** of the Stats page.
* Polish **`js/audio.js`** with the upgraded Web Audio synth sounds.
* Run through every item in the **Acceptance Criteria** (`spec.md` §12) and **Implementation Verification Checklist** (`curriculum.md`) and fix any edge cases (focus trapping, timer leaks when switching tabs, `Space` leaking into input after dismissing a flashcard).
