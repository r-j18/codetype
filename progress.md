# Progress Log — CodeType Upgrade

## Phase 1: Cleanup, Storage & Core Curriculum Engine — COMPLETED
Date: 2026-12-22

### Changes Made
1. **Removed legacy languages & category filters (C++ only)**
   - Deleted `js/data/c.js` and `js/data/python.js`.
   - Updated [index.js](file:///home/artifex/codetype/js/data/index.js) to export C++ only (`LANGUAGES.cpp`).
   - Verified zero remaining references to `c.js`, `python.js`, `lang-selector`, or `category-selector` in `index.html` and `js/`.

2. **Updated Top Bar & App Shell**
   - Updated [index.html](file:///home/artifex/codetype/index.html) top bar with the 4 minimal primary tabs: **`endless`**, **`blitz`**, **`library`**, **`stats`**.
   - Added context-aware controls: `#blitz-controls` (`60s` / `infinite`, `ghost: on/off`), `#endless-controls` (placeholder band indicator), and global `sound: on/off` toggle (`Ctrl+M`).
   - Added placeholder view containers `#endless-view`, `#library-view`, `#stats-view` so tab switching works cleanly without runtime errors.
   - Added minimal styling for `.ctrl-meta`, `.view-panel`, `.placeholder-panel`, and `.placeholder-copy` in [styles.css](file:///home/artifex/codetype/css/styles.css).
   - Updated [app.js](file:///home/artifex/codetype/js/app.js) to remove legacy `lang`/`category` state, wire tab switching with `activeView` persisted to `storage.js`, and pause the Blitz timer when leaving the `blitz` tab.

3. **Implemented `js/storage.js`**
   - Created [storage.js](file:///home/artifex/codetype/js/storage.js) using `localStorage` key `codetype_state_v2` (schema version `2`).
   - Persists: `activeView`, `endless` state (`currentBand`, `bandOrder`, `currentTopicId`, `currentPhase`, `phaseIndex`, `remediationQueue`, `completedTopicIds`, `seenFlashcards`, `nextCallbackIn`, `blindStreak`, `bestBlindStreak`), `subtopicRatings`, per-subtopic `recentSignatures` sliding queue capped at **10**, `blitz` state (`pb`, `selectedTopics`), and `attemptLog`.
   - Implemented `loadState`, `getState`, `saveState`, `setActiveView`, `getSubtopicStats`, `setSubtopicStats`, `markFlashcardSeen`, `hasSeenFlashcard`, `getRecentSignatures`, `recordSignature`, `updateEndlessState`, `updateBlitzState`, `saveBlitzPB`, `logAttempt`, `exportJSON`, `downloadBackup`, `importJSON` (validates `version === 2` and required keys), and `resetAll`.
   - Enforced `rated` invariant inside `logAttempt`: only `mode === "endless"` can be rated; `blitz`, `quick_practice`, and `reattempt` force `rated: false`, `ratingBefore: null`, `ratingAfter: null`.

4. **Implemented Core Curriculum Engine (`js/curriculum/`)**
   - Created [pools.js](file:///home/artifex/codetype/js/curriculum/pools.js) with shared semantic bundles and flip dictionaries from `curriculum.md`: `VEC_BUNDLES`, `GRID_BUNDLES`, `PAIR_BUNDLES`, `SET_BUNDLES`, `ORDER_FLIPS`, `EXIST_FLIPS`, and `POOLS`.
   - Created [rating.js](file:///home/artifex/codetype/js/curriculum/rating.js) with tier mapping (`0–39` T1, `40–74` T2, `75–100` T3 Mastered), immediate Endless deltas (`+18` fast blind, `+10` slow blind, `-12` 1 chunk rescue, `-25` 2+ rescues/skip), `[0, 100]` clamping, and `droppedFromMastery` flag.
   - Created [generator.js](file:///home/artifex/codetype/js/curriculum/generator.js) with:
     - Matched slot tuple support (inline array pools are treated as matched tuples, never Cartesian products).
     - Strict `chunks.join("") === target` assertion in `materializeCandidate` and `cloneExactQuestion`.
     - Per-subtopic 8–10 question anti-repeat cooldown via `recentSignatures`, preferring a different `blueprintId` or `flipKey` vs the previous signature.
     - Deadlock-free LRU fallback when a subtopic's combinatorial pool is smaller than the cooldown window.
     - `generateQuestion`, `generateBatch` (for Quick Practice), and `cloneExactQuestion` (for Exact Reattempt).

### Verification
- Ran Node.js ES module unit test covering:
  - `codetype_state_v2` schema creation & defaults
  - `recentSignatures` sliding cap at 10
  - `logAttempt` rated/unrated invariants
  - `exportJSON` / `importJSON` validation & round-trip + `resetAll`
  - `rating.js` tier boundaries & `droppedFromMastery` trigger
  - `pools.js` presence check
  - `generator.js` matched slot tuple expansion (no Cartesian product)
  - `generator.js` throwing on chunk integrity mismatch
  - `generator.js` 10 consecutive unique questions on a >=10 pool
  - `generator.js` deadlock-free LRU fallback on a 2-item pool
- Result: **`ALL PHASE 1 TESTS PASSED`**.

### Next Phase
- **Phase 2:** Populate Topics 1–8 (`js/curriculum/topics/01_stl_basics.js` through `08_linked_lists.js` and `index.js`) from `curriculum.md`.

---

## Phase 2: Populate Topics 1–8 (`js/curriculum/topics/`) — COMPLETED
Date: 2026-12-22

### Changes Made
Translated all 8 topics, 42 subtopics, 167 parametric blueprints, and 32 multiline Boss tasks from [curriculum.md](file:///home/artifex/codetype/curriculum.md) into ES modules under `js/curriculum/topics/`:

- **Band 1 (Foundations):**
  - [01_stl_basics.js](file:///home/artifex/codetype/js/curriculum/topics/01_stl_basics.js) — 6 subtopics, 23 blueprints, 4 boss tasks
  - [02_sorting.js](file:///home/artifex/codetype/js/curriculum/topics/02_sorting.js) — 5 subtopics, 20 blueprints, 4 boss tasks
  - [03_arrays.js](file:///home/artifex/codetype/js/curriculum/topics/03_arrays.js) — 5 subtopics, 20 blueprints, 4 boss tasks
  - [04_hashing.js](file:///home/artifex/codetype/js/curriculum/topics/04_hashing.js) — 5 subtopics, 20 blueprints, 4 boss tasks
- **Band 2 (Core Search & Text):**
  - [05_binary_search.js](file:///home/artifex/codetype/js/curriculum/topics/05_binary_search.js) — 6 subtopics, 24 blueprints, 4 boss tasks
  - [06_strings.js](file:///home/artifex/codetype/js/curriculum/topics/06_strings.js) — 5 subtopics, 20 blueprints, 4 boss tasks
- **Band 3 (Pointers & Recursive Thinking):**
  - [07_recursion.js](file:///home/artifex/codetype/js/curriculum/topics/07_recursion.js) — 5 subtopics, 20 blueprints, 4 boss tasks
  - [08_linked_lists.js](file:///home/artifex/codetype/js/curriculum/topics/08_linked_lists.js) — 5 subtopics, 20 blueprints, 4 boss tasks
- **Registry:**
  - [index.js](file:///home/artifex/codetype/js/curriculum/topics/index.js) — exports `TOPICS`, `BANDS`, `BAND_LABELS`, `TOPIC_MAP`, `SUBTOPIC_MAP`, `getTopicById`, `getSubtopicById`, `getTopicsByBand`, and `getAllSubtopics`.

### Key Quality Fixes During Translation
- Enforced **matched slot tuple arrays** on every `(matched)` blueprint (`set-bound`, `ms-extreme`, `math-gcd-lcm`, `sort-subrange`, `lambda-tiebreak`, `next-perm-loop`, `inplace-merge-call`, `minmax-elem`, `minmax-idx`, `second-largest`, `skip-dup-anchor`, `3sum-skip-left`, `merge-from-back`, `mat-spiral-while`, `freq-inc-loop`, `char-arr-freq`, `map-iter-binding`, `omap-extreme-key`, `prefmap-*`, `lcs-best-len`, `bs-mid-safe`, `bs-while-closed`, `bs-floor-ceil`, `stl-lb-ub-idx`, `bs2d-*`, `str-rotation-check`, `str-to-num`, `anagram-diff-arr`, `iso-last-seen`, `pal-expand-while`, `rec-base-push`, `pow-*`, `gen-paren-branch`, `bt-dup-skip`, `pal-part-branch`, `grid-oob-guard`, `grid-dir-arrays`, `nqueen-*`, `sudoku-box-coords`, `ll-fs-*`, `ll-cycle-entry`, `ll-nth-gap`, `ll-rev-*`, `ll-merge-tail`, `ll-y-intersect`, `ll-odd-even-step`, `ll-add-carry-while`).
- Removed prose `std::` mentions (`stl-rotate-left` prompt, `set-bound` flashcard) and kept `using namespace std;` + `nullptr` throughout.
- Fixed `str-push-pop` to match its `push_back` prompt cleanly (removed unused tuple).
- Added natural alias tuples in `bs-peak-single` (`arr`) and `ll-fast-slow` (`p1`/`p2`) so **every single subtopic (42/42)** exceeds 10 unique signatures for the anti-repeat cooldown.

### Verification
- Exhaustive Node.js verification expanded and materialized **all 1,044 unique instances + 32 multiline Boss tasks**:
  - `8 topics, 42 subtopics, 167 blueprints, 32 boss tasks, 1044 unique rendered instances`
  - **100%** `chunks.join("") === target`
  - **0** duplicate signatures within any subtopic
  - **0** unfilled `{{...}}` placeholders
  - **0** `std::` prefixes and **0** `NULL` occurrences
  - **42/42** subtopics have `>= 10` unique signatures
- Result: **`ALL PASS`**.

### Next Phase
- **Phase 3:** Modular Input Validator (`chunker.js`, `inputValidator.js`), Multiline Boss Auto-Flow, and Endless Mode (`endlessEngine.js`, `css/endless.css`).

---

## Phase 3: Modular Input Validator, Multiline Auto-Flow & Endless Mode — COMPLETED
Date: 2026-12-22

### Changes Made
1. **Implemented [chunker.js](file:///home/artifex/codetype/js/endless/chunker.js)**
   - Explicit chunk loader with strict `chunks.join("") === target` assertion.
   - Fallback tokenizer (`fallbackTokenize`) preserving verbatim character equality.
   - Span helpers `buildChunkSpans()` and `getActiveChunk()`.

2. **Implemented [inputValidator.js](file:///home/artifex/codetype/js/endless/inputValidator.js)**
   - Default `STRIKE_STRATEGY = "hardstop"`, with `"chunk_buffer"` stubbed behind the exact same strategy interface.
   - Ignores modifier and navigation keys (`Shift`, `Control`, `Alt`, `Meta`, `CapsLock`, `Tab`, arrows, `Escape`, etc.).
   - Hardstop behavior: Strike 1 rejects without registering (blind); Strike 2 reveals light-grey ghost text **strictly for the remaining untyped characters of the active chunk only**. Crossing into the next chunk resets `chunkStrikes = 0` and hides ghost text.
   - **Multiline Boss Auto-Flow:** When `target[cursor] === "\n"`, pressing **`Space`** or **`Enter`** commits `"\n"` plus all consecutive leading indentation spaces on the next line.

3. **Implemented [endless.css](file:///home/artifex/codetype/css/endless.css)**
   - Monkeytype-inspired dark grey theme (`#323437`, `#2c2e31`, `#d1d0c5`, `#646669`, `#e2b714`, `#ca4754`).
   - 3-line flashcard with smooth 5s draining progress bar and paused state styling.
   - Blind typing box, active-chunk ghost text, red strike flash/shake animation, subtle `BOSS` / `REMEDIATION` / `CALLBACK` pills, and Topic Complete banner.

4. **Implemented [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js)**
   - Banded random topic progression (Band 1 → Band 2 → Band 3) persisted in `storage.js`.
   - Interleaved `Flashcard → Blind Recall` with 5000ms `requestAnimationFrame` drain bar, **`Space`** early dismiss (with `suppressSpaceUntilKeyup` guard so `Space` never leaks into the typing box), and **hold `S`** to freeze the timer until released.
   - Mastered subtopics (`rating >= 75`) skip their flashcard; if Question 1 is rescued or skipped, rating drops immediately and the flashcard is automatically shown before continuing/remediating.
   - Boss Round (3–4 tasks, no flashcards) → mandatory **Remediation Gate** requiring blind clears on freshly generated questions.
   - Unpredictable Cross-Topic Callbacks (`nextCallbackIn = randomInt(7, 15)`), targeting lowest-rated subtopics from completed topics.
   - Topic Complete `1.2s` banner with auto-advance, plus clean `activate()`/`deactivate()` lifecycle to prevent timer/listener leaks on tab switches.

5. **Wired into [index.html](file:///home/artifex/codetype/index.html), [app.js](file:///home/artifex/codetype/js/app.js), and [audio.js](file:///home/artifex/codetype/js/audio.js)**
   - Linked `css/endless.css` in `index.html`.
   - Added temporary `sound.dismiss()` blip in `js/audio.js` (full tactile polish in Phase 5).
   - Wired `EndlessEngine` into `js/app.js` with clean lifecycle switching and live band indicator in `#endless-controls`.

### Verification
- Ran Node.js ES module unit tests covering:
  - `STRIKE_STRATEGY === "hardstop"` default
  - `chunker.js` join assertion, fallback tokenizer, and span lookup
  - Ignored modifier/navigation keys producing 0 strikes
  - Strike 1 blind hardstop rejection
  - Strike 2 active-chunk-only ghost reveal (future chunks remain hidden)
  - Chunk-boundary reset of `chunkStrikes` and ghost hiding
  - Multiline Boss Auto-Flow (`Space` and `Enter` committing `"\n"` + leading spaces)
  - `chunk_buffer` stub strategy conformance
  - `node --check` syntax verification on `endlessEngine.js` and `app.js`
- Result: **`ALL PHASE 3 TESTS PASSED`** and **`SYNTAX CHECK OK`**.

### Next Phase
- **Phase 4:** Blitz Mode upgrades (`js/blitz/blitzEngine.js`), shared `practiceRunner.js`, and Library view (`js/library/libraryView.js`, `css/library.css`).

---

## Phase 4: Blitz Mode Upgrades, Library & Shared Practice Runner — COMPLETED
Date: 2026-12-22

### Changes Made
1. **Upgraded Blitz Mode ([matcher.js](file:///home/artifex/codetype/js/blitz/matcher.js), [blitzEngine.js](file:///home/artifex/codetype/js/blitz/blitzEngine.js))**
   - Wired Blitz Mode to the unified C++ curriculum generator (`js/curriculum/topics/index.js` + `generator.js`).
   - Added **Topic Scope selector** (`All Topics (1–8)`, `Weakest Topics`, or specific Topic 1–8) persisted to `storage.js`.
   - Added **progressive round difficulty** (`Round 1`: 70% T1 / 30% T2, `Round 2`: 20% T1 / 60% T2 / 20% T3, `Round 3+`: 40% T2 / 60% T3) with live round/focus badge and `reset round` control.
   - Preserved 60s countdown, infinite mode, live WPM, tasks/min, accuracy, `Ctrl+G` ghost toggle, `Ctrl+H` hint, `Alt+S` skip, PB tracking via `saveBlitzPB`, and post-blitz Revision Sheet + Practice Missed Only.
   - **Rating isolation:** logs all Blitz attempts with `mode: "blitz"`, `rated: false`, `ratingBefore: null`, `ratingAfter: null`.
   - Exposed `drillTopic(topicId)` for Phase 5 Stats integration.

2. **Implemented Shared Practice Runner ([practiceRunner.js](file:///home/artifex/codetype/js/practice/practiceRunner.js))**
   - Uses `inputValidator.js` (same hardstop + active-chunk ghost rescue + multiline auto-flow as Endless Mode).
   - Supports both **Quick Practice** (`startQuickPractice`: 3 fresh non-repeating questions via `generateBatch`) and **Exact Reattempt** (`startReattempt`: identical `prompt`, `target`, `chunks`, `signature` via `cloneExactQuestion` with zero mutation).
   - Logs all runs with `rated: false` and `mode: "quick_practice"` or `"reattempt"`.
   - Shows clean mini-summary with `Run 3 More` (for Quick Practice) and return button.

3. **Implemented Library View ([libraryView.js](file:///home/artifex/codetype/js/library/libraryView.js), [library.css](file:///home/artifex/codetype/css/library.css))**
   - Navigation hierarchy: `Topic → Subtopic →` toggle between **Flashcards** and **Attempted Questions**.
   - **2-click spoiler gate** for unseen flashcards (blurred/locked with inline warning `"Not reached in Endless Mode yet — click again to reveal flashcard."` on click 1; reveals on click 2 without marking Endless complete).
   - **`Practice (3 Qs)`** button beneath each subtopic's flashcard.
   - **`Reattempt`** button under every attempted question.

4. **Wired into Shell ([index.html](file:///home/artifex/codetype/index.html), [styles.css](file:///home/artifex/codetype/css/styles.css), [app.js](file:///home/artifex/codetype/js/app.js))**
   - Linked `css/library.css`, added `#blitz-scope-select`, `#blitz-round-badge`, `#btn-reset-round`, and `#practice-view`.
   - Refactored `js/app.js` into a clean top-level view router orchestrating `EndlessEngine`, `BlitzEngine`, `PracticeRunner`, and `LibraryView` with clean `deactivateAll()` lifecycle hygiene.

### Verification
- Passed Node.js ES module unit tests for `matcher.js` (whitespace & `std::` normalization, `>>` template spacing) and `pickTierForRound` / `getRoundFocusLabel` across Rounds 1, 2, 3+.
- Passed `node --check` syntax validation on `blitzEngine.js`, `practiceRunner.js`, `libraryView.js`, and `app.js`.
- Result: **`ALL PHASE 4 TESTS PASSED`** and **`SYNTAX CHECK OK`**.

### Next Phase
- **Phase 5:** Stats page (`js/stats/statsView.js`, `css/stats.css`), upgraded Web Audio synth (`js/audio.js`), and final verification against `spec.md` §12 and `curriculum.md`.

---

### UI Fix: Fixed Top-Right Tabs Position
- Pinned **`endless | blitz | library | stats` + `sound`** inside `.topbar` `.control-bar` with `flex-wrap: nowrap`, `flex-shrink: 0`, and a fixed `min-width` on `.sound-btn` so the top-right tabs **never shift** across views or when toggling sound.
- Moved mode-specific controls (`#blitz-controls`, `#endless-controls`) into a dedicated `.sub-bar` row below `.topbar` with a reserved `min-height: 36px`.
- Added `min-width: 78px` on `.brand-badge` for steady left-side alignment.
- Updated [index.html](file:///home/artifex/codetype/index.html), [styles.css](file:///home/artifex/codetype/css/styles.css), and [app.js](file:///home/artifex/codetype/js/app.js).

---

## Phase 5: Stats Page, Upgraded Audio & Final Verification — COMPLETED
Date: 2026-12-22

### Changes Made
1. **Implemented Stats & Analytics Page ([statsView.js](file:///home/artifex/codetype/js/stats/statsView.js), [stats.css](file:///home/artifex/codetype/css/stats.css))**
   - **Overview Strip:** Total Attempts, Overall Blind Accuracy %, Topics Cleared (`X / 8`), Best Blind Streak, Best Blitz WPM, Best Tasks/Min.
   - **3-Level Drill-Down (`Topic → Subtopic → Attempted Questions`):**
     - Topics grid with average rating bars, completion badges, and **`Drill in Blitz`** button.
     - Subtopics breakdown with live rating bars (`0–100`), tier badge (`T1` / `T2` / `T3 Mastered`), and `blind` / `rescued` / `skipped` counts.
     - Attempted questions log showing prompt, canonical target, outcome badge, strike count, solve time, rating delta or `unrated` mode badge, and the shared **`Reattempt`** button.
   - **Bottom Data Management Controls:**
     - **Export JSON** (`codetype-backup-YYYY-MM-DD.json`)
     - **Import JSON** (file picker with `version === 2` & required-key validation)
     - **Reset Progress** (confirmation modal before calling `resetAll()`)

2. **Upgraded Web Audio API Synth ([audio.js](file:///home/artifex/codetype/js/audio.js))**
   - 100% Web Audio API (zero external audio files).
   - Subtle mechanical key-tick with pitch/velocity micro-variation + lowpass filter.
   - Soft, low muted thud for Hardstop strikes (non-harsh).
   - Clean 2-note ascending chime (`D5 → A5`) on task pass.
   - Gentle soft blip (`340Hz → 510Hz`) when a flashcard dismisses.
   - Warm 3-note chord (`G4 → B4 → D5`) on Topic Complete / Blitz Finish.
   - Respects the top-bar `sound: on/off` toggle and `Ctrl+M` shortcut everywhere.

3. **Wired into Shell ([index.html](file:///home/artifex/codetype/index.html), [app.js](file:///home/artifex/codetype/js/app.js))**
   - Linked `css/stats.css` and wired `StatsView` callbacks (`onDrillInBlitz`, `onReattempt`, `onDataChanged`).

### Final Verification Results
- **`node --check`** passed on **every single `.js` file** in `js/`.
- **Legacy cleanup:** `js/data/c.js` and `js/data/python.js` deleted; C++ only (`using namespace std;`, `nullptr`).
- **Curriculum check:** `8 topics, 42 subtopics, 167 blueprints, 32 multiline boss tasks, 1044 unique rendered instances` — 100% `chunks.join("") === target`, 0 `std::`, 0 `NULL`, 0 unfilled `{{...}}`, and 42/42 subtopics have `>= 10` unique signatures.
- **Flashcard timer:** Confirmed `FLASHCARD_DURATION_MS = 5000` (5s) in code and docs.
- **Hardstop validator & auto-flow:** Strike 1 blind reject, Strike 2 active-chunk-only ghost, chunk-boundary reset, multiline `Space`/`Enter` auto-indent, `chunk_buffer` stub confirmed.
- **Persistence & rating isolation:** `codetype_state_v2`, 10-entry signature cap, `rated: false` outside Endless Mode, Export/Import round-trip, Reset, and immediate Endless rating deltas confirmed.
- **Audio:** `tick`, `error`, `pass`, `dismiss`, `finish` verified.
- Result: **`ALL JS FILES SYNTAX OK`** and **`FINAL VERIFICATION PASSED`**.

### Project Status
All 5 phases of CodeType (C++ Unified Curriculum, Endless Mode, Blitz Mode, Library, Stats & Persistence) are complete and ready to serve statically (zero build step).

---

### Bugfix: Endless Flashcard Stuck After Timer / Space
- Hardened `sound._ensureCtx()` in [audio.js](file:///home/artifex/codetype/js/audio.js) so `AudioContext.resume()` returning `undefined` or throwing never blocks gameplay.
- In [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js):
  - Wrapped `sound.dismiss()` in `try/catch` inside `_dismissFlashcard()` so the transition callback (`cb()`) **always** runs.
  - Switched flashcard elapsed tracking to wall-clock `Date.now()` deltas with a `100ms` safety `setInterval` fallback alongside `requestAnimationFrame` so the 5s bar always finishes even when `rAF` is throttled.
  - Guarded `Space` dismiss against `e.repeat` and blurred focused tab buttons on `_showFlashcard()`.
  - Added a clickable **`skip now →`** button in the flashcard hint row.
- Verified both `Space` dismiss and 5s timer transition under a simulated failing `AudioContext` (`ENDLESS FLASHCARD TRANSITION TESTS PASSED`).

---

### Feature Polish: Endless Mode `Esc` Pause Menu
- Added `pause()` / `resume()` and a clean pause overlay in [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js) and [endless.css](file:///home/artifex/codetype/css/endless.css).
- Pressing **`Esc`** in Endless Mode freezes the 5s flashcard timer (or pauses task solve time cleanly) and shows options: **`Resume (Esc)`**, **`Blitz`**, **`Library`**, and **`Stats`**.
- Clicking outside the card or pressing `Esc` again resumes right where you left off. All other keys are ignored while paused.
- Wired `onNavigate` in [app.js](file:///home/artifex/codetype/js/app.js).
- Verified pause/resume, flashcard freeze, and key blocking (`ENDLESS PAUSE MENU TESTS PASSED`).

---

### Feature Polish: Endless Entry Flashcard Ready Gate
- On first entry into Endless Mode, the first flashcard starts **hidden/blurred** with the 5s timer stopped and a clean overlay: **`Press Space to start`**.
- Pressing **`Space`** (or clicking the overlay) reveals the flashcard and starts the 5s drain timer. Subsequent flashcards auto-start normally.
- Updated [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js) and [endless.css](file:///home/artifex/codetype/css/endless.css).
- Verified in Node (`ENTRY FLASHCARD SPACE GATE TESTS PASSED`).

---

### UI Motion System: Monkeytype-Speed Transitions & Popups
- Created [animations.css](file:///home/artifex/codetype/css/animations.css) (linked in [index.html](file:///home/artifex/codetype/index.html)) using GPU-only `transform`/`opacity` properties, crisp `cubic-bezier(0.22, 1, 0.36, 1)` easing, `140ms–210ms` timings, and full `@media (prefers-reduced-motion: reduce)` support.
- Created [transitions.js](file:///home/artifex/codetype/js/ui/transitions.js) exporting `VIEW_ORDER`, `prefersReducedMotion`, `updateSlidingPill`, `animateDirectionalEnter`, `animateModalClose`, and `showToast`.
- **Top Bar Sliding Pill & Directional View Slide:** [app.js](file:///home/artifex/codetype/js/app.js) glides `#nav-pill` via `transform: translateX(...)` + `width` across `endless | blitz | library | stats`, updates cleanly on `resize`, and slides views directionally (`±18px`, `200ms`) without delaying input focus.
- **Endless Mode:** [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js) animates flashcards in (`scale(0.98) translateY(8px)`) and out upward (`translateY(-6px)`, `140ms`), animates the `Esc` pause modal enter/exit, and fires `showToast("Topic Cleared: ...", "success")`.
- **Practice Runner:** [practiceRunner.js](file:///home/artifex/codetype/js/practice/practiceRunner.js) animates Quick Practice / Reattempt overlay open (`200ms`) and close (`140ms`).
- **Library & Stats:** [libraryView.js](file:///home/artifex/codetype/js/library/libraryView.js) and [statsView.js](file:///home/artifex/codetype/js/stats/statsView.js) add directional drill-down slides (`±14px`, `170ms`), `Flashcards ↔ Attempted` sub-tab slides, spoiler warning pill pop-in + smooth `200ms` unblur reveal, animated Reset modal exit (`140ms`, backdrop click safe), and `showToast` notifications (`JSON Exported`, `Backup Imported`, `Import Failed`, `Progress Reset`).
- Verified all touched JS files pass `node --check` and `transitions.js` unit checks (`TRANSITIONS MODULE TESTS PASSED`).

---

### UI Polish: Custom Theme-Matched Topic Dropdown (Blitz)
- Replaced the native `<select>` (`#blitz-scope-select`) with a custom dark-grey dropdown (`.ct-dropdown`) matching the Monkeytype theme in [index.html](file:///home/artifex/codetype/index.html), [styles.css](file:///home/artifex/codetype/css/styles.css), and [animations.css](file:///home/artifex/codetype/css/animations.css).
- Features elevated `#25272a` panel, subtle borders, animated rotating chevron, amber active pill (`var(--accent-dim)`), right-aligned subtle metadata tags (`1–8`, `adaptive`, `B1`/`B2`/`B3`), separator line between scopes and topics, smooth open/close pop animation, close on outside click, and `Esc` closes the menu before restarting Blitz.
- Wired in [blitzEngine.js](file:///home/artifex/codetype/js/blitz/blitzEngine.js) and [app.js](file:///home/artifex/codetype/js/app.js).

---

### UI Polish: Blitz 60s ↔ Infinite Transition & Library Reset on Reopen
- In [blitzEngine.js](file:///home/artifex/codetype/js/blitz/blitzEngine.js), switching between `60s` and `infinite` now triggers a smooth directional GPU slide (`±14px`, `170ms`) on both the HUD timer and task stage (ignored when clicking the already-active mode).
- In [libraryView.js](file:///home/artifex/codetype/js/library/libraryView.js) and [app.js](file:///home/artifex/codetype/js/app.js), reopening the `library` tab now calls `libraryView.resetToRoot()` so it opens the main Topics menu every time (while returning from Quick Practice / Reattempt inside Library preserves your current subtopic via `{ preserveLibraryState: true }`).

---

### UX Polish: Blitz `Esc` Pause Menu & `Enter` Skip
- In [blitzEngine.js](file:///home/artifex/codetype/js/blitz/blitzEngine.js) and [app.js](file:///home/artifex/codetype/js/app.js):
  - **`Esc`** now pauses Blitz / Infinite (freezing both the session countdown/elapsed timer and current task timer) and opens the same smooth pause modal as Endless with **`Resume (Esc)`**, **`Restart Run`**, **`Endless`**, **`Library`**, and **`Stats`**.
  - **`Enter`** skips/changes to the next question immediately (both from the typing box and globally in Blitz).
- Updated footer shortcut labels in [index.html](file:///home/artifex/codetype/index.html).

---

### UI Motion Polish: Mode Sliding Pill & Silky Pause Modal
- Added the **exact same gliding amber pill** (`#mode-pill`) inside Blitz's `#mode-selector` (`60s` | `infinite`) and upgraded the mode switch to slide the entire `#arena-view` (`±18px`, `200ms`) so it matches `endless ↔ blitz` identically.
- Switched `.endless-pause-backdrop` / `.endless-pause-card` (shared by both Endless & Blitz `Esc` pause menus) to double-`rAF` `.is-open` CSS transitions (`opacity` + `scale(0.94) translateY(12px) → scale(1) translateY(0)`) so freshly appended `backdrop-filter` overlays never drop their opening frame.
- Updated [index.html](file:///home/artifex/codetype/index.html), [animations.css](file:///home/artifex/codetype/css/animations.css), [blitzEngine.js](file:///home/artifex/codetype/js/blitz/blitzEngine.js), [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js), and [app.js](file:///home/artifex/codetype/js/app.js).

---

### Default Blind Mode in Blitz
- Set `this.ghostMode = false` by default in [blitzEngine.js](file:///home/artifex/codetype/js/blitz/blitzEngine.js) and updated `#toggle-ghost` in [index.html](file:///home/artifex/codetype/index.html) to `ghost: off` (still toggleable anytime via `Ctrl+G` or clicking the button).
- Blurred Blitz typebox on entry via `#focus-overlay` (`backdrop-filter: blur(6px)`) until the user clicks or presses a key to start.
- Kept Blitz typebox blurred when switching between `60s` and `infinite` until the user clicks or presses a key.

---

### UX Update: Endless Flashcard Controls
- Swapped flashcard controls in [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js):
  - **Hold `Space`**: freezes/pauses the 5s flashcard timer until released.
  - **Any other non-modifier key**: skips the flashcard straight to blind recall.
  - Updated the flashcard footer hint text accordingly.
- Added **`Show Flashcard`** button directly below `Resume (Esc)` in the Endless Mode `Esc` pause menu ([endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js)) to replay the current subtopic's 5s flashcard and return to the active task.

---

### UX Update: 1-Click `Space` Flashcard Toggle + Live Endless Solve Timer & Stats
- **1-Click `Space` Toggle:** In [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js), pressing `Space` once pauses the 5s flashcard timer and pressing `Space` again resumes it (any other non-modifier key skips straight to recall).
- **Live Endless Solve Timer:** Added `#endless-task-timer` (`0.0s`) in the Endless Mode meta strip, pausing cleanly during the `Esc` pause menu.
- **Stats:** Added **Avg Solve Time** and **Total Mistakes** tiles to the Overview strip and per-subtopic **mistakes** + **avg solve time** to the subtopic breakdown in [statsView.js](file:///home/artifex/codetype/js/stats/statsView.js).

---

### Curriculum & Boss Scaling Update (`changes.md` applied)
- **Updated [spec.md](file:///home/artifex/codetype/spec.md)** to match `changes.md`: v1 5-Topic / 23-Subtopic / 2-Band scope, T1/T2/T3 C++ style calibration (no lambdas/structured bindings in T1/T2), 2/3 Blind Rule for Light vs. Hard Bosses, and `recentBlindWindow` persistence.
- **Updated [storage.js](file:///home/artifex/codetype/js/storage.js)** to persist and normalize `endless.recentBlindWindow` (FIFO max length 3).
- **Updated v1 Topics ([index.js](file:///home/artifex/codetype/js/curriculum/topics/index.js)):**
  - Band 1: [01_stl_basics.js](file:///home/artifex/codetype/js/curriculum/topics/01_stl_basics.js), [02_sorting.js](file:///home/artifex/codetype/js/curriculum/topics/02_sorting.js), [03_arrays.js](file:///home/artifex/codetype/js/curriculum/topics/03_arrays.js)
  - Band 2: [04_two_pointers.js](file:///home/artifex/codetype/js/curriculum/topics/04_two_pointers.js), [05_strings.js](file:///home/artifex/codetype/js/curriculum/topics/05_strings.js)
  - Total: **5 topics, 23 subtopics, 93 blueprints, 10 Light Bosses (2–3 lines), 10 Hard Bosses (5–7 lines), 475 unique instances**.
- **Updated [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js)** for 2 Bands, `recentBlindWindow` tracking on rated questions, 2/3 Blind Rule Boss selection, and `BOSS · LIGHT` / `BOSS · HARD` badge.
- **Updated [blitzEngine.js](file:///home/artifex/codetype/js/blitz/blitzEngine.js), [libraryView.js](file:///home/artifex/codetype/js/library/libraryView.js), and [statsView.js](file:///home/artifex/codetype/js/stats/statsView.js)** to dynamically reflect `TOPICS.length` (5 topics).
- Verified with `V1 VERIFIED: 5 topics, 23 subtopics, 93 blueprints, 10 light bosses, 10 hard bosses, 475 instances`.
- Synced [pools.js](file:///home/artifex/codetype/js/curriculum/pools.js) with the updated [curriculum.md](file:///home/artifex/codetype/curriculum.md) (`VEC_INIT_BUNDLES`, `GRID_BUNDLES`, `PAIR_BUNDLES`, `ORDER_FLIPS`, `EXIST_FLIPS`) and verified all 5 topics / 23 subtopics (`POOLS & CURRICULUM VERIFIED`).

---

### Personal Rating & Valorant Rank System (`js/core/rankEngine.js`)
- **Added §13 to [spec.md](file:///home/artifex/codetype/spec.md)** documenting the 9 flat tiers (`Iron → Radiant`, `RR_PER_RANK = 200`), Endless + Blitz RR scoring tables, skip grace (`1–3` free), stacking Hot Streak & WPM Speed bonuses, and UI integration.
- **Created [rankEngine.js](file:///home/artifex/codetype/js/core/rankEngine.js)** with `getRankInfo()`, `applyTaskRR()`, and `applyBlitzRoundBonus()`.
- **Updated [storage.js](file:///home/artifex/codetype/js/storage.js)** with `playerRank` (`totalRR`, `peakRR`, `blindStreak`, `bestBlindStreak`, `consecutiveSkips`, `recentDeltas` capped at 50) + `getPlayerRank()` / `setPlayerRank()`.
- **Updated [audio.js](file:///home/artifex/codetype/js/audio.js)** with `rankUp()` (ascending chime) and `derank()` (soft low tone).
- **Wired into [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js) and [blitzEngine.js](file:///home/artifex/codetype/js/blitz/blitzEngine.js)** (`Quick Practice` and `Reattempt` remain unrated).
- **UI:**
  - Matte **Top Bar Rank Pill** (`20x20` PNG with fallback muted dot + floating `+RR` / `-RR` pop, clicking jumps to `Stats`) in [index.html](file:///home/artifex/codetype/index.html), [styles.css](file:///home/artifex/codetype/css/styles.css), and [app.js](file:///home/artifex/codetype/js/app.js).
  - **Stats Rank Hero Card** (`48x48` PNG over radial ambient wash, `RR / 200` bar, Peak Rank, current & best Blind Streak, last 10 RR deltas) in [statsView.js](file:///home/artifex/codetype/js/stats/statsView.js) and [stats.css](file:///home/artifex/codetype/css/stats.css).
  - **Rank-Up Modal** (`64x64` PNG crossfade + `Space`/`Enter`/click dismiss) and **Derank Toast** in [app.js](file:///home/artifex/codetype/js/app.js).
- Verified with `ALL RANK ENGINE TESTS PASSED`.

---

### Validator Upgrade: Forgiving Chunk Engine (`js/core/inputValidator.js`)
- Replaced strict per-keystroke hardstop with the **Forgiving Chunk Engine** in [inputValidator.js](file:///home/artifex/codetype/js/core/inputValidator.js) (re-exported from [endless/inputValidator.js](file:///home/artifex/codetype/js/endless/inputValidator.js)):
  - Free typing & `Backspace` within active `chunkBuffer` (mismatched characters rendered in muted red `.endless-wrong-char`).
  - Damerau-Levenshtein `editDist(a, b)` keeps 1-edit typos (`y` vs `x`, `push_bak(` vs `push_back(`, `psuh` vs `push`) red with **zero penalty**.
  - Triggers **Chunk Rescue** on `editDist >= 2` wrong delimiter commit, `editDist >= 3` mid-word drift, or manual `Tab`.
  - On trigger: plays 150ms red shake, auto-clears `chunkBuffer`, reveals active chunk ghost text, counts at most 1 rescue per chunk, and logs the mistake for Stats.
- Updated [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js), [practiceRunner.js](file:///home/artifex/codetype/js/practice/practiceRunner.js), and [endless.css](file:///home/artifex/codetype/css/endless.css).
- Verified with `FORGIVING CHUNK ENGINE TESTS PASSED`.

---

### Sync: `curriculum_2.md` & `spec.md` §13 Ranking Updates
- Updated `EXIST_FLIPS` in [pools.js](file:///home/artifex/codetype/js/curriculum/pools.js) (`"is in"` / `"is NOT in"`) to match [curriculum_2.md](file:///home/artifex/codetype/curriculum_2.md).
- Updated `ENDLESS_BASE_TABLE` in [rankEngine.js](file:///home/artifex/codetype/js/core/rankEngine.js) to match [spec.md](file:///home/artifex/codetype/spec.md) §13 (`rescue2`: `-4/-3/-2/-1/+1`, `rescue3`: `-8/-7/-6/-5/0`, `rescue4` (4+): `-8/-7/-6/-5/-6`).
- Verified with `RANKING & CURRICULUM_2 SYNC VERIFIED`.

---

### Time Tracking & Beat-Your-Avg Bonus (SPEC.md §5.5)
- **Created [taskTimer.js](file:///home/artifex/codetype/js/core/taskTimer.js):** starts when the prompt card is visible/unblurred/unpaused, auto-pauses on `visibilitychange` (hidden), `window` `blur`, and `Esc` pause menu, and stops on task completion.
- **Updated [storage.js](file:///home/artifex/codetype/js/storage.js):** added `playerRank.timeStats` (`byBucket` + `byTopic[topicId]` for `t1`, `t2`, `t3`, `lightBoss`, `hardBoss` with `{ totalMs, count, bestMs }`), persisted in `codetype_state_v2`, JSON Export/Import, and Reset Progress.
- **Updated [rankEngine.js](file:///home/artifex/codetype/js/core/rankEngine.js):** added `getTimeBucket()` and `getBeatYourAvgBonus()` (`>=10%: +1`, `>=20%: +2`, `>=35%: +4`; `1.5x` rounded `+2/+3/+6` on Bosses; `0` when `count === 0` or `rescuedChunks >= 2`), stacked onto Personal RR only, logged `time` in `recentDeltas[].breakdown`, and updated `timeStats` only on rated Endless/Blitz completions.
- **Wired into [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js) and [blitzEngine.js](file:///home/artifex/codetype/js/blitz/blitzEngine.js)**.
- **Updated [statsView.js](file:///home/artifex/codetype/js/stats/statsView.js) and [stats.css](file:///home/artifex/codetype/css/stats.css):** renders Overall & Per-Topic Avg/Best Times by Bucket (`T1`, `T2`, `T3`, `Light Boss`, `Hard Boss`).
- Verified with `TIME TRACKING & BEAT-YOUR-AVG TESTS PASSED`.

---

### Solve Timer & Beat-Best-Time Bonus Update
- **Stopwatch Indicator:** Replaced numeric `0.0s` text in [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js) and [endless.css](file:///home/artifex/codetype/css/endless.css) with a small stopwatch SVG whose hand rotates continuously while running.
- **Timer Span:** Starts as soon as the flashcard is visible/unblurred (or when the task starts if mastered), pauses on blur/`visibilitychange`/`Esc` pause, and stops on task completion.
- **Beat-Best-Time Bonus:** Updated [rankEngine.js](file:///home/artifex/codetype/js/core/rankEngine.js) (`getBeatBestTimeBonus`) to award `+2` (`T1`), `+3` (`T2`), `+4` (`T3`), `+4` (`Light Boss`), `+5` (`Hard Boss`) when beating the previous `bestMs` for `(topicId, bucket)` (with `< 2` rescues), stacking with WPM & streak bonuses while keeping both `avg` and `bestMs` in `timeStats`.
- Verified with `BEAT-BEST-TIME BONUS TESTS PASSED`.
- **Auto-Indent Cursor Advance:** Updated [inputValidator.js](file:///home/artifex/codetype/js/core/inputValidator.js) (`autoAdvanceNewlineAndIndent()`) so multiline tasks automatically consume `\n` and leading indentation spaces, moving the cursor straight to the first code character on the next line.

---

### Bugfix: Multiline `Space` Newline + Indentation Alignment
- Fixed 2 bugs in [inputValidator.js](file:///home/artifex/codetype/js/core/inputValidator.js) that caused double-indentation and misaligned red highlights on indented lines:
  1. `commitActiveChunk` previously appended full `span.text` instead of `expectedRemainder`.
  2. `getState()` previously returned full `activeSpan.text` instead of slicing from `state.cursor`.
- Restored **`Space` (or `Enter`) at `\n`** to trigger the newline + leading indentation spaces cleanly, moving the cursor straight to the first non-space code character on the next line.
- Updated [endless_and_validator.md](file:///home/artifex/codetype/docs/endless_and_validator.md) and verified with `MULTILINE SPACE NEWLINE & INDENT TESTS PASSED`.

---

### Feature: In-Task Help Flashcard (`0 RR`)
- Added **`flashcard (0 RR)`** button in the Endless Mode task actions bar (and wired **`Show Flashcard`** in the `Esc` pause menu to the same `_openHelpFlashcard()` helper) in [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js).
- Opening it preserves your current question/validator state, shows a **`0 RR`** pill, and skips `applyTaskRR()` when that task ends — so **RR change is strictly `0`** whether solved blind, rescued, or skipped.
- Resets automatically on the next new question. Also updated the pause menu counter from `/8` to `/${TOPICS.length}`.
- Synced [endless_and_validator.md](file:///home/artifex/codetype/docs/endless_and_validator.md) and verified with `HELP FLASHCARD 0 RR TESTS PASSED`.
- **Spaces Never Trigger Rescue:** Updated [inputValidator.js](file:///home/artifex/codetype/js/core/inputValidator.js) so `" "` is excluded from `DELIMITERS` and rescue `editDist` ignores spaces (e.g., `"ab "` stays red with zero rescue). Synced [endless_and_validator.md](file:///home/artifex/codetype/docs/endless_and_validator.md).
- **Auto-Wrapping Code Boxes (No Horizontal Scrollbar):** Updated [endless.css](file:///home/artifex/codetype/css/endless.css) (`white-space: pre-wrap; overflow-wrap: anywhere; overflow-x: hidden;`) and [styles.css](file:///home/artifex/codetype/css/styles.css) (`overflow-x: hidden;`) so typing boxes grow vertically instead of scrolling horizontally.
- **`Restart Topic` in Endless Pause Menu:** Added `restartTopic()` and a **`Restart Topic`** button inside the Endless `Esc` pause menu ([endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js)) to reset the current topic to `LEARN` phase index `0` and clear its `remediationQueue` without touching completed topics or overall progress. Synced [endless_and_validator.md](file:///home/artifex/codetype/docs/endless_and_validator.md).
- **On-Demand Rank Ladder Modal:** Removed the always-visible 9-rank strip from Stats ([statsView.js](file:///home/artifex/codetype/js/stats/statsView.js), [stats.css](file:///home/artifex/codetype/css/stats.css)). Clicking the rank logo or the new **`Rank`** button in the Rank Hero Card opens the animated Rank Ladder modal. Synced [blitz_library_stats.md](file:///home/artifex/codetype/docs/blitz_library_stats.md).
- **Rank Card Moved to On-Demand Modal:** Removed the long Rank Hero Card from the main Stats page ([statsView.js](file:///home/artifex/codetype/js/stats/statsView.js)); clicking the **Top-Bar Rank Pill** ([app.js](file:///home/artifex/codetype/js/app.js)) opens the animated Rank Modal containing the full Rank Hero Card (progress bar, peak, streaks, last 10 deltas) with an **`All Ranks`** toggle button for the 9-tier ladder.

---

### UI, Navigation & Focus-Pause Polish
- **Home Page & Hash Routing:** Added `#home-view` (4 mode cards in 1 horizontal row with icons, `</>` + `codetype` hero) in [index.html](file:///home/artifex/codetype/index.html), [styles.css](file:///home/artifex/codetype/css/styles.css), and [app.js](file:///home/artifex/codetype/js/app.js). Top-left `</> codetype` logo returns to Home; `location.hash` (`#home`, `#endless`, `#blitz`, `#library`, `#stats`) preserves the active tab on page reload.
- **1-Frame Layout & 3-Column Stats:** Locked `.app-shell` to `height: 100vh; overflow: hidden;` (`max-width: 1320px`). Redesigned Stats root into a 3-column single-frame dashboard (`Band 1` | `Overview + 5 Tier Times` | `Band 2`) in [statsView.js](file:///home/artifex/codetype/js/stats/statsView.js) and [stats.css](file:///home/artifex/codetype/css/stats.css), with `resetToRoot()` on tab switch.
- **Text-Only Minimalism:** Removed pill/bubble backgrounds on top-bar nav tabs, `sound`, `brand-badge`, `rank-pill`, `.endless-pill`, `PAUSED`, `.task-tag`, and active dropdown items; matched `Resume (Esc)` to `btn-secondary` with yellow hover.
- **Endless Topic Picker:** Made the yellow topic label clickable (`#endless-topic-btn`) in [endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js) to switch to any topic (including already-cleared ones via `manualTopicId`).
- **Blitz & Endless Focus-Pause + Unrated Guards:**
  - Blitz Mode ([blitzEngine.js](file:///home/artifex/codetype/js/blitz/blitzEngine.js)): moved controls inline beside `.hud`, added clickable `REVISION MODE · exit ×`, made Revision Mode and `ghost: on` unrated (`0 RR`), and paused timer on typebox `blur`.
  - Endless Mode ([endlessEngine.js](file:///home/artifex/codetype/js/endless/endlessEngine.js)): added `#endless-focus-overlay` (`backdrop-filter: blur(6px)`) and paused both `taskTimer` and the rotating stopwatch hand on `blur`.

---

### Mobile Smart Symbol Auto-Fill (`js/core/inputValidator.js` & `js/core/mobileInput.js`)
- **Space-Triggered Symbol Auto-Fill ([inputValidator.js](file:///home/artifex/codetype/js/core/inputValidator.js)):**
  - Strictly `Space`-triggered when `chunkBuffer` has zero errors (`bufferMatchesPrefix === true`).
  - Resolution order: literal `' '` → `\n` + leading indentation spaces → contiguous symbol run (`->`, `;`, `(`, `)`, `{`, `}`, `<`, `>`, `[`, `]`, `_`, `.`, `,`) when `symbolAutoFill` is `true`, chaining `\n + indent` or single trailing `' '` after `,`/`;`.
- **Docked C++ Symbol Strip ([mobileInput.js](file:///home/artifex/codetype/js/core/mobileInput.js)):**
  - Created `MobileSymbolBar` (`#mobile-symbol-bar`) with `[auto: on/off]` toggle (persisted in `localStorage`), manual symbol buttons, and `Hint` / `Skip` / `Pause` using `pointerdown` + `preventDefault()` and `visualViewport` positioning.
- Verified with `MOBILE SMART SYMBOL AUTO-FILL TESTS PASSED`.
