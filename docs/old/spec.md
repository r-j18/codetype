# SPEC.md — CodeType (C++ Unified Curriculum, Generator & Endless Mode)

## 1. Executive Summary & Core Constraints

* **Tech Stack:** Vanilla HTML, CSS, and native ES Modules (`type="module"`). Zero build step, static-hosting ready (Vercel / GitHub Pages).
* **Language & Code Style:** **C++ only.** Remove C, Python, and legacy category pills (`all`, `stl / ds`, `algo`, `ptrs & bits`).
  * Always assume `using namespace std;` (omit `std::` prefixes).
  * Always use `nullptr` instead of `NULL`.
* **Curriculum Scope:** **Striver's A2Z DSA Sheet — Steps 1 to 8** (hard ceiling; interview and competitive-coding depth, not excessively academic). Actual curriculum content will live in a separate `CURRICULUM.md` / topic data modules.
* **Unified Curriculum + Parametric Generator:** A single topic-based C++ blueprint curriculum powers **Endless Mode**, **Blitz Mode**, **Library Quick Practice**, and **Reattempt**, dynamically minting fresh, chunk-aligned questions on the fly.
* **Persistence:** All progress, topic/subtopic ratings, seen flashcards, per-subtopic cooldowns, and a full per-attempt log are stored on-device in `localStorage` until explicitly reset, with **JSON Export / Import** at the bottom of the Stats page (Firebase/auth planned for a later deployment phase).

---

## 2. Project & Module Architecture

```text
codetype/
├── index.html                      # C++ shell: Top nav (endless | blitz | library | stats)
├── css/
│   ├── variables.css               # Monkeytype-inspired dark theme tokens
│   ├── styles.css                  # Shared layout, topbar, Blitz Mode styles
│   ├── endless.css                 # Flashcard, 5s drain bar, chunk-ghost display, multiline caret
│   ├── library.css                 # Topic/subtopic browser, locked flashcard warning, quick practice UI
│   └── stats.css                   # Topic/subtopic ratings drill-down, attempt log, bottom data controls
└── js/
    ├── app.js                      # Top-level view router (Endless | Blitz | Library | Stats)
    ├── audio.js                    # Web Audio API synth (tick, error, pass, topic-clear, finish)
    ├── storage.js                  # localStorage persistence, attempt logger, JSON Export/Import, Reset
    ├── curriculum/
    │   ├── pools.js                # Coherent semantic variable bundles & operator-flip dictionaries
    │   ├── generator.js            # Parametric blueprint engine (mint tasks, chunks, 8–10 cooldown)
    │   ├── rating.js               # Real-time subtopic skill calibration (0–100) & tier selection
    │   └── topics/
    │       ├── index.js            # Ordered registry of Steps 1–8 + Difficulty Bands
    │       ├── 01_stl_basics.js
    │       ├── 02_sorting.js
    │       ├── 03_arrays.js
    │       ├── 04_hashing.js
    │       ├── 05_binary_search.js
    │       ├── 06_strings.js
    │       ├── 07_recursion.js
    │       └── 08_linked_lists.js
    ├── blitz/
    │   ├── blitzEngine.js          # 60s Blitz Mode (topic picker, progressive round difficulty, unrated)
    │   └── matcher.js              # Flexible auto-submit normalizer for Blitz Mode
    ├── endless/
    │   ├── endlessEngine.js        # Banded topic progression, flashcards, Boss round, remediation, callbacks
    │   ├── chunker.js              # Explicit chunk loader + fallback tokenizer
    │   └── inputValidator.js       # Pluggable strike strategy (hardstop default, chunk_buffer stub) + multiline auto-flow
    ├── practice/
    │   └── practiceRunner.js       # Shared unrated runner for Library Quick Practice (3 Qs) & Exact Reattempt
    ├── library/
    │   └── libraryView.js          # Topic -> Subtopic -> Flashcards / Attempted Questions browser
    └── stats/
        └── statsView.js            # Topic -> Subtopic -> Attempted Questions drill-down & Export/Import/Reset
```

---

## 3. Curriculum Structure & Difficulty Bands (v1 Scope: 5 Topics, 23 Subtopics, 2 Bands)

