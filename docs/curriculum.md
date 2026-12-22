# Curriculum (v1 Scope: 5 Topics, 23 Subtopics, 2 Bands)

## Difficulty Bands
- **Band 1 — Foundations (shuffled within Band 1):**
  1. `cpp-stl-basics` (`01_stl_basics.js`) — Vectors, 2D Vectors, Pairs & `vector<pair>`, Stacks/Queues/Sets, Priority Queues
  2. `cpp-sorting` (`02_sorting.js`) — Selection, Bubble, Insertion, Merge, Quick Sort & STL `sort`
  3. `cpp-arrays` (`03_arrays.js`) — Single-Pass Scans, In-Place Edits, Prefix Sum, Kadane's Algorithm, 2D Matrix Basics
- **Band 2 — Patterns & Strings (shuffled within Band 2):**
  4. `cpp-two-pointers` (`04_two_pointers.js`) — Read/Write, Opposite-Ends, Two-Array Merge, Partition Pointers
  5. `cpp-strings` (`05_strings.js`) — Core Ops, Chars & Conversions, Two-Pointer Strings, Char Frequency & Words
- **Deferred to v2:** Binary Search, Hashing, Bitwise/XOR, full Recursion, Linked Lists.

## Syntax Calibration by Tier
- **`T1` (Fundamentals):** Everyday single operations (`v.push_back(x);`, `v.size()`, `p.first`, `s.empty()`, basic `for` loops, `swap`).
- **`T2` (Core DSA):** Container setup & standard loops (`vector<int> v(n, 0);`, `vp.push_back({a, b});`, `pq.top().first`). Plain loops & `.first`/`.second` only — **no lambdas or structured bindings in `T1`/`T2`**.
- **`T3` (Standard Interview):** Comparator lambdas, Kadane's, 3-pointer 0/1/2 partition, `stringstream`, short recursive Merge/Quick Sort split calls.
- **Boss Tasks:** Each topic defines `bossTasks.light` (`2–3` lines) and `bossTasks.hard` (`5–7` lines).
