## 1. Curriculum Scope & Difficulty Bands (REPLACE existing Bands section)

* **v1 Scope (5 Topics, 23 Subtopics, 2 Bands):**
  * **Band 1 — Foundations (shuffled within Band 1):**
    1. `cpp-stl-basics` — Vectors, 2D Vectors, Pairs & `vector<pair>`, Stacks/Queues/Sets, Priority Queues (`t01_stl_basics.js`)
    2. `cpp-sorting` — Selection, Bubble, Insertion, Merge, Quick Sort & STL `sort` (`t02_sorting.js`)
    3. `cpp-arrays` — Single-Pass Scans, In-Place Edits, Prefix Sum & Kadane's, 2D Matrix Basics (`t03_arrays.js`)
  * **Band 2 — Patterns & Strings (shuffled within Band 2):**
    4. `cpp-two-pointers` — Read/Write, Opposite-Ends, Two-Array Merge, Partition Pointers (`t04_two_pointers.js`)
    5. `cpp-strings` — Core Ops, Chars & Conversions, Two-Pointer Strings, Char Frequency & Words (`t05_strings.js`)
* **Deferred to v2:** Binary Search, Hashing (`unordered_map`), Bitwise/XOR, full Recursion, Linked Lists.
* **Blitz Topic Picker:** Dynamically reads the registered topics from `js/data/topics/cpp/index.js` (v1 exposes the 5 topics above).

## 2. Difficulty Tiers & C++ Style Calibration (REPLACE existing Tier rules)

* **Language Rules:** `using namespace std;` assumed; use `nullptr`; default to `int` and `string` (avoid `long long` unless overflow-critical).
* **Prompt Style:** Concept-first, stripped of word-problem stories (state the exact data structure, operation, and constraint directly).
* **Syntax Progression by Calibrated Tier:**
  * **`T1` (Skill `0–39` — Fundamentals):** Everyday single operations (`v.push_back(x);`, `v.size()`, `p.first`, `s.empty()`, basic `for` loops, `swap`).
  * **`T2` (Skill `40–74` — Core DSA):** Container setup & standard loops (`vector<int> v(n, 0);`, `vp.push_back({a, b});`, `pq.top().first`, iterative sort/partition/two-pointer steps). Plain loops and `.first`/`.second` only — **no lambdas or structured bindings in `T1`/`T2`**.
  * **`T3` (Skill `75–100` — Standard Interview):** Common interview idioms (simple comparator lambdas, Kadane's, 3-pointer 0/1/2 partition, `stringstream`, short recursive Merge/Quick Sort split calls).
  
 ## 3. Dynamic Boss Round Scaling — 2/3 Blind Rule (REPLACE existing Boss trigger logic)

* **Rolling Performance Window:** Track the outcome of the **previous 3 rated questions** in `recentBlindWindow` (FIFO array, max length `3`):
  * `true` = cleared **blind** (`0` chunk rescues, not skipped).
  * `false` = required `>= 1` chunk rescue or skipped.
* **Boss Selection Rule (on entering a Topic Boss Round):**
  * Count `blindCount = recentBlindWindow.filter(Boolean).length`.
  * If `recentBlindWindow.length === 3 && blindCount >= 2` → serve a **Hard Boss (`5–7` lines)** from `topic.bossTasks.hard`.
  * Otherwise (`< 2` of last 3 blind, or fewer than 3 logged) → serve a **Light Boss (`2–3` lines)** from `topic.bossTasks.light`.
* **Updated Topic Schema:**
  ```js
  {
    id: "cpp-stl-basics",
    title: "Vectors, Pairs & Basic STL",
    band: 1,
    subtopics: [ /* ... */ ],
    bossTasks: {
      light: [ /* 2–3 line multiline tasks */ ],
      hard:  [ /* 5–7 line multiline tasks */ ]
    }
  }
  ```
* **UI Indicator:** Show a subtle pill on the Boss header (`BOSS · LIGHT` or `BOSS · HARD`) so the scaling feels responsive.

## 4. Persistence Schema Addition (ADD inside `localStorage` & Export JSON state)

Add `recentBlindWindow` under `endlessState` so the 2/3 Boss tracker survives page reloads and JSON Export/Import:

```json
"endlessState": {
  "currentBand": 1,
  "topicQueue": [],
  "recentBlindWindow": []
}
```
*(Update `recentBlindWindow` after every rated Endless question; push boolean and slice to last 3 entries. Unrated Blitz, Quick Practice, and Reattempt runs do NOT mutate `recentBlindWindow`.)*