Topics are grouped into **2 Difficulty Bands**. Endless Mode shuffles topics randomly **within** a band so the user never starts on the hardest topic first, advancing to the next band once all topics in the current band are cleared. Subtopics inside a topic are lightly shuffled.

* **Band 1 — Foundations (shuffled within Band 1):**
  1. `cpp-stl-basics` (`01_stl_basics.js`) — Vectors, 2D Vectors, Pairs & `vector<pair>`, Stacks/Queues/Sets, Priority Queues
  2. `cpp-sorting` (`02_sorting.js`) — Selection, Bubble, Insertion, Merge, Quick Sort & STL `sort`
  3. `cpp-arrays` (`03_arrays.js`) — Single-Pass Scans, In-Place Edits, Prefix Sum & Kadane's, 2D Matrix Basics
* **Band 2 — Patterns & Strings (shuffled within Band 2):**
  4. `cpp-two-pointers` (`04_two_pointers.js`) — Read/Write, Opposite-Ends, Two-Array Merge, Partition Pointers
  5. `cpp-strings` (`05_strings.js`) — Core Ops, Chars & Conversions, Two-Pointer Strings, Char Frequency & Words
* **Deferred to v2:** Binary Search, Hashing (`unordered_map`), Bitwise/XOR, full Recursion, Linked Lists.

Each topic contains **4–5 subtopics** (23 total in v1). Every subtopic defines:
* A 3-line **Flashcard** (`syntax`, `gotcha`, `useCase`).
* **Parametric Blueprints** tagged by difficulty tier (`T1`, `T2`, `T3`) so the generator can produce dozens of distinct questions per subtopic.
* **Topic-Level Boss Blueprints** split into `bossTasks.light` (`2–3` lines) and `bossTasks.hard` (`5–7` lines).

---

## 4. Parametric Question Generator & Anti-Repeat Cooldown (`js/curriculum/generator.js`)

Instead of static hardcoded strings, blueprints mint valid, chunk-aligned C++ tasks dynamically:

### A. Semantic Variable Bundles (`js/curriculum/pools.js`)
Coherent typed bundles prevent broken C++ combinations:
```js
export const VEC_BUNDLES = [
  { id: "dp-int",   type: "int",       name: "dp",   size: "n",     init: "-1",       desc: "integers" },
  { id: "vis-bool", type: "bool",      name: "vis",  size: "n + 1", init: "false",    desc: "booleans" },
  { id: "dist-ll",  type: "long long", name: "dist", size: "m",     init: "LLONG_MAX", desc: "64-bit ints" },
  { id: "grid-ch",  type: "char",      name: "row",  size: "c",     init: "'.'",      desc: "chars" }
];
```

### B. Logic & Operator Flips
Blueprints parameterize actual behavior—not just variable names—to force reading:
* Direction: ascending (`<`) ↔ descending (`>`, `greater<T>()`, `rbegin/rend`)
* Bounds: `lower_bound` (`>= x`) ↔ `upper_bound` (`> x`)
* Presence: exists (`!= end()`) ↔ missing (`== end()`)
* Ends/Fields: `front`/`push_front` ↔ `back`/`push_back`; `.first` ↔ `.second`

### C. Chunk-Native Blueprint Schema
Filling slots simultaneously generates `prompt`, `target`, and exact `chunks`:
```js
{
  id: "sort-pair-lambda",
  subtopicId: "sort-custom",
  tier: 2, // 1 | 2 | 3
  bundlePool: "PAIR_VEC_BUNDLES",
  flipPool: "PAIR_SORT_FLIPS",
  promptTpl: "Sort vector of pairs `{{name}}` by `.{{field}}` in {{dirWord}} order using a lambda.",
  chunkTpls: [
    "sort(", "{{name}}.begin(), ", "{{name}}.end(), ",
    "[](auto& a, auto& b){ ", "return a.{{field}} {{op}} b.{{field}}; ", "});"
  ]
}
```

