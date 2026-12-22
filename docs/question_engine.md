# Question Engine & Subtopic Calibration

## Parametric Generator (`js/curriculum/generator.js`)
- **Semantic Pools (`js/curriculum/pools.js`):** `VEC_INIT_BUNDLES`, `GRID_BUNDLES`, `PAIR_BUNDLES`, `ORDER_FLIPS`, `EXIST_FLIPS`.
- **Matched Slot Tuples:** Inline array pools expand as aligned tuples (never independent Cartesian products).
- **Chunk Integrity:** Every generated question asserts `chunks.join("") === target`.
- **8–10 Question Anti-Repeat Cooldown:** `recentSignatures[subtopicId]` (FIFO capped at 10) excludes recently seen `blueprintId|bundleKey|flipKey` signatures, preferring a different blueprint or flip over the previous question, with LRU fallback if a pool has `< 10` items.
- **Batch & Reattempt:** `generateBatch(subtopic, 3)` for Quick Practice; `cloneExactQuestion(attempt)` for unmutated Reattempt.

## Adaptive Subtopic Rating (`js/curriculum/rating.js`)
- **Scope:** Updated **only** by Endless Mode (`0–100`, default `30`).
- **Tiers:** `0–39` (`T1`), `40–74` (`T2`), `75–100` (`T3 Mastered`).
- **Deltas:** Blind fast (`+18`), blind slow (`+10`), 1 chunk rescue (`-12`), 2+ rescues or skip (`-25`).
- **Mastery Drop Trigger:** If a mastered subtopic (`>= 75`) skips its flashcard on Q1 and Q1 is rescued/skipped, rating drops immediately and its flashcard is shown before continuing.