### D. Per-Subtopic 8–10 Question Anti-Repeat Cooldown
* Every minted instance receives `signature = "${blueprint.id}|${bundle.id}|${flip.id}"`.
* `storage.js` persists a sliding queue `recentSignatures[subtopicId]` capped at **10 entries** (saved to `localStorage` and included in JSON backups).
* When minting a fresh question for `subtopicId`:
  1. Exclude all signatures currently in `recentSignatures[subtopicId]` (guaranteeing at least **8–10 new questions** before a repeat can occur).
  2. Prefer a **different blueprint or logic flip** over the immediately preceding signature.
  3. If a subtopic's total combinatorial pool is smaller than 10, fall back to the oldest signature in the queue (least-recently-seen) so generation never deadlocks.

---

## 5. Adaptive Difficulty Calibration (`js/curriculum/rating.js`)

* **Scope:** Calibration is updated **only by Endless Mode**. Blitz Mode, Library Quick Practice, and Reattempt are **unrated** and never alter subtopic ratings.
* **Per-Subtopic State:** Each subtopic tracks `rating` (`0–100`, default `30`).
* **Language Rules:** `using namespace std;` assumed; use `nullptr`; default to `int` and `string` (avoid `long long` unless overflow-critical).
* **Prompt Style:** Concept-first, stripped of word-problem stories (state the exact data structure, operation, and constraint directly).
* **Tier Mapping & Syntax Progression:**
  * `0–39` → **T1 (Fundamentals):** Everyday single operations (`v.push_back(x);`, `v.size()`, `p.first`, `s.empty()`, basic `for` loops, `swap`).
  * `40–74` → **T2 (Core DSA):** Container setup & standard loops (`vector<int> v(n, 0);`, `vp.push_back({a, b});`, `pq.top().first`, iterative sort/partition/two-pointer steps). Plain loops and `.first`/`.second` only — **no lambdas or structured bindings in `T1`/`T2`**.
  * `75–100` → **T3 (Standard Interview / Mastered):** Common interview idioms (simple comparator lambdas, Kadane's, 3-pointer 0/1/2 partition, `stringstream`, short recursive Merge/Quick Sort split calls).
* **Immediate Between-Question Updates:**
  * Rating updates **immediately after every single Endless question** (before the next question in the same subtopic is generated):
    * Blind clear (fast): `+18`
    * Blind clear (slow): `+10`
    * 1 chunk rescue: `-12`
    * 2+ chunk rescues or Skip: `-25`
  * Clamped to `[0, 100]`.
  * **Mastery Drop Trigger:** If a subtopic was Mastered (`>= 75`) and therefore skipped its flashcard on Question 1, and the user gets Question 1 wrong (rescued/skipped), the immediate rating drop (`< 75`) **automatically displays the subtopic's Flashcard before Question 2**.

---

## 6. Endless Mode State Machine (`js/endless/endlessEngine.js`)

### Phase 1: Interleaved Learn (`FLASHCARD` → `TASK`)
* Iterates through the topic's subtopics: `Subtopic 1 → Subtopic 2 → ...`
* **Flashcard Gate:**
  * Whenever a subtopic is encountered in Endless Mode, record its `subtopicId` in `seenFlashcards` (unlocking it cleanly in the Library).
  * If `subtopic.rating >= 75` (Mastered): **skip Flashcard**, go straight to blind recall.
  * Otherwise: display the 3-line **Flashcard** (`Syntax`, `Gotcha / Complexity`, `Use Case`) with a smooth **5000ms** draining bar.
  * **Controls on Flashcard:**
    * **`Space`**: dismiss immediately and focus typing box (`e.preventDefault()`).
    * **Hold `S`**: freezes the 5s countdown bar for as long as `S` is held down; releasing `S` resumes the drain from where it paused.
* **Subtopic Recall:** Starts 100% blind. Updates subtopic rating immediately on completion/skip.

### Phase 2: Dynamic Boss Round Scaling — 2/3 Blind Rule (`BOSS`)
* **Rolling Performance Window:** Track the outcome of the **previous 3 rated questions** in `recentBlindWindow` (FIFO array, max length `3`):
  * `true` = cleared **blind** (`0` chunk rescues, not skipped).
  * `false` = required `>= 1` chunk rescue or skipped.
* **Boss Selection Rule (on entering a Topic Boss Round):**
  * Count `blindCount = recentBlindWindow.filter(Boolean).length`.
  * If `recentBlindWindow.length === 3 && blindCount >= 2` → serve a **Hard Boss (`5–7` lines)** from `topic.bossTasks.hard`.
  * Otherwise (`< 2` of last 3 blind, or fewer than 3 logged) → serve a **Light Boss (`2–3` lines)** from `topic.bossTasks.light`.
* **UI Indicator:** Show a subtle pill on the Boss header (`BOSS · LIGHT` or `BOSS · HARD`). No flashcards shown.

### Phase 3: Remediation Gate (`REMEDIATION`)
* Any task in Phase 1 or Phase 2 that was **rescued** or **skipped** adds its `subtopicId` to `remediationQueue`.
* A topic **cannot finish** while `remediationQueue` is non-empty.
* For each queued subtopic:
  * If its updated rating dropped below `75` and its flashcard was skipped earlier, show the **Flashcard** first.
  * Mint a **new, non-repeating question** (`generator.js`) at the newly calibrated tier.
  * Solved completely blind → remove from `remediationQueue`.
  * Rescued or skipped again → push to back of `remediationQueue`.

### Cross-Topic Spaced Callbacks (Unpredictable)
* Once at least 1 topic is completed, maintain a random countdown `nextCallbackIn = randomInt(7, 15)` tasks.
* When the counter hits `0`, silently inject **1 blind callback question** from an already-completed topic's **lowest-rated subtopic** (tagged with a subtle `CALLBACK · <Topic>` badge), then reset `nextCallbackIn = randomInt(7, 15)`.

### Phase 4: Topic Complete & Auto-Advance
* Mark topic completed in `storage.js`, play topic-clear chime, flash a `1.2s` completion banner, and auto-advance to the next uncompleted topic in the current Difficulty Band (or next Band).

---

## Input Validator — Forgiving Chunk Engine (`js/core/inputValidator.js`)

* **No Per-Keystroke Hardstop:** Remove strict per-character blocking completely. Users type freely inside the active chunk (`chunks[chunkIdx]`).
* **Live Visuals & Free Backspace:**
  * Characters matching `chunks[chunkIdx]` render in crisp light text; mismatched characters render in muted red (`var(--error)`).
  * `Backspace` edits freely within the current `chunkBuffer` (never crosses back into already-completed chunks).
  * Single-character slips (e.g., `y` instead of `x`) or 1-edit typos (e.g., `push_bak` or `psuh` for `push`) stay red so the user can `Backspace` and fix them with **zero penalty** (`chunkRescues` and `blindStreak` stay untouched).
* **Auto-Advance:** As soon as `chunkBuffer === chunks[chunkIdx]`, lock the chunk, reset `chunkBuffer = ""`, and advance `chunkIdx++`. (For multiline chunks ending in `\n`, `Space` or `Enter` matches `\n` and auto-inserts the next line's visual indentation.)

### Wrong-Chunk Mistake Detection (Damerau-Levenshtein)
Use a tiny Damerau-Levenshtein helper `editDist(a, b)` (insert/delete/substitute/adjacent-swap = `1` edit) to separate **typos** from **wrong logic**:

1. **Delimiter Commit (`Space`, `(`, `)`, `.`, `;`, `,`, `[`, `]`, `{`, `}`, `Enter`):**
   * When the user types a delimiter that does NOT match at the current cursor position, compare the typed word token against the expected word token in `chunks[chunkIdx]`:
     * **`editDist <= 1`** (1-letter typo, e.g., `push_bak(` vs `push_back(`, or `y` vs `x`): **Stay red** — do NOT trigger a mistake; let the user `Backspace` and fix it.
     * **`editDist >= 2`** (wrong method/logic, e.g., `empty(` vs `full(`, `front(` vs `top(`): **Trigger Chunk Rescue immediately.**
2. **Wrong-Word Drift (mid-word without hitting a delimiter):**
   * While typing, compare `chunkBuffer` against `expectedPrefix = chunks[chunkIdx].slice(0, chunkBuffer.length)`.
   * If `chunkBuffer.length >= 3` AND `editDist(chunkBuffer, expectedPrefix) >= 3` → **Trigger Chunk Rescue immediately** (catches typing `empty` instead of `full` by character 3, while still letting `pusg_back` stay red since its edit distance is `1`).
3. **Manual Rescue (`Tab`):**
   * Pressing `Tab` triggers Chunk Rescue on the active chunk immediately.
4. **Overflow Guard:** Cap `chunkBuffer` at `chunks[chunkIdx].length + 4`; hitting the cap while mismatched triggers Chunk Rescue.

### On Chunk Rescue (Auto-Clear & Reveal)
* **Auto-Clear:** Flash the active chunk with a brief `150ms` muted-red shake, then **automatically wipe `chunkBuffer = ""`** back to the start of the active chunk.
* **Reveal Ghost Text:** Show `chunks[chunkIdx]` as muted ghost text so the user can immediately retype it cleanly.
* **Counting & Anti-Double-Penalty:**
  * Increment `chunkRescues` (max **1 rescue counted per chunk** — once a chunk's ghost text is revealed, further typos on that same chunk stay red without double-counting).
  * Log `{ chunkIdx, expected, typed }` in the attempt's mistake record so `Stats` tracks conceptual error patterns accurately (including in unrated Quick Practice).

## 8. Blitz Mode Upgrades (`js/blitz/blitzEngine.js`)

* **Core 60s Mechanics Untouched:** Countdown timer, live WPM, tasks/min, accuracy, optional ghost-text toggle (`Ctrl+G`), and post-blitz Revision Sheet remain intact.
* **Rating Isolation:** Blitz Mode **never modifies** subtopic skill ratings (attempts are logged with `mode: "blitz"`, `rated: false`).
* **Topic Scope Selector:**
  * `All Topics` (Steps 1–8)
  * `Weakest Topics` (automatically targets the user's lowest-rated subtopics from Endless Mode)
  * **Specific Topic(s):** Multi-select or dropdown to drill any chosen topic(s) from Steps 1–8.
* **Progressive Round Difficulty:**
  * Tracks `blitzRound` within the session (Round 1 → Round 2 → Round 3+).
  * **Round 1:** 70% T1 / 30% T2
  * **Round 2:** 20% T1 / 60% T2 / 20% T3
  * **Round 3+:** 40% T2 / 60% T3
  * Displays current round/tier badge (e.g., `Round 2 · T2 Focus`) and resets if the user changes topic selection or clicks Reset Round.

---

## 9. Library View, Quick Practice & Reattempt (`js/library/libraryView.js`, `js/practice/practiceRunner.js`)

Accessible via the **`library`** tab in the top navigation bar. Designed for passive browsing, targeted drills, and re-solving past questions.

### A. Navigation Hierarchy
1. **Topics List:** Displays all 8 C++ topics (Steps 1–8) with subtopic counts.
2. **Subtopics List:** Clicking a topic expands/opens its subtopics.
3. **Subtopic Detail View:** Clicking a subtopic opens two clean tabs/sections:
   * **Flashcards** (passive study view)
   * **Attempted Questions** (all past questions logged under this subtopic)

### B. Flashcards & 2-Click Spoiler Gate
* **All** flashcards across Steps 1–8 are accessible in the Library, even for topics not yet reached in Endless Mode.
* **Seen Flashcards** (present in `seenFlashcards`): Rendered normally in full contrast (`Syntax`, `Gotcha / Complexity`, `Use Case`).
* **Unseen Flashcards** (not yet encountered in Endless Mode):
  * Rendered **greyed out / blurred** with a subtle lock indicator.
  * **Click 1:** Displays an inline warning prompt: `"Not reached in Endless Mode yet — click again to reveal flashcard."`
  * **Click 2:** Reveals the flashcard for reading (does not mark the topic complete in Endless Mode).

### C. Quick Practice (3 Fresh Questions, Unrated)
* Displayed as a prominent **`Practice (3 Qs)`** button directly beneath the subtopic's flashcard.
* Launches `practiceRunner.js` using the same blind + hardstop chunk-rescue typing UI as Endless Mode:
  * Mints **3 fresh, non-repeating questions** for that subtopic via `generator.js` (respecting the 8–10 cooldown).
  * **Unrated:** Does **not** modify `subtopicRatings`.
  * **Logged:** Each of the 3 questions is appended to `attemptLog` with `mode: "quick_practice"` and `rated: false` so mistakes, strikes, and patterns are still captured for analysis.
  * Shows a brief 3-question mini-summary with a button to return to Library or run another 3.

### D. Exact Reattempt (Shared by Library & Stats)
* Every item in the subtopic's **Attempted Questions** list includes a **`Reattempt`** button.
* Launches `practiceRunner.js` with the **exact same question intact** (identical `prompt`, `target`, `chunks`, and `signature` — zero mutation).
* **Unrated:** Does **not** modify `subtopicRatings`.
* **Logged:** Appended to `attemptLog` with `mode: "reattempt"` and `rated: false`, recording the new outcome, strikes, and solve time.

---

## 10. Stats & Analytics Page (`js/stats/statsView.js`)

Accessible via the **`stats`** tab in the top navigation bar.

### A. Overview Strip
* Total Attempts, Overall Blind Accuracy %, Topics Cleared (`X / 8`), Best Blind Streak, Best Blitz WPM & Tasks/min.

### B. 3-Level Drill-Down (`Topic → Subtopic → Attempted Questions`)
1. **Topics Grid:** Cards for Steps 1–8 showing overall topic rating, completion status, and a quick **`Drill in Blitz`** button.
2. **Subtopics Breakdown:** Clicking a topic reveals its subtopics with live rating bars (`0–100`), tier badge (`T1` / `T2` / `T3 Mastered`), and blind vs. rescued/skipped counts.
3. **Subtopic Attempted Questions:** Clicking a subtopic expands all questions attempted under it (from Endless, Blitz, Quick Practice, and Reattempt), showing:
   * Prompt & canonical target
   * **Exact outcome details:** `blind` / `rescued` / `skipped`, exact **strike count**, solve time, rating delta (e.g., `42 → 30`), or an **`unrated`** badge (`blitz` / `quick practice` / `reattempt`)
   * **Shared `Reattempt` button** (invokes the exact same `practiceRunner.js` flow as Library)

### C. Bottom Data Management Controls
Placed cleanly at the **bottom of the Stats page**:
* **Export JSON:** Downloads `codetype-backup-YYYY-MM-DD.json` containing the complete `codetype_state_v2` object (ratings, per-subtopic cooldowns, seen flashcards, and full attempt log).
* **Import JSON:** File picker that validates `version === 2` and required keys, restores state cleanly, and refreshes the UI.
* **Reset Progress:** Opens a confirmation modal (`"Reset all topic progress, ratings, cooldowns, and attempt logs? Export a backup first if needed."`) before clearing `codetype_state_v2`.

---

## 11. On-Device Persistence Schema (`js/storage.js`)

Single versioned `localStorage` key: `codetype_state_v2`. Persists indefinitely across reloads until explicitly reset.

```json
{
  "version": 2,
  "activeView": "endless",
  "endless": {
    "currentBand": 1,
    "bandOrder": { "1": ["01_stl_basics", "03_arrays", "02_sorting", "04_hashing"] },
    "currentTopicId": "01_stl_basics",
    "currentPhase": "LEARN",
    "phaseIndex": 0,
    "remediationQueue": [],
    "completedTopicIds": [],
    "seenFlashcards": ["stl-vectors"],
    "recentBlindWindow": [],
    "nextCallbackIn": 11,
    "blindStreak": 0,
    "bestBlindStreak": 0
  },
  "subtopicRatings": {
    "stl-vectors": { "rating": 30, "blindClears": 0, "rescuedClears": 0, "skips": 0 }
  },
  "recentSignatures": {
    "stl-vectors": ["vec-init|dp-int|default", "vec-2d|grid-int|default"]
  },
  "blitz": {
    "pb": { "tpm": 0, "wpm": 0 },
    "selectedTopics": ["all"]
  },
  "attemptLog": [
    {
      "id": "att-1734800000001",
      "ts": 1734800000000,
      "mode": "endless",
      "rated": true,
      "topicId": "01_stl_basics",
      "subtopicId": "stl-vectors",
      "signature": "vec-init|dp-int|default",
      "prompt": "Declare vector `dp` of `n` ints initialized to `-1`.",
      "target": "vector<int> dp(n, -1);",
      "chunks": ["vector<int> ", "dp(", "n, ", "-1);"],
      "outcome": "blind",
      "strikes": 0,
      "durationMs": 4120,
      "ratingBefore": 30,
      "ratingAfter": 48
    }
  ]
}
```
* `mode` enum: `"endless" | "blitz" | "quick_practice" | "reattempt"`.
* `rated`: `true` only for `"endless"`; `false` for all other modes (`ratingBefore` and `ratingAfter` are `null` when `rated: false`).

---

## 12. Acceptance Criteria for `agy`

1. C, Python, and legacy category filters (`all / stl / algo / bits`) are completely removed; all C++ tasks use `using namespace std;` style and `nullptr`.
2. Endless Mode shuffles topics within Difficulty Bands 1 → 2 → 3 and runs `Flashcard (5s, Space to skip, Hold S to freeze) → Blind Recall → Boss (multiline auto-space/indent) → Remediation Gate`.
3. Mastered subtopics (`rating >= 75`) skip their flashcard; getting Question 1 wrong immediately lowers the rating and shows the flashcard before Question 2.
4. `hardstop` validator rejects wrong keys on Strike 1 (0 chars registered) and reveals **only** the active chunk in light grey on Strike 2; swapping to `chunk_buffer` requires changing only one config constant.
5. Per-subtopic `recentSignatures` prevents repeating the same generated question for 8–10 new questions and persists across reloads and JSON Export/Import.
6. **Library** allows browsing `Topic → Subtopic → Flashcards / Attempted Questions`; unseen flashcards are greyed out and require **2 clicks with a warning** to reveal.
7. **Quick Practice** runs 3 fresh unrated questions for the selected subtopic and logs them as `rated: false`; **Reattempt** (from both Library and Stats) runs the **exact same question** unrated and logs it.
8. **Stats** provides `Topic → Subtopic → Attempted Questions` drill-down showing right/wrong details, strikes, `unrated` tags, and shared Reattempt, with **Export JSON / Import JSON / Reset** at the bottom of the page.


---

## 13. Personal Rating & Valorant Rank System (`js/core/rankEngine.js`)

### Rank Ladder (9 Flat Tiers — No Divisions)
* **Constant:** `RR_PER_RANK = 200` (`0` to `1600+` RR).
* **Tiers (`0 → 8`):** `Iron` (`#8b8d91`), `Bronze` (`#b08463`), `Silver` (`#c4ccd4`), `Gold` (`#e2b714`), `Platinum` (`#5fb8c2`), `Diamond` (`#b482d9`), `Ascendant` (`#4ec082`), `Immortal` (`#d15b75`), `Radiant` (`1600+ RR`, `#f4e2a1`).
* **Mapping:** `rankIndex = Math.min(8, Math.floor(totalRR / RR_PER_RANK))`, `rrInTier = rankIndex === 8 ? (totalRR - 8 * RR_PER_RANK) : (totalRR % RR_PER_RANK)`.

### Mode Scope & Scoring
* **Rated (`totalRR`, `blindStreak`, `consecutiveSkips`):** **Endless Mode** and **Blitz Mode** (Blitz updates Personal RR only; subtopic mastery remains Endless-only).
* **Unrated:** **Library Quick Practice** and **Reattempt**.
* **Base Delta — Endless Mode (per task)**
| Outcome | `T1` | `T2` | `T3` | Light Boss (2–3L) | Hard Boss (5–7L) |
|---|---:|---:|---:|---:|---:|
| **Blind Clear (`0` rescues)** | `+8` | `+10` | `+12` | `+16` | `+24` |
| **1 Chunk Rescue** | `+2` | `+3` | `+4` | `+6` | `+10` |
| **2 Chunk Rescues** | `-4` | `-3` | `-2` | `-1` | `+1` |
| **3 Chunk Rescues** | `-8` | `-7` | `-6` | `-5` | `0` |
| **4+ Chunk Rescues** | `-8` | `-7` | `-6` | `-5` | `-6` |
| **Skip (`1–3` in a row)** | `0` | `0` | `0` | `0` | `0` |
| **Skip (`4+` in a row)** | `-5` | `-6` | `-7` | `-8` | `-10` |
* **Blitz Base Delta:** Blind `T1: +3, T2: +4, T3: +5`; 1 Rescue `+1`; 2 Rescues `-1`; 3+ Rescues `-3`; Skip `1–3`: `0`, `4+`: `-3`. End-of-round bonus: `+5 RR` if `>= 5` tasks cleared with `>= 90%` accuracy.
* **Stacking Bonuses (Blind Clears Only):**
  * Hot Streak: `3–4` (`+2`), `5–7` (`+4`), `8+` (`+6`).
  * WPM Speed: `35–44` (`+1`), `45–59` (`+2`), `60–79` (`+4`), `80+` (`+6`).
* **UI:** Top bar matte rank pill (`20x20` PNG with fallback dot), Stats Rank Hero Card (`48x48` PNG + radial tint wash + last 10 deltas), Rank-Up Modal (`64x64` PNG crossfade + chime), and Derank Toast.
#### 5. Time Tracking & Beat-Your-Avg Bonus (Stacks with WPM Bonus — Personal RR Only)
* **Buckets Tracked:** `t1`, `t2`, `t3`, `lightBoss`, `hardBoss`
  * Tracked **both** overall (`byBucket[bucket]`) and **per topic** (`byTopic[topicId][bucket]`).
  * Only **completed rated tasks** (Endless & Blitz) update averages. Skips, Library Quick Practice, and Reattempts never touch `timeStats`.
* **Timer Lifecycle (`elapsedMs`):**
  * **Starts** the moment the active question card appears unblurred and unpaused (if a Primer Flashcard is shown first, the timer starts once the primer is dismissed and the prompt is live).
  * **Pauses** automatically whenever the view is paused, blurred, a modal is open, or the browser tab loses visibility (`document.hidden`); resumes when active again.
  * **Stops** on the final matching character of the task.
* **Bonus Calculation (Evaluated BEFORE updating the running average):**
  * **Benchmark:** Look up `prevAvgMs = totalMs / count` for `(topicId, bucket)`.
  * **Eligibility:** Must have `chunkRescues < 2` (`0` or `1` rescue), not skipped, and `count >= 1` for that `(topicId, bucket)`. If no recorded average exists yet, bonus is `+0` and this run seeds the baseline.
  * **Stepped Scale (`speedup = (prevAvgMs - elapsedMs) / prevAvgMs`):**
    | Faster Than Recorded Avg | Standard (`t1` / `t2` / `t3`) | Boss (`lightBoss` / `hardBoss`, `1.5×`) |
    |---|---:|---:|
    | **10% – 19.9% faster** | `+1 RR` | `+2 RR` |
    | **20% – 34.9% faster** | `+2 RR` | `+3 RR` |
    | **35%+ faster** | `+4 RR` | `+6 RR` |
  * **Stacking & Scope:** Stacks directly on top of the WPM Bonus and Streak Bonus. Applies **strictly to Personal RR** — never modifies topic or subtopic skill ratings.
* **UI Feedback & Stats Display:**
  * Show a subtle badge in the RR breakdown popup/delta when triggered (e.g., `+2 RR faster than avg`).
  * In `Stats`: display overall Avg / Best times across `T1`, `T2`, `T3`, `Light Boss`, `Hard Boss`, and show topic-specific Avg / Best times inside each topic's drill-down view.

#### Persistence Update (inside `playerRank`)
Extend `playerRank` with `timeStats` and include `time` inside `recentDeltas[].breakdown`:

```json
"playerRank": {
  "totalRR": 0,
  "peakRR": 0,
  "blindStreak": 0,
  "bestBlindStreak": 0,
  "consecutiveSkips": 0,
  "recentDeltas": [],
  "timeStats": {
    "byBucket": {
      "t1": { "totalMs": 0, "count": 0, "bestMs": null },
      "t2": { "totalMs": 0, "count": 0, "bestMs": null },
      "t3": { "totalMs": 0, "count": 0, "bestMs": null },
      "lightBoss": { "totalMs": 0, "count": 0, "bestMs": null },
      "hardBoss": { "totalMs": 0, "count": 0, "bestMs": null }
    },
    "byTopic": {}
  }
}
```
*(Each `byTopic[topicId]` holds the same 5 bucket objects lazily initialized on first completion. `recentDeltas` breakdown becomes `{ base, streak, speed, time, boss }`.)*
