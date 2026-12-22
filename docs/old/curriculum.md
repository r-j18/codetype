# CURRICULUM.md — CodeType C++ Core Curriculum (v1 Redesigned)

## Global Conventions (For Generator & Implementation)

* **Language:** C++17/20, `using namespace std;` always assumed (never require `std::` prefix).
* **Null Pointer:** Always use `nullptr` (never `NULL`).
* **Types:** Default to `int` and `string` (avoid `long long` unless overflow-critical).
* **Prompt Style:** Concept-first, stripped of word-problem stories — state the exact data structure, operation, and constraint directly.
* **Chunk Integrity:** Every blueprint defines an explicit `chunks` array. Joining `chunks` verbatim after slot substitution MUST equal the exact `target` string.
* **Multiline Boss Tasks:** Lines are separated by `\n` in `target` / `chunks`. Leading indentation on subsequent lines is auto-inserted by the engine when the user presses `Space` at a line break.
* **Difficulty Tiers:**
  * `T1` (Skill `0–39` — Fundamentals): Everyday single operations (`v.push_back(x);`, `v.size()`, `p.first`, `s.empty()`, basic `for` loops, `swap`).
  * `T2` (Skill `40–74` — Core DSA): Container setup & standard loops (`vector<int> v(n, 0);`, `vp.push_back({a, b});`, `pq.top().first`, iterative sort/partition/two-pointer steps). Plain loops and `.first`/`.second` only — **no lambdas or structured bindings in `T1`/`T2`**.
  * `T3` (Skill `75–100` — Standard Interview): Common interview idioms (simple comparator lambdas, Kadane's, 3-pointer 0/1/2 partition, `stringstream`, short recursive Merge/Quick Sort split calls).
* **Dynamic Boss Scaling (2/3 Blind Rule):**
  * Each topic provides `bossTasks.light` (`2–3` lines) and `bossTasks.hard` (`5–7` lines).
  * Serve `hard` when at least 2 of the previous 3 rated questions were cleared blind; otherwise serve `light`.
* **Signature Format (Anti-Repeat Cooldown):** `blueprintId|bundleKey|flipKey`. Each subtopic mints `>= 10` unique signatures to satisfy the 8–10 question per-subtopic cooldown.

---

## Shared Semantic Variable Pools (`js/curriculum/pools.js`)

### `VEC_INIT_BUNDLES` (1D Vectors)
| Key | `type` | `name` | `size` | `init` |
|---|---|---|---|---|
| `v_zero` | `int` | `v` | `n` | `0` |
| `arr_neg` | `int` | `arr` | `n` | `-1` |
| `cnt_zero` | `int` | `cnt` | `m` | `0` |
| `vis_false` | `bool` | `vis` | `n` | `false` |
| `row_dot` | `char` | `row` | `m` | `'.'` |

### `GRID_BUNDLES` (2D Vectors)
| Key | `type` | `name` | `r` | `c` | `init` |
|---|---|---|---|---|---|
| `g_nm` | `int` | `g` | `n` | `m` | `0` |
| `mat_rc` | `int` | `mat` | `r` | `c` | `-1` |
| `vis_nm` | `bool` | `vis` | `n` | `m` | `false` |
| `board_ch` | `char` | `board` | `n` | `m` | `'.'` |

### `PAIR_BUNDLES`
| Key | `t1` | `t2` | `name` | `a` | `b` | `vp` |
|---|---|---|---|---|---|---|
| `ii_p` | `int` | `int` | `p` | `x` | `y` | `vp` |
| `ii_val` | `int` | `int` | `item` | `val` | `idx` | `nums` |
| `ii_iv` | `int` | `int` | `iv` | `start` | `end` | `intervals` |
| `si_user` | `string` | `int` | `entry` | `name` | `score` | `users` |

### `ORDER_FLIPS`
| Key | `op` | `dirWord` |
|---|---|---|
| `asc` | `<` | `ascending` |
| `desc` | `>` | `descending` |

### `EXIST_FLIPS`
| Key | `op` | `stateWord` |
|---|---|---|
| `exists` | `!=` | `exists in` |
| `missing` | `==` | `is missing from` |

---

# BAND 1 — FOUNDATIONS (Topics 1–3)

## Topic 1: Vectors, Pairs & Basic STL
* **ID:** `cpp-stl-basics`
* **Band:** `1`
* **File:** `js/curriculum/topics/01_stl_basics.js`

---

### Subtopic 1.1: Vector CRUD & Access (`stl-vec-crud`)

**Flashcard:**
* **Syntax:** `vector<int> v(n, 0);` | `v.push_back(x);` | `v.back();`
* **Gotcha / Complexity:** `push_back` / `pop_back` are `O(1)` amortized. `(n, val)` uses parens — `{n, val}` makes a 2-element vector!
* **Use Case:** Dynamic arrays, storing results, building frequency or visited arrays.

**Blueprints:**
1. **`vec-push-pop` (`T1`)** — Pool: `{ v: ["v", "nums", "res", "arr"], x: ["x", "val", "a[i]"] }`
   * **Prompt:** `Append {{x}} to the end of vector {{v}}.`
   * **Chunks:** `["{{v}}.push_back(", "{{x}});"]`
2. **`vec-pop-back` (`T1`)** — Pool: `{ v: ["v", "nums", "res", "path"] }`
   * **Prompt:** `Remove the last element from non-empty vector {{v}}.`
   * **Chunks:** `["{{v}}.pop_back();"]`
3. **`vec-size-empty` (`T1`)** — Pool: `{ v: ["v", "nums", "arr", "res"] }` × `{ fn: ["size", "empty"], ret: ["int n = ", "if ("] }` (matched: `size` → `int n = {{v}}.size();`, `empty` → `if ({{v}}.empty())`)
   * **Prompt:** `Store the number of elements in vector {{v}} into int n.` *(for `size`)* / `Write an if-header checking if vector {{v}} has no elements.` *(for `empty`)*
   * **Chunks (`size`):** `["int n = ", "{{v}}.size();"]`
   * **Chunks (`empty`):** `["if ({{v}}.empty())"]`
4. **`vec-front-back` (`T1`)** — Pool: `{ v: ["v", "nums", "res"], side: ["front", "back"], var: ["first", "last"] }` (matched: `front`→`first`, `back`→`last`)
   * **Prompt:** `Read the {{side}} element of non-empty vector<int> {{v}} into int {{var}}.`
   * **Chunks:** `["int {{var}} = ", "{{v}}.{{side}}();"]`
5. **`vec-init-size` (`T2`)** — Uses `VEC_INIT_BUNDLES`
   * **Prompt:** `Declare vector<{{type}}> {{name}} of size {{size}} filled with {{init}}.`
   * **Chunks:** `["vector<{{type}}> ", "{{name}}(", "{{size}}, ", "{{init}});"]`
6. **`vec-resize-clear` (`T2`)** — Uses `VEC_INIT_BUNDLES`
   * **Prompt:** `Resize existing vector {{name}} to {{size}} filling new slots with {{init}}.`
   * **Chunks:** `["{{name}}.resize(", "{{size}}, ", "{{init}});"]`
7. **`vec-erase-idx` (`T3`)** — Pool: `{ v: ["v", "nums", "arr"], i: ["i", "pos", "k"] }`
   * **Prompt:** `Erase the element at index {{i}} from vector {{v}}.`
   * **Chunks:** `["{{v}}.erase(", "{{v}}.begin() + {{i}});"]`

---

### Subtopic 1.2: 2D Vectors (`stl-vec-2d`)

**Flashcard:**
* **Syntax:** `vector<vector<int>> g(n, vector<int>(m, 0));` | `int cols = g[0].size();`
* **Gotcha / Complexity:** `g.size()` is the number of **rows**; `g[0].size()` is the number of **columns** (guard `!g.empty()` first).
* **Use Case:** Grids, matrices, DP tables, storing list of lists (like Pascal's Triangle or intervals).

**Blueprints:**
1. **`vec2d-dims` (`T1`)** — Pool: `{ g: ["g", "mat", "grid"], r: ["n", "rows"], c: ["m", "cols"] }` (matched: `n`/`m`, `rows`/`cols`)
   * **Prompt:** `Store the row count into int {{r}} and column count into int {{c}} for non-empty 2D vector {{g}}.`
   * **Chunks:** `["int {{r}} = {{g}}.size(), ", "{{c}} = {{g}}[0].size();"]`
2. **`vec2d-push-cell` (`T1`)** — Pool: `{ g: ["g", "adj", "res"], i: ["i", "r", "u"], x: ["x", "val", "v"] }`
   * **Prompt:** `Append {{x}} to row {{i}} of 2D vector {{g}}.`
   * **Chunks:** `["{{g}}[{{i}}].push_back(", "{{x}});"]`
3. **`vec2d-init` (`T2`)** — Uses `GRID_BUNDLES`
   * **Prompt:** `Declare a {{r}} x {{c}} 2D vector {{name}} of {{type}} initialized to {{init}}.`
   * **Chunks:** `["vector<vector<{{type}}>> ", "{{name}}(", "{{r}}, ", "vector<{{type}}>(", "{{c}}, ", "{{init}}));"]`
4. **`vec2d-push-row` (`T2`)** — Pool: `{ res: ["res", "ans", "mat"], a: ["a", "start", "x"], b: ["b", "end", "y"] }`
   * **Prompt:** `Append a 2-element row {{{a}}, {{b}}} to 2D vector {{res}}.`
   * **Chunks:** `["{{res}}.push_back(", "{{{a}}, {{b}}});"]`
5. **`vec2d-rows-only` (`T3`)** — Pool: `{ g: ["g", "adj", "rows"], n: ["n", "r", "V"] }`
   * **Prompt:** `Declare a 2D int vector {{g}} with {{n}} empty rows.`
   * **Chunks:** `["vector<vector<int>> ", "{{g}}({{n}});"]`

---

### Subtopic 1.3: Pairs & `vector<pair>` (`stl-pairs`)

**Flashcard:**
* **Syntax:** `pair<int, int> p = {x, y};` | `vp.push_back({a, b});` | `vp[i].first` / `vp[i].second`
* **Gotcha / Complexity:** Always use `.first` and `.second` (no parens — they are fields, not methods). Pairs compare by `.first` first, then `.second`.
* **Use Case:** Storing `(value, index)`, coordinates `(r, c)`, intervals `(start, end)`.

**Blueprints:**
1. **`pair-decl` (`T1`)** — Uses `PAIR_BUNDLES`
   * **Prompt:** `Declare pair<{{t1}}, {{t2}}> {{name}} initialized with {{{a}}, {{b}}}.`
   * **Chunks:** `["pair<{{t1}}, {{t2}}> ", "{{name}} = ", "{{{a}}, {{b}}};"]`
2. **`pair-access` (`T1`)** — Pool: `{ p: ["p", "cur", "iv"], field: ["first", "second"], var: ["a", "b", "val"] }`
   * **Prompt:** `Read .{{field}} of int pair {{p}} into int {{var}}.`
   * **Chunks:** `["int {{var}} = ", "{{p}}.{{field}};"]`
3. **`vec-pair-decl` (`T1`)** — Uses `PAIR_BUNDLES`
   * **Prompt:** `Declare an empty vector of pair<{{t1}}, {{t2}}> named {{vp}}.`
   * **Chunks:** `["vector<pair<{{t1}}, {{t2}}>> ", "{{vp}};"]`
4. **`vec-pair-push` (`T2`)** — Uses `PAIR_BUNDLES`
   * **Prompt:** `Append pair {{{a}}, {{b}}} to vector<pair> {{vp}} using push_back.`
   * **Chunks:** `["{{vp}}.push_back(", "{{{a}}, {{b}}});"]`
5. **`vec-pair-idx-field` (`T2`)** — Pool: `{ vp: ["vp", "intervals", "items"], i: ["i", "k"], field: ["first", "second"], var: ["x", "val"] }`
   * **Prompt:** `Read .{{field}} of element {{i}} in vector<pair<int, int>> {{vp}} into int {{var}}.`
   * **Chunks:** `["int {{var}} = ", "{{vp}}[{{i}}].{{field}};"]`
6. **`vec-pair-back-upd` (`T2`)** — Pool: `{ vp: ["vp", "merged", "res"], field: ["first", "second"], val: ["x", "end", "y"] }`
   * **Prompt:** `Set .{{field}} of the last pair in {{vp}} to {{val}}.`
   * **Chunks:** `["{{vp}}.back().{{field}} = ", "{{val}};"]`
7. **`vec-pair-loop` (`T3`)** — Pool: `{ vp: ["vp", "items", "edges"], sum: ["sum", "total"], field: ["first", "second"] }`
   * **Prompt:** `Write a plain index for-loop over {{vp}} adding {{vp}}[i].{{field}} into {{sum}}.`
   * **Chunks:** `["for (int i = 0; i < (int){{vp}}.size(); i++) ", "{{sum}} += {{vp}}[i].{{field}};"]`

---

### Subtopic 1.4: Stacks, Queues & Basic Sets (`stl-adapters-set`)

**Flashcard:**
* **Syntax:** `int x = st.top(); st.pop();` | `int u = q.front(); q.pop();` | `if (s.count(x))`
* **Gotcha / Complexity:** `.pop()` returns `void` — always read `.top()` (stack) or `.front()` (queue) first! `set` stays sorted (`O(log n)`).
* **Use Case:** Matching brackets (`stack`), FIFO processing (`queue`), tracking unique elements (`set`).

**Blueprints:**
1. **`stack-top-pop` (`T1`)** — Pool: `{ st: ["st", "stk"], x: ["x", "c", "val"], type: ["int", "char"] }` (matched: `x`/`val`→`int`, `c`→`char`)
   * **Prompt:** `Read the top of stack {{st}} into {{type}} {{x}} and pop it.`
   * **Chunks:** `["{{type}} {{x}} = ", "{{st}}.top(); ", "{{st}}.pop();"]`
2. **`queue-front-pop` (`T1`)** — Pool: `{ q: ["q", "line"], u: ["u", "cur", "x"] }`
   * **Prompt:** `Read the front of queue<int> {{q}} into int {{u}} and pop it.`
   * **Chunks:** `["int {{u}} = ", "{{q}}.front(); ", "{{q}}.pop();"]`
3. **`set-insert-count` (`T1`)** — Pool: `{ s: ["s", "st", "seen"], x: ["x", "val", "nums[i]"] }`
   * **Prompt:** `Insert {{x}} into set {{s}}.`
   * **Chunks:** `["{{s}}.insert(", "{{x}});"]`
4. **`set-check-count` (`T2`)** — Pool: `{ s: ["s", "st", "seen"], x: ["x", "target", "val"] }`
   * **Prompt:** `Write an if-header checking if {{x}} exists in set {{s}} using count().`
   * **Chunks:** `["if ({{s}}.count(", "{{x}}))"]`
5. **`set-find-check` (`T3`)** — Uses `EXIST_FLIPS` × Pool: `{ s: ["s", "st", "seen"], x: ["x", "val", "target"] }`
   * **Prompt:** `Write an if-header checking if {{x}} {{stateWord}} set {{s}} using find().`
   * **Chunks:** `["if ({{s}}.find({{x}}) ", "{{op}} ", "{{s}}.end())"]`

---

### Subtopic 1.5: Priority Queues & Pair Heaps (`stl-pq`)

**Flashcard:**
* **Syntax:** `priority_queue<int> pq;` (max-heap) | `priority_queue<int, vector<int>, greater<int>> minPq;`
* **Gotcha / Complexity:** Default `priority_queue` is a **max-heap** (`.top()` = largest). For `priority_queue<pair<int, int>>`, it orders by `.first` (largest first), then `.second`.
* **Use Case:** Kth Largest element, repeatedly picking max/min item, `(score, index)` priority queues.

**Blueprints:**
1. **`pq-max-decl` (`T1`)** — Pool: `{ pq: ["pq", "maxHeap", "h"], type: ["int", "pair<int, int>"] }`
   * **Prompt:** `Declare a max-heap priority_queue named {{pq}} storing {{type}}.`
   * **Chunks:** `["priority_queue<{{type}}> ", "{{pq}};"]`
2. **`pq-top-pop` (`T1`)** — Pool: `{ pq: ["pq", "h"], x: ["x", "mx", "topVal"] }`
   * **Prompt:** `Read the top of int priority_queue {{pq}} into int {{x}} and pop it.`
   * **Chunks:** `["int {{x}} = ", "{{pq}}.top(); ", "{{pq}}.pop();"]`
3. **`pq-pair-push` (`T2`)** — Pool: `{ pq: ["pq", "h"], a: ["val", "score", "a[i]"], b: ["i", "idx", "id"] }`
   * **Prompt:** `Push pair {{{a}}, {{b}}} into priority_queue<pair<int, int>> {{pq}}.`
   * **Chunks:** `["{{pq}}.push(", "{{{a}}, {{b}}});"]`
4. **`pq-pair-top-field` (`T2`)** — Pool: `{ pq: ["pq", "h"], field: ["first", "second"], var: ["val", "idx"] }` (matched: `first`→`val`, `second`→`idx`)
   * **Prompt:** `Read .{{field}} of the top pair in {{pq}} into int {{var}}.`
   * **Chunks:** `["int {{var}} = ", "{{pq}}.top().{{field}};"]`
5. **`pq-min-decl` (`T3`)** — Pool: `{ pq: ["minPq", "pq", "h"], type: ["int", "pair<int, int>"] }`
   * **Prompt:** `Declare a min-heap priority_queue named {{pq}} storing {{type}}.`
   * **Chunks:** `["priority_queue<{{type}}, ", "vector<{{type}}>, ", "greater<{{type}}>> ", "{{pq}};"]`

---

### Topic 1 Boss Tasks

#### Light Boss (2–3 lines)
1. **`boss-stl-light-1`**
   * **Prompt:** `Declare a vector<pair<int, int>> vp, push {nums[i], i}, and read the last pair's .first into int x.`
   * **Target:**
     ```cpp
     vector<pair<int, int>> vp;
     vp.push_back({nums[i], i});
     int x = vp.back().first;
     ```
   * **Chunks:** `["vector<pair<int, int>> vp;\n", "vp.push_back({nums[i], i});\n", "int x = vp.back().first;"]`

2. **`boss-stl-light-2`**
   * **Prompt:** `Declare an n x m 2D int vector g filled with 0 and store its column count in int cols.`
   * **Target:**
     ```cpp
     vector<vector<int>> g(n, vector<int>(m, 0));
     int cols = g[0].size();
     ```
   * **Chunks:** `["vector<vector<int>> g(n, vector<int>(m, 0));\n", "int cols = g[0].size();"]`

#### Hard Boss (5–7 lines)
1. **`boss-stl-hard-1`**
   * **Prompt:** `Build a vector<pair<int, int>> vp of {nums[i], i} for all i in 0..n-1, then push every pair into max-heap pq.`
   * **Target:**
     ```cpp
     vector<pair<int, int>> vp;
     for (int i = 0; i < n; i++) {
         vp.push_back({nums[i], i});
     }
     priority_queue<pair<int, int>> pq;
     for (int i = 0; i < n; i++) pq.push(vp[i]);
     ```
   * **Chunks:** `["vector<pair<int, int>> vp;\n", "for (int i = 0; i < n; i++) {\n", "vp.push_back({nums[i], i});\n", "}\n", "priority_queue<pair<int, int>> pq;\n", "for (int i = 0; i < n; i++) pq.push(vp[i]);"]`

2. **`boss-stl-hard-2`**
   * **Prompt:** `Use a min-heap priority_queue<int> pq to keep only the k largest elements while looping over vector nums, then store the kth largest in int ans.`
   * **Target:**
     ```cpp
     priority_queue<int, vector<int>, greater<int>> pq;
     for (int x : nums) {
         pq.push(x);
         if ((int)pq.size() > k) pq.pop();
     }
     int ans = pq.top();
     ```
   * **Chunks:** `["priority_queue<int, vector<int>, greater<int>> pq;\n", "for (int x : nums) {\n", "pq.push(x);\n", "if ((int)pq.size() > k) pq.pop();\n", "}\n", "int ans = pq.top();"]`

---

## Topic 2: Core Sorting & STL Sort
* **ID:** `cpp-sorting`
* **Band:** `1`
* **File:** `js/curriculum/topics/02_sorting.js`

---

### Subtopic 2.1: Selection Sort (`sort-selection`)

**Flashcard:**
* **Syntax:** `int minIdx = i; for (int j = i + 1; j < n; j++) if (a[j] < a[minIdx]) minIdx = j; swap(a[i], a[minIdx]);`
* **Gotcha / Complexity:** Always `O(n^2)` time, `O(1)` space. Inner loop starts at `i + 1`; swap happens **once** after the inner loop finishes.
* **Use Case:** Minimum swaps (`<= n - 1`), understanding in-place selection.

**Blueprints:**
1. **`sel-outer-loop` (`T1`)** — Pool: `{ i: ["i", "pos"], n: ["n", "(int)a.size()"] }`
   * **Prompt:** `Write the outer for-loop header of Selection Sort from {{i}} = 0 up to {{n}} - 1.`
   * **Chunks:** `["for (int {{i}} = 0; {{i}} < {{n}} - 1; {{i}}++)"]`
2. **`sel-min-check` (`T1`)** — Pool: `{ a: ["a", "nums", "arr"], m: ["minIdx", "mn"] }`
   * **Prompt:** `Inside Selection Sort's inner loop, update {{m}} = j if {{a}}[j] is smaller than {{a}}[{{m}}].`
   * **Chunks:** `["if ({{a}}[j] < {{a}}[{{m}}]) ", "{{m}} = j;"]`
3. **`sel-swap` (`T2`)** — Pool: `{ a: ["a", "nums", "arr"], m: ["minIdx", "mn"] }`
   * **Prompt:** `After finding {{m}} in Selection Sort, place it at index i via swap.`
   * **Chunks:** `["swap({{a}}[i], ", "{{a}}[{{m}}]);"]`
4. **`sel-inner-loop` (`T2`)** — Pool: `{ n: ["n", "(int)a.size()"] }`
   * **Prompt:** `Write the Selection Sort inner loop header scanning j from i + 1 to {{n}} - 1.`
   * **Chunks:** `["for (int j = i + 1; j < {{n}}; j++)"]`

---

### Subtopic 2.2: Bubble Sort (`sort-bubble`)

**Flashcard:**
* **Syntax:** `if (a[j] > a[j + 1]) { swap(a[j], a[j + 1]); swapped = true; }`
* **Gotcha / Complexity:** `O(n^2)` worst, **`O(n)` best** when using the `swapped` early-exit flag! Inner loop stops at `j < n - 1 - i` so `j + 1` never goes out of bounds.
* **Use Case:** Detecting nearly-sorted arrays, adjacent-swap sorting.

**Blueprints:**
1. **`bub-adj-swap` (`T1`)** — Pool: `{ a: ["a", "nums", "arr"] }`
   * **Prompt:** `In Bubble Sort, swap adjacent elements {{a}}[j] and {{a}}[j + 1] if they are out of ascending order.`
   * **Chunks:** `["if ({{a}}[j] > {{a}}[j + 1]) ", "swap({{a}}[j], {{a}}[j + 1]);"]`
2. **`bub-inner-bound` (`T2`)** — Pool: `{ n: ["n", "(int)a.size()"] }`
   * **Prompt:** `Write the Bubble Sort inner loop header for pass i so j + 1 stays within the unsorted prefix of size {{n}}.`
   * **Chunks:** `["for (int j = 0; j < {{n}} - 1 - i; j++)"]`
3. **`bub-early-exit` (`T2`)** — Pool: `{ f: ["swapped", "didSwap"] }`
   * **Prompt:** `Break out of Bubble Sort early if no swaps happened during the current pass (flag {{f}}).`
   * **Chunks:** `["if (!{{f}}) ", "break;"]`
4. **`bub-swap-flag` (`T3`)** — Pool: `{ a: ["a", "nums"], f: ["swapped", "didSwap"] }`
   * **Prompt:** `Swap {{a}}[j] and {{a}}[j + 1] when {{a}}[j] > {{a}}[j + 1] and set {{f}} = true.`
   * **Chunks:** `["if ({{a}}[j] > {{a}}[j + 1]) ", "{ swap({{a}}[j], {{a}}[j + 1]); {{f}} = true; }"]`

---

### Subtopic 2.3: Insertion Sort (`sort-insertion`)

**Flashcard:**
* **Syntax:** `int key = a[i], j = i - 1; while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; } a[j + 1] = key;`
* **Gotcha / Complexity:** `O(n^2)` worst, `O(n)` on already-sorted arrays. Check `j >= 0` BEFORE `a[j] > key`! Place `key` at `a[j + 1]` after the loop.
* **Use Case:** Small arrays, online insertion into a sorted prefix.

**Blueprints:**
1. **`ins-init` (`T1`)** — Pool: `{ a: ["a", "nums", "arr"], k: ["key", "cur"] }`
   * **Prompt:** `Save {{a}}[i] into int {{k}} and initialize j = i - 1 for Insertion Sort.`
   * **Chunks:** `["int {{k}} = {{a}}[i], ", "j = i - 1;"]`
2. **`ins-shift-while` (`T2`)** — Pool: `{ a: ["a", "nums", "arr"], k: ["key", "cur"] }`
   * **Prompt:** `Write the Insertion Sort while-header shifting elements larger than {{k}} to the right while j >= 0.`
   * **Chunks:** `["while (j >= 0 && ", "{{a}}[j] > {{k}})"]`
3. **`ins-shift-body` (`T1`)** — Pool: `{ a: ["a", "nums", "arr"] }`
   * **Prompt:** `Inside Insertion Sort's while loop, shift {{a}}[j] one position right and decrement j.`
   * **Chunks:** `["{{a}}[j + 1] = {{a}}[j]; ", "j--;"]`
4. **`ins-place-key` (`T2`)** — Pool: `{ a: ["a", "nums", "arr"], k: ["key", "cur"] }`
   * **Prompt:** `After the Insertion Sort while loop ends, write {{k}} into its final sorted slot.`
   * **Chunks:** `["{{a}}[j + 1] = ", "{{k}};"]`

---

### Subtopic 2.4: Merge Sort (`sort-merge`)

**Flashcard:**
* **Syntax:** `while (i <= mid && j <= r) temp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);`
* **Gotcha / Complexity:** Guaranteed `O(n log n)` time, `O(n)` extra space, **stable** (because of `<=`). Remember to copy `temp[k]` back to `a[l + k]`!
* **Use Case:** Stable `O(n log n)` sorting, merging two sorted halves.

**Blueprints:**
1. **`merge-while-hdr` (`T1`)** — Pool: `{ m: ["mid", "m"], r: ["r", "high"] }` (matched: `mid`/`r`, `m`/`high`)
   * **Prompt:** `Write the merge while-header running while left pointer i <= {{m}} and right pointer j <= {{r}}.`
   * **Chunks:** `["while (i <= {{m}} && ", "j <= {{r}})"]`
2. **`merge-pick-smaller` (`T2`)** — Pool: `{ a: ["a", "nums"], t: ["temp", "buf"] }`
   * **Prompt:** `Push the smaller of {{a}}[i] or {{a}}[j] (preferring left on ties) into {{t}} and advance its pointer.`
   * **Chunks:** `["if ({{a}}[i] <= {{a}}[j]) {{t}}.push_back({{a}}[i++]); ", "else {{t}}.push_back({{a}}[j++]);"]`
3. **`merge-copy-back` (`T2`)** — Pool: `{ a: ["a", "nums"], t: ["temp", "buf"], l: ["l", "low"] }`
   * **Prompt:** `Copy all elements of {{t}} back into {{a}} starting at offset {{l}}.`
   * **Chunks:** `["for (int k = 0; k < (int){{t}}.size(); k++) ", "{{a}}[{{l}} + k] = {{t}}[k];"]`
4. **`merge-rec-base` (`T3`)** — Pool: `{ l: ["l", "low"], r: ["r", "high"] }` (matched)
   * **Prompt:** `Write the Merge Sort base case returning when range [{{l}}, {{r}}] has 0 or 1 elements.`
   * **Chunks:** `["if ({{l}} >= {{r}}) ", "return;"]`
5. **`merge-rec-calls` (`T3`)** — Pool: `{ fn: ["mergeSort", "ms"], a: ["a", "nums"] }`
   * **Prompt:** `Write the two recursive Merge Sort calls for [l, mid] and [mid + 1, r] on {{a}}.`
   * **Chunks:** `["{{fn}}({{a}}, l, mid); ", "{{fn}}({{a}}, mid + 1, r);"]`

---

### Subtopic 2.5: Quick Sort (`sort-quick`)

**Flashcard:**
* **Syntax:** `int pivot = a[r], i = l; for (int j = l; j < r; j++) if (a[j] <= pivot) swap(a[i++], a[j]); swap(a[i], a[r]);`
* **Gotcha / Complexity:** `O(n log n)` avg, `O(1)` extra space (in-place). After the partition loop, `i` is the pivot's final index — swap `a[i]` with `a[r]` and return `i`.
* **Use Case:** Fast in-place sorting, partitioning around a pivot.

**Blueprints:**
1. **`qsort-pivot-init` (`T1`)** — Pool: `{ a: ["a", "nums"], l: ["l", "low"], r: ["r", "high"] }` (matched)
   * **Prompt:** `Choose {{a}}[{{r}}] as int pivot and initialize partition index i = {{l}}.`
   * **Chunks:** `["int pivot = {{a}}[{{r}}], ", "i = {{l}};"]`
2. **`qsort-part-swap` (`T2`)** — Pool: `{ a: ["a", "nums", "arr"], p: ["pivot", "p"] }`
   * **Prompt:** `Inside Lomuto partition, if {{a}}[j] <= {{p}}, swap {{a}}[i++] with {{a}}[j].`
   * **Chunks:** `["if ({{a}}[j] <= {{p}}) ", "swap({{a}}[i++], {{a}}[j]);"]`
3. **`qsort-pivot-place` (`T2`)** — Pool: `{ a: ["a", "nums"], r: ["r", "high"] }`
   * **Prompt:** `Place the pivot at its final index i by swapping {{a}}[i] with {{a}}[{{r}}], then return i.`
   * **Chunks:** `["swap({{a}}[i], {{a}}[{{r}}]); ", "return i;"]`
4. **`qsort-rec-calls` (`T3`)** — Pool: `{ fn: ["quickSort", "qs"], a: ["a", "nums"], p: ["p", "pi"] }`
   * **Prompt:** `Write the two recursive Quick Sort calls around pivot index {{p}} on {{a}}.`
   * **Chunks:** `["{{fn}}({{a}}, l, {{p}} - 1); ", "{{fn}}({{a}}, {{p}} + 1, r);"]`

---

### Subtopic 2.6: STL `sort` & Helpers (`sort-stl`)

**Flashcard:**
* **Syntax:** `sort(v.begin(), v.end());` | `sort(v.begin(), v.end(), greater<int>());` | `reverse(v.begin(), v.end());`
* **Gotcha / Complexity:** `sort` on `vector<pair<int, int>>` automatically sorts by `.first`, then `.second`. Lambda comparators MUST use `<` or `>` (never `<=`).
* **Use Case:** Everyday sorting in `O(n log n)`, descending sort, sorting pairs/intervals.

**Blueprints:**
1. **`stl-sort-asc` (`T1`)** — Pool: `{ v: ["v", "nums", "arr", "vp"] }`
   * **Prompt:** `Sort vector {{v}} in ascending order using STL sort.`
   * **Chunks:** `["sort(", "{{v}}.begin(), ", "{{v}}.end());"]`
2. **`stl-reverse` (`T1`)** — Pool: `{ v: ["v", "nums", "s"] }`
   * **Prompt:** `Reverse all elements of {{v}} in-place using STL reverse.`
   * **Chunks:** `["reverse(", "{{v}}.begin(), ", "{{v}}.end());"]`
3. **`stl-sort-desc` (`T2`)** — Pool: `{ v: ["v", "nums", "scores"] }`
   * **Prompt:** `Sort vector<int> {{v}} in descending order using greater<int>().`
   * **Chunks:** `["sort({{v}}.begin(), ", "{{v}}.end(), ", "greater<int>());"]`
4. **`stl-max-min-elem` (`T2`)** — Pool: `{ fn: ["max_element", "min_element"], var: ["mx", "mn"], word: ["maximum", "minimum"] }` (matched) × `{ v: ["v", "nums", "a"] }`
   * **Prompt:** `Store the {{word}} value in non-empty vector<int> {{v}} into int {{var}}.`
   * **Chunks:** `["int {{var}} = ", "*{{fn}}({{v}}.begin(), ", "{{v}}.end());"]`
5. **`stl-lambda-pair` (`T3`)** — Uses `ORDER_FLIPS` × Pool: `{ vp: ["vp", "intervals", "items"], field: ["first", "second"] }`
   * **Prompt:** `Sort vector<pair<int, int>> {{vp}} by .{{field}} in {{dirWord}} order using a lambda.`
   * **Chunks:** `["sort({{vp}}.begin(), {{vp}}.end(), ", "[](pair<int, int>& a, pair<int, int>& b){ ", "return a.{{field}} {{op}} b.{{field}}; ", "});"]`

---

### Topic 2 Boss Tasks

#### Light Boss (2–3 lines)
1. **`boss-sort-light-1` (Insertion Sort shift)**
   * **Prompt:** `Write the Insertion Sort inner shift and placement for index i on array a (save key, shift larger elements right, place key).`
   * **Target:**
     ```cpp
     int key = a[i], j = i - 1;
     while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }
     a[j + 1] = key;
     ```
   * **Chunks:** `["int key = a[i], j = i - 1;\n", "while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }\n", "a[j + 1] = key;"]`

2. **`boss-sort-light-2` (Selection Sort pass)**
   * **Prompt:** `Write one Selection Sort pass for index i on array a of size n: find minIdx in [i + 1, n - 1] and swap with a[i].`
   * **Target:**
     ```cpp
     int minIdx = i;
     for (int j = i + 1; j < n; j++) if (a[j] < a[minIdx]) minIdx = j;
     swap(a[i], a[minIdx]);
     ```
   * **Chunks:** `["int minIdx = i;\n", "for (int j = i + 1; j < n; j++) ", "if (a[j] < a[minIdx]) minIdx = j;\n", "swap(a[i], a[minIdx]);"]`

#### Hard Boss (5–7 lines)
1. **`boss-sort-hard-1` (Quick Sort Lomuto Partition)**
   * **Prompt:** `Write the complete Lomuto partition body for a[l..r]: pick a[r] as pivot, move elements <= pivot to the front, place pivot, and return its index.`
   * **Target:**
     ```cpp
     int pivot = a[r], i = l;
     for (int j = l; j < r; j++) {
         if (a[j] <= pivot) swap(a[i++], a[j]);
     }
     swap(a[i], a[r]);
     return i;
     ```
   * **Chunks:** `["int pivot = a[r], i = l;\n", "for (int j = l; j < r; j++) {\n", "if (a[j] <= pivot) swap(a[i++], a[j]);\n", "}\n", "swap(a[i], a[r]);\n", "return i;"]`

2. **`boss-sort-hard-2` (Merge Two Halves)**
   * **Prompt:** `Merge sorted halves a[l..mid] and a[mid+1..r] into vector<int> temp, drain both halves, and copy temp back into a starting at l.`
   * **Target:**
     ```cpp
     vector<int> temp;
     int i = l, j = mid + 1;
     while (i <= mid && j <= r) temp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
     while (i <= mid) temp.push_back(a[i++]);
     while (j <= r) temp.push_back(a[j++]);
     for (int k = 0; k < (int)temp.size(); k++) a[l + k] = temp[k];
     ```
   * **Chunks:** `["vector<int> temp;\n", "int i = l, j = mid + 1;\n", "while (i <= mid && j <= r) ", "temp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);\n", "while (i <= mid) temp.push_back(a[i++]);\n", "while (j <= r) temp.push_back(a[j++]);\n", "for (int k = 0; k < (int)temp.size(); k++) a[l + k] = temp[k];"]`

---

## Topic 3: Arrays (Core Concepts)
* **ID:** `cpp-arrays`
* **Band:** `1`
* **File:** `js/curriculum/topics/03_arrays.js`

---

### Subtopic 3.1: Single-Pass Scans & Extremes (`arr-scans`)

**Flashcard:**
* **Syntax:** `mn = min(mn, x); best = max(best, x - mn);` | `cur = (x == 1) ? cur + 1 : 0;`
* **Gotcha / Complexity:** Always initialize `mx = a[0]` (or `INT_MIN`) instead of `0` so negative numbers work.
* **Use Case:** Max element, 2nd largest, max consecutive 1s, max difference `a[j] - a[i]` (`j > i`).

**Blueprints:**
1. **`arr-update-mx` (`T1`)** — Pool: `{ mx: ["mx", "best"], x: ["a[i]", "x", "nums[i]"] }`
   * **Prompt:** `Update running maximum {{mx}} with current value {{x}}.`
   * **Chunks:** `["{{mx}} = max({{mx}}, ", "{{x}});"]`
2. **`arr-ones-streak` (`T1`)** — Pool: `{ cur: ["cur", "streak"], best: ["best", "mx"], x: ["x", "a[i]"] }`
   * **Prompt:** `If {{x}} == 1 increment {{cur}} and update {{best}}, else reset {{cur}} to 0.`
   * **Chunks:** `["if ({{x}} == 1) { {{cur}}++; {{best}} = max({{best}}, {{cur}}); } ", "else {{cur}} = 0;"]`
3. **`arr-max-diff` (`T2`)** — Pool: `{ mn: ["mn", "minVal"], best: ["best", "ans"], x: ["x", "a[i]"] }`
   * **Prompt:** `Track running minimum {{mn}} and maximum difference ({{x}} - {{mn}}) in {{best}}.`
   * **Chunks:** `["{{mn}} = min({{mn}}, {{x}}); ", "{{best}} = max({{best}}, {{x}} - {{mn}});"]`
4. **`arr-second-max` (`T3`)** — Pool: `{ f: ["first", "mx1"], s: ["second", "mx2"], x: ["x", "a[i]"] }`
   * **Prompt:** `Update distinct second largest {{s}} when {{x}} is strictly between {{s}} and {{f}}.`
   * **Chunks:** `["else if ({{x}} > {{s}} && ", "{{x}} < {{f}}) ", "{{s}} = {{x}};"]`

---

### Subtopic 3.2: In-Place Array Edits (`arr-edits`)

**Flashcard:**
* **Syntax:** `if (a[i] < a[i - 1]) return false;` | `reverse(a.begin(), a.end());`
* **Gotcha / Complexity:** Always reduce rotation shift with `k %= n` before rotating! For carry-from-right (adding 1 to digit array), loop from `i = n - 1` down to `0`.
* **Use Case:** Check sorted array, rotate array by `k`, add 1 to digits array.

**Blueprints:**
1. **`arr-check-sorted` (`T1`)** — Pool: `{ a: ["a", "nums", "arr"] }`
   * **Prompt:** `Inside a loop starting at i = 1, return false if {{a}} breaks non-decreasing order.`
   * **Chunks:** `["if ({{a}}[i] < {{a}}[i - 1]) ", "return false;"]`
2. **`arr-mod-k` (`T1`)** — Pool: `{ k: ["k", "d"], n: ["n", "(int)a.size()"] }`
   * **Prompt:** `Normalize rotation shift {{k}} so it is strictly less than array size {{n}}.`
   * **Chunks:** `["{{k}} = {{k}} % {{n}};"]`
3. **`arr-plus-one-step` (`T2`)** — Pool: `{ d: ["d", "digits", "a"] }`
   * **Prompt:** `When adding 1 from the right: if {{d}}[i] < 9 increment it and return {{d}}, else set {{d}}[i] = 0.`
   * **Chunks:** `["if ({{d}}[i] < 9) { {{d}}[i]++; return {{d}}; } ", "{{d}}[i] = 0;"]`
4. **`arr-reverse-slice` (`T2`)** — Pool: `{ v: ["v", "nums", "a"], k: ["k", "d"] }`
   * **Prompt:** `Reverse the first {{k}} elements of vector {{v}} in-place.`
   * **Chunks:** `["reverse({{v}}.begin(), ", "{{v}}.begin() + {{k}});"]`

---

### Subtopic 3.3: Prefix Sum & Running Subarray Sum (`arr-prefix-kadane`)

**Flashcard:**
* **Syntax:** `pref[i + 1] = pref[i] + a[i];` | `cur = max(x, cur + x); best = max(best, cur);`
* **Gotcha / Complexity:** Size `n + 1` prefix array (`pref[0] = 0`) makes any `[l, r]` sum a single subtraction `pref[r + 1] - pref[l]`.
* **Use Case:** Range sum queries, pivot index (`leftSum == total - leftSum - a[i]`), maximum subarray sum (Kadane's).

**Blueprints:**
1. **`pref-build` (`T1`)** — Pool: `{ p: ["pref", "ps"], a: ["a", "nums"] }`
   * **Prompt:** `Compute 1-indexed prefix sum {{p}}[i + 1] from {{p}}[i] and {{a}}[i].`
   * **Chunks:** `["{{p}}[i + 1] = ", "{{p}}[i] + {{a}}[i];"]`
2. **`pref-range` (`T1`)** — Pool: `{ p: ["pref", "ps"], s: ["sum", "ans"] }`
   * **Prompt:** `Compute inclusive range sum [l, r] from 1-indexed prefix array {{p}} into int {{s}}.`
   * **Chunks:** `["int {{s}} = ", "{{p}}[r + 1] - {{p}}[l];"]`
3. **`arr-pivot-check` (`T2`)** — Pool: `{ a: ["a", "nums"], l: ["leftSum", "ls"], t: ["total", "sum"] }`
   * **Prompt:** `Return i if {{l}} equals the sum of elements strictly to the right of {{a}}[i] (given {{t}}).`
   * **Chunks:** `["if ({{l}} == {{t}} - {{l}} - {{a}}[i]) ", "return i;"]`
4. **`kadane-step` (`T3`)** — Pool: `{ cur: ["cur", "sum"], best: ["best", "mx"], x: ["x", "a[i]"] }`
   * **Prompt:** `Write Kadane's step updating running subarray sum {{cur}} and global max {{best}} for element {{x}}.`
   * **Chunks:** `["{{cur}} = max({{x}}, {{cur}} + {{x}}); ", "{{best}} = max({{best}}, {{cur}});"]`

---

### Subtopic 3.4: 2D Matrix Basics (`arr-matrix`)

**Flashcard:**
* **Syntax:** `swap(mat[i][j], mat[j][i]);` | `int sum = mat[i][i] + mat[i][n - 1 - i];`
* **Gotcha / Complexity:** Transpose inner loop starts at `j = i + 1` (if `j = 0`, you swap twice and undo it!). Secondary diagonal index is `(i, n - 1 - i)`.
* **Use Case:** Row/column sums, diagonal sums, transpose, 90° rotation.

**Blueprints:**
1. **`mat-diag-main` (`T1`)** — Pool: `{ m: ["mat", "g"], s: ["sum", "ans"] }`
   * **Prompt:** `Add the main diagonal element at row i of square matrix {{m}} into {{s}}.`
   * **Chunks:** `["{{s}} += ", "{{m}}[i][i];"]`
2. **`mat-diag-anti` (`T1`)** — Pool: `{ m: ["mat", "g"], s: ["sum", "ans"], n: ["n", "cols"] }`
   * **Prompt:** `Add the secondary diagonal element at row i of {{n}} x {{n}} matrix {{m}} into {{s}}.`
   * **Chunks:** `["{{s}} += ", "{{m}}[i][{{n}} - 1 - i];"]`
3. **`mat-transpose-swap` (`T2`)** — Pool: `{ m: ["mat", "g", "grid"] }`
   * **Prompt:** `Swap symmetric elements across the main diagonal of matrix {{m}} at (i, j).`
   * **Chunks:** `["swap({{m}}[i][j], ", "{{m}}[j][i]);"]`
4. **`mat-reverse-rows` (`T3`)** — Pool: `{ m: ["mat", "g", "grid"] }`
   * **Prompt:** `Reverse every row of 2D vector {{m}} in-place using an index loop.`
   * **Chunks:** `["for (int i = 0; i < (int){{m}}.size(); i++) ", "reverse({{m}}[i].begin(), {{m}}[i].end());"]`

---

### Topic 3 Boss Tasks

#### Light Boss (2–3 lines)
1. **`boss-arr-light-1`**
   * **Prompt:** `Right-rotate vector nums by k positions (assume k %= n is done) using 3 reverse() calls.`
   * **Target:**
     ```cpp
     reverse(nums.begin(), nums.end());
     reverse(nums.begin(), nums.begin() + k);
     reverse(nums.begin() + k, nums.end());
     ```
   * **Chunks:** `["reverse(nums.begin(), nums.end());\n", "reverse(nums.begin(), nums.begin() + k);\n", "reverse(nums.begin() + k, nums.end());"]`

2. **`boss-arr-light-2`**
   * **Prompt:** `Build 1-indexed prefix sum vector pref of size n + 1 from vector a of size n.`
   * **Target:**
     ```cpp
     vector<int> pref(n + 1, 0);
     for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + a[i];
     ```
   * **Chunks:** `["vector<int> pref(n + 1, 0);\n", "for (int i = 0; i < n; i++) ", "pref[i + 1] = pref[i] + a[i];"]`

#### Hard Boss (5–7 lines)
1. **`boss-arr-hard-1`**
   * **Prompt:** `Run Kadane's algorithm on non-empty vector nums: initialize cur = nums[0], best = nums[0], loop from i = 1 to n - 1, and return best.`
   * **Target:**
     ```cpp
     int cur = nums[0], best = nums[0];
     for (int i = 1; i < (int)nums.size(); i++) {
         cur = max(nums[i], cur + nums[i]);
         best = max(best, cur);
     }
     return best;
     ```
   * **Chunks:** `["int cur = nums[0], best = nums[0];\n", "for (int i = 1; i < (int)nums.size(); i++) {\n", "cur = max(nums[i], cur + nums[i]);\n", "best = max(best, cur);\n", "}\n", "return best;"]`

2. **`boss-arr-hard-2`**
   * **Prompt:** `Rotate an n x n matrix mat 90 degrees clockwise in-place: transpose upper triangle, then reverse every row.`
   * **Target:**
     ```cpp
     for (int i = 0; i < n; i++) {
         for (int j = i + 1; j < n; j++) {
             swap(mat[i][j], mat[j][i]);
         }
     }
     for (int i = 0; i < n; i++) reverse(mat[i].begin(), mat[i].end());
     ```
   * **Chunks:** `["for (int i = 0; i < n; i++) {\n", "for (int j = i + 1; j < n; j++) {\n", "swap(mat[i][j], mat[j][i]);\n", "}\n", "}\n", "for (int i = 0; i < n; i++) reverse(mat[i].begin(), mat[i].end());"]`

---

# BAND 2 — PATTERNS & STRINGS (Topics 4–5)

## Topic 4: Simple Two Pointers
* **ID:** `cpp-two-pointers`
* **Band:** `2`
* **File:** `js/curriculum/topics/04_two_pointers.js`

---

### Subtopic 4.1: Read / Write Pointer (`tp-read-write`)

**Flashcard:**
* **Syntax:** `if (a[i] != 0) swap(a[w++], a[i]);` | `if (a[i] != a[w - 1]) a[w++] = a[i];`
* **Gotcha / Complexity:** `O(n)` time, `O(1)` space. `i` scans every element; `w` only advances when a valid element is kept.
* **Use Case:** Move zeroes to end, remove target value in-place, deduplicate sorted array.

**Blueprints:**
1. **`tp-move-zeroes` (`T1`)** — Pool: `{ a: ["a", "nums"], w: ["w", "j", "pos"] }`
   * **Prompt:** `If {{a}}[i] is non-zero, swap it to write-index {{w}} and increment {{w}}.`
   * **Chunks:** `["if ({{a}}[i] != 0) ", "swap({{a}}[{{w}}++], {{a}}[i]);"]`
2. **`tp-remove-val` (`T1`)** — Pool: `{ a: ["a", "nums"], w: ["w", "k"], val: ["val", "target"] }`
   * **Prompt:** `Keep {{a}}[i] at write-index {{w}}++ only if {{a}}[i] is not equal to {{val}}.`
   * **Chunks:** `["if ({{a}}[i] != {{val}}) ", "{{a}}[{{w}}++] = {{a}}[i];"]`
3. **`tp-dedup-sorted` (`T2`)** — Pool: `{ a: ["a", "nums"], w: ["w", "k"] }`
   * **Prompt:** `In a sorted array {{a}}, write {{a}}[i] to {{a}}[{{w}}++] only if it differs from {{a}}[{{w}} - 1].`
   * **Chunks:** `["if ({{a}}[i] != {{a}}[{{w}} - 1]) ", "{{a}}[{{w}}++] = {{a}}[i];"]`
4. **`tp-keep-at-most-2` (`T3`)** — Pool: `{ a: ["a", "nums"], w: ["w", "k"] }`
   * **Prompt:** `In a sorted array {{a}}, keep at most 2 duplicates by writing {{a}}[i] when {{w}} < 2 or {{a}}[i] != {{a}}[{{w}} - 2].`
   * **Chunks:** `["if ({{w}} < 2 || {{a}}[i] != {{a}}[{{w}} - 2]) ", "{{a}}[{{w}}++] = {{a}}[i];"]`

---

### Subtopic 4.2: Opposite-Ends Pointers (`tp-opposite`)

**Flashcard:**
* **Syntax:** `int l = 0, r = n - 1; while (l < r) { ... }`
* **Gotcha / Complexity:** In sorted pair sum, if `a[l] + a[r] < target` move `l++`, else `r--`. In container area, always move the **shorter** wall inward!
* **Use Case:** Reverse array, sorted Two Sum, Container With Most Water.

**Blueprints:**
1. **`tp-opp-init` (`T1`)** — Pool: `{ l: ["l", "left"], r: ["r", "right"], n: ["n", "(int)a.size()"] }` (matched: `l`/`r`, `left`/`right`)
   * **Prompt:** `Initialize opposite-end pointers {{l}} = 0 and {{r}} = {{n}} - 1.`
   * **Chunks:** `["int {{l}} = 0, ", "{{r}} = {{n}} - 1;"]`
2. **`tp-opp-reverse` (`T1`)** — Pool: `{ a: ["a", "nums", "s"] }`
   * **Prompt:** `Swap {{a}}[l] and {{a}}[r] and move both pointers inward in one line.`
   * **Chunks:** `["swap({{a}}[l++], ", "{{a}}[r--]);"]`
3. **`tp-sorted-pair` (`T2`)** — Pool: `{ s: ["sum", "cur"], t: ["target", "k"] }`
   * **Prompt:** `Given sorted pair sum {{s}} = a[l] + a[r], move l right if {{s}} < {{t}}, else move r left.`
   * **Chunks:** `["if ({{s}} < {{t}}) l++; ", "else r--;"]`
4. **`tp-water-area` (`T3`)** — Pool: `{ h: ["h", "height"], best: ["best", "ans"] }`
   * **Prompt:** `Update {{best}} with container area (r - l) * min({{h}}[l], {{h}}[r]) and advance the shorter side.`
   * **Chunks:** `["{{best}} = max({{best}}, (r - l) * min({{h}}[l], {{h}}[r])); ", "if ({{h}}[l] < {{h}}[r]) l++; else r--;"]`

---

### Subtopic 4.3: Two-Array Merge & Intersection (`tp-two-arrays`)

**Flashcard:**
* **Syntax:** `while (i < n && j < m) { if (a[i] <= b[j]) res.push_back(a[i++]); else res.push_back(b[j++]); }`
* **Gotcha / Complexity:** Always drain remaining elements from both arrays after the `&&` loop! Merging in-place into `a` (with trailing zeros) works from the **back** (`k = m + n - 1`).
* **Use Case:** Merge two sorted arrays, sorted array intersection, squares of sorted array.

**Blueprints:**
1. **`tp-two-while` (`T1`)** — Pool: `{ n: ["n", "(int)a.size()"], m: ["m", "(int)b.size()"] }` (matched)
   * **Prompt:** `Write the while-header advancing through two arrays while i < {{n}} and j < {{m}}.`
   * **Chunks:** `["while (i < {{n}} && ", "j < {{m}})"]`
2. **`tp-merge-step` (`T2`)** — Pool: `{ a: ["a", "v1"], b: ["b", "v2"], r: ["res", "out"] }`
   * **Prompt:** `Append the smaller of {{a}}[i] or {{b}}[j] to {{r}} and increment that pointer.`
   * **Chunks:** `["if ({{a}}[i] <= {{b}}[j]) {{r}}.push_back({{a}}[i++]); ", "else {{r}}.push_back({{b}}[j++]);"]`
3. **`tp-intersect-step` (`T2`)** — Pool: `{ a: ["a", "v1"], b: ["b", "v2"], r: ["res", "ans"] }`
   * **Prompt:** `When {{a}}[i] == {{b}}[j] in sorted intersection, push {{a}}[i] to {{r}} and advance both i and j.`
   * **Chunks:** `["if ({{a}}[i] == {{b}}[j]) ", "{ {{r}}.push_back({{a}}[i]); i++; j++; }"]`
4. **`tp-merge-back` (`T3`)** — Pool: `{ a: ["a", "nums1"], b: ["b", "nums2"] }`
   * **Prompt:** `Merging from the back into {{a}}[k--], place the larger of {{a}}[i] or {{b}}[j] and decrement its pointer.`
   * **Chunks:** `["{{a}}[k--] = ({{a}}[i] > {{b}}[j]) ? ", "{{a}}[i--] : {{b}}[j--];"]`

---

### Subtopic 4.4: Partition Pointers (`tp-partition`)

**Flashcard:**
* **Syntax:** `if (a[l] % 2 == 0) l++; else swap(a[l], a[r--]);`
* **Gotcha / Complexity:** When swapping with `r--` (or `high--` in 0/1/2 Dutch Flag), do **NOT** increment `l` / `mid` — the swapped-in element hasn't been checked yet!
* **Use Case:** Move evens before odds, sort 0s & 1s, sort 0s/1s/2s (Dutch National Flag).

**Blueprints:**
1. **`tp-even-odd` (`T1`)** — Pool: `{ a: ["a", "nums"] }`
   * **Prompt:** `Partition evens to the left: if {{a}}[l] is even advance l, else swap {{a}}[l] with {{a}}[r--].`
   * **Chunks:** `["if ({{a}}[l] % 2 == 0) l++; ", "else swap({{a}}[l], {{a}}[r--]);"]`
2. **`tp-zero-one` (`T2`)** — Pool: `{ a: ["a", "nums"] }`
   * **Prompt:** `Sort binary array {{a}} (0s and 1s): if {{a}}[l] == 0 advance l, else swap {{a}}[l] with {{a}}[r--].`
   * **Chunks:** `["if ({{a}}[l] == 0) l++; ", "else swap({{a}}[l], {{a}}[r--]);"]`
3. **`tp-dnf-zero` (`T2`)** — Pool: `{ a: ["a", "nums"] }`
   * **Prompt:** `In 3-pointer 0/1/2 sort, handle {{a}}[mid] == 0 by swapping with low++ and advancing mid++.`
   * **Chunks:** `["if ({{a}}[mid] == 0) ", "swap({{a}}[low++], {{a}}[mid++]);"]`
4. **`tp-dnf-two` (`T3`)** — Pool: `{ a: ["a", "nums"] }`
   * **Prompt:** `In 3-pointer 0/1/2 sort, handle {{a}}[mid] == 2 by swapping with high-- (do NOT increment mid).`
   * **Chunks:** `["else if ({{a}}[mid] == 2) ", "swap({{a}}[mid], {{a}}[high--]);"]`

---

### Topic 4 Boss Tasks

#### Light Boss (2–3 lines)
1. **`boss-tp-light-1`**
   * **Prompt:** `Move all zeroes in vector nums to the end in-place using a read/write pointer w.`
   * **Target:**
     ```cpp
     int w = 0;
     for (int i = 0; i < (int)nums.size(); i++) {
         if (nums[i] != 0) swap(nums[w++], nums[i]);
     }
     ```
   * **Chunks:** `["int w = 0;\n", "for (int i = 0; i < (int)nums.size(); i++) {\n", "if (nums[i] != 0) swap(nums[w++], nums[i]);\n", "}"]`

2. **`boss-tp-light-2`**
   * **Prompt:** `Reverse vector a of size n in-place using opposite-end pointers l and r.`
   * **Target:**
     ```cpp
     int l = 0, r = n - 1;
     while (l < r) swap(a[l++], a[r--]);
     ```
   * **Chunks:** `["int l = 0, r = n - 1;\n", "while (l < r) ", "swap(a[l++], a[r--]);"]`

#### Hard Boss (5–7 lines)
1. **`boss-tp-hard-1`**
   * **Prompt:** `Find 0-based indices {l, r} of two numbers in sorted vector a summing to target (return {-1, -1} if none).`
   * **Target:**
     ```cpp
     int l = 0, r = (int)a.size() - 1;
     while (l < r) {
         int sum = a[l] + a[r];
         if (sum == target) return {l, r};
         if (sum < target) l++;
         else r--;
     }
     return {-1, -1};
     ```
   * **Chunks:** `["int l = 0, r = (int)a.size() - 1;\n", "while (l < r) {\n", "int sum = a[l] + a[r];\n", "if (sum == target) return {l, r};\n", "if (sum < target) l++;\n", "else r--;\n", "}\n", "return {-1, -1};"]`

2. **`boss-tp-hard-2`**
   * **Prompt:** `Sort vector a containing only 0s, 1s, and 2s in one pass using low, mid, high pointers.`
   * **Target:**
     ```cpp
     int low = 0, mid = 0, high = (int)a.size() - 1;
     while (mid <= high) {
         if (a[mid] == 0) swap(a[low++], a[mid++]);
         else if (a[mid] == 1) mid++;
         else swap(a[mid], a[high--]);
     }
     ```
   * **Chunks:** `["int low = 0, mid = 0, high = (int)a.size() - 1;\n", "while (mid <= high) {\n", "if (a[mid] == 0) swap(a[low++], a[mid++]);\n", "else if (a[mid] == 1) mid++;\n", "else swap(a[mid], a[high--]);\n", "}"]`

---

## Topic 5: Strings (Core Concepts)
* **ID:** `cpp-strings`
* **Band:** `2`
* **File:** `js/curriculum/topics/05_strings.js`

---

### Subtopic 5.1: Core String Ops (`str-core`)

**Flashcard:**
* **Syntax:** `s.push_back(c);` | `s.substr(i, len);` | `if (s.find(t) != string::npos)`
* **Gotcha / Complexity:** Second arg of `substr(pos, len)` is **length**, NOT end index! Use `s.push_back(c)` (or `s += c`), NOT `s = s + c` (which copies the whole string every time).
* **Use Case:** Building strings, slicing substrings, searching for a pattern.

**Blueprints:**
1. **`str-size-empty` (`T1`)** — Pool: `{ s: ["s", "word", "str"], var: ["n", "len"] }`
   * **Prompt:** `Store the length of string {{s}} into int {{var}}.`
   * **Chunks:** `["int {{var}} = ", "{{s}}.size();"]`
2. **`str-push-char` (`T1`)** — Pool: `{ res: ["res", "ans", "cur"], c: ["c", "s[i]"] }`
   * **Prompt:** `Append character {{c}} to the end of string {{res}} in-place.`
   * **Chunks:** `["{{res}}.push_back(", "{{c}});"]`
3. **`str-substr` (`T2`)** — Pool: `{ s: ["s", "str", "word"], i: ["i", "pos", "l"], len: ["len", "k"], out: ["sub", "res"] }`
   * **Prompt:** `Extract substring of length {{len}} starting at index {{i}} from {{s}} into string {{out}}.`
   * **Chunks:** `["string {{out}} = ", "{{s}}.substr({{i}}, ", "{{len}});"]`
4. **`str-find-npos` (`T2`)** — Uses `EXIST_FLIPS` × Pool: `{ s: ["s", "text"], t: ["t", "pat"] }`
   * **Prompt:** `Write an if-header checking if substring {{t}} {{stateWord}} string {{s}} using find().`
   * **Chunks:** `["if ({{s}}.find({{t}}) ", "{{op}} ", "string::npos)"]`
5. **`str-pop-back` (`T1`)** — Pool: `{ s: ["s", "pref", "res"] }`
   * **Prompt:** `Remove the last character from non-empty string {{s}}.`
   * **Chunks:** `["{{s}}.pop_back();"]`

---

### Subtopic 5.2: Chars & Conversions (`str-chars`)

**Flashcard:**
* **Syntax:** `int d = c - '0';` | `int idx = c - 'a';` | `int x = stoi(s);` | `string s = to_string(x);`
* **Gotcha / Complexity:** Subtract `'0'` to turn digit char into `0..9`; subtract `'a'` to turn lowercase letter into `0..25`. `tolower(c)` converts uppercase to lowercase.
* **Use Case:** Digit parsing, frequency array indexing, int-to-string conversion.

**Blueprints:**
1. **`char-to-digit` (`T1`)** — Pool: `{ c: ["c", "s[i]"], d: ["d", "digit"] }`
   * **Prompt:** `Convert numeric character {{c}} ('0'..'9') to int {{d}}.`
   * **Chunks:** `["int {{d}} = ", "{{c}} - '0';"]`
2. **`char-to-idx` (`T1`)** — Pool: `{ c: ["c", "s[i]"], idx: ["idx", "pos"] }`
   * **Prompt:** `Map lowercase character {{c}} ('a'..'z') to 0..25 index int {{idx}}.`
   * **Chunks:** `["int {{idx}} = ", "{{c}} - 'a';"]`
3. **`str-stoi` (`T2`)** — Pool: `{ s: ["s", "tok", "numStr"], x: ["x", "val"] }`
   * **Prompt:** `Convert numeric string {{s}} into int {{x}} using stoi.`
   * **Chunks:** `["int {{x}} = ", "stoi({{s}});"]`
4. **`str-to-string` (`T2`)** — Pool: `{ x: ["x", "num", "ans"], s: ["s", "res"] }`
   * **Prompt:** `Convert int {{x}} into string {{s}} using to_string.`
   * **Chunks:** `["string {{s}} = ", "to_string({{x}});"]`
5. **`char-alnum-lower` (`T3`)** — Pool: `{ s: ["s", "str"] }`
   * **Prompt:** `Compare lowercase versions of {{s}}[l] and {{s}}[r] and return false if they differ.`
   * **Chunks:** `["if (tolower({{s}}[l]) != ", "tolower({{s}}[r])) ", "return false;"]`

---

### Subtopic 5.3: Two-Pointer Strings (`str-two-ptr`)

**Flashcard:**
* **Syntax:** `if (s[l++] != s[r--]) return false;` | `while (l < r && !isalnum(s[l])) l++;`
* **Gotcha / Complexity:** Always check `l < r` inside inner skipping loops so `l` never crosses `r`!
* **Use Case:** Reverse string, palindrome check, skipping non-alphanumeric chars, common prefix.

**Blueprints:**
1. **`str-pal-step` (`T1`)** — Pool: `{ s: ["s", "word", "str"] }`
   * **Prompt:** `Inside while (l < r), return false if {{s}}[l++] does not match {{s}}[r--].`
   * **Chunks:** `["if ({{s}}[l++] != ", "{{s}}[r--]) ", "return false;"]`
2. **`str-skip-spaces-back` (`T1`)** — Pool: `{ s: ["s", "str"], i: ["i", "r"] }`
   * **Prompt:** `Skip trailing spaces in {{s}} by decrementing {{i}} while {{i}} >= 0 and {{s}}[{{i}}] == ' '.`
   * **Chunks:** `["while ({{i}} >= 0 && ", "{{s}}[{{i}}] == ' ') ", "{{i}}--;"]`
3. **`str-skip-nonalnum` (`T2`)** — Pool: `{ s: ["s", "str"] }`
   * **Prompt:** `Advance left pointer l while l < r and {{s}}[l] is not alphanumeric.`
   * **Chunks:** `["while (l < r && ", "!isalnum({{s}}[l])) ", "l++;"]`
4. **`str-lcp-shrink` (`T3`)** — Pool: `{ p: ["pref", "ans"], w: ["strs[i]", "w"] }`
   * **Prompt:** `Shrink {{p}} by one character while {{w}} does not start with {{p}}.`
   * **Chunks:** `["while ({{w}}.find({{p}}) != 0) ", "{{p}}.pop_back();"]`

---

### Subtopic 5.4: Char Frequency & Words (`str-freq-words`)

**Flashcard:**
* **Syntax:** `vector<int> cnt(26, 0); cnt[c - 'a']++;` | `stringstream ss(s); while (ss >> w)`
* **Gotcha / Complexity:** For lowercase anagram checks, `vector<int> cnt(26, 0)` is faster and simpler than a map. `ss >> w` automatically skips extra spaces!
* **Use Case:** Valid Anagram, character frequency counts, splitting words by whitespace.

**Blueprints:**
1. **`str-cnt26-decl` (`T1`)** — Pool: `{ cnt: ["cnt", "freq"] }`
   * **Prompt:** `Declare a 26-element int vector {{cnt}} initialized to 0 for lowercase letter frequencies.`
   * **Chunks:** `["vector<int> {{cnt}}(", "26, 0);"]`
2. **`str-cnt26-inc` (`T1`)** — Pool: `{ cnt: ["cnt", "freq"], c: ["c", "s[i]"] }`
   * **Prompt:** `Increment the frequency bucket in {{cnt}} for lowercase character {{c}}.`
   * **Chunks:** `["{{cnt}}[{{c}} - 'a']++;"]`
3. **`str-anagram-diff` (`T2`)** — Pool: `{ cnt: ["cnt", "freq"], s: ["s", "a"], t: ["t", "b"] }`
   * **Prompt:** `At index i, increment {{cnt}} for {{s}}[i] and decrement {{cnt}} for {{t}}[i].`
   * **Chunks:** `["{{cnt}}[{{s}}[i] - 'a']++; ", "{{cnt}}[{{t}}[i] - 'a']--;"]`
4. **`str-ss-while` (`T3`)** — Pool: `{ ss: ["ss", "in"], s: ["s", "line"], w: ["w", "word"] }`
   * **Prompt:** `Create stringstream {{ss}} from {{s}} and write the while-header reading words into {{w}}.`
   * **Chunks:** `["stringstream {{ss}}({{s}}); ", "while ({{ss}} >> {{w}})"]`

---

### Topic 5 Boss Tasks

#### Light Boss (2–3 lines)
1. **`boss-str-light-1`**
   * **Prompt:** `Check if string s is a palindrome using l = 0, r = s.size() - 1 and return true if all pairs match.`
   * **Target:**
     ```cpp
     int l = 0, r = (int)s.size() - 1;
     while (l < r) if (s[l++] != s[r--]) return false;
     return true;
     ```
   * **Chunks:** `["int l = 0, r = (int)s.size() - 1;\n", "while (l < r) ", "if (s[l++] != s[r--]) return false;\n", "return true;"]`

2. **`boss-str-light-2`**
   * **Prompt:** `Count frequencies of all lowercase letters in string s into vector<int> cnt(26, 0).`
   * **Target:**
     ```cpp
     vector<int> cnt(26, 0);
     for (char c : s) cnt[c - 'a']++;
     ```
   * **Chunks:** `["vector<int> cnt(26, 0);\n", "for (char c : s) ", "cnt[c - 'a']++;"]`

#### Hard Boss (5–7 lines)
1. **`boss-str-hard-1`**
   * **Prompt:** `Check if lowercase strings s and t of equal length are anagrams using vector<int> cnt(26, 0).`
   * **Target:**
     ```cpp
     vector<int> cnt(26, 0);
     for (int i = 0; i < (int)s.size(); i++) {
         cnt[s[i] - 'a']++;
         cnt[t[i] - 'a']--;
     }
     for (int x : cnt) if (x != 0) return false;
     return true;
     ```
   * **Chunks:** `["vector<int> cnt(26, 0);\n", "for (int i = 0; i < (int)s.size(); i++) {\n", "cnt[s[i] - 'a']++;\n", "cnt[t[i] - 'a']--;\n", "}\n", "for (int x : cnt) if (x != 0) return false;\n", "return true;"]`

2. **`boss-str-hard-2`**
   * **Prompt:** `Compute the length of the last word in string s (ignoring trailing spaces) by scanning backward from the end.`
   * **Target:**
     ```cpp
     int i = (int)s.size() - 1, len = 0;
     while (i >= 0 && s[i] == ' ') i--;
     while (i >= 0 && s[i] != ' ') {
         len++;
         i--;
     }
     return len;
     ```
   * **Chunks:** `["int i = (int)s.size() - 1, len = 0;\n", "while (i >= 0 && s[i] == ' ') i--;\n", "while (i >= 0 && s[i] != ' ') {\n", "len++;\n", "i--;\n", "}\n", "return len;"]`

---

## Master Topic Registry (`js/curriculum/topics/index.js`)

| # | Topic ID | Title | Band | Subtopics | Blueprints | Light Boss | Hard Boss |
|---|---|---|---|---:|---:|---:|---:|
| 1 | `cpp-stl-basics` | Vectors, Pairs & Basic STL | 1 | 5 | 29 | 2 | 2 |
| 2 | `cpp-sorting` | Core Sorting & STL Sort | 1 | 6 | 26 | 2 | 2 |
| 3 | `cpp-arrays` | Arrays (Core Concepts) | 1 | 4 | 16 | 2 | 2 |
| 4 | `cpp-two-pointers` | Simple Two Pointers | 2 | 4 | 16 | 2 | 2 |
| 5 | `cpp-strings` | Strings (Core Concepts) | 2 | 4 | 18 | 2 | 2 |
| **Total** | **5 Core Topics (v1)** | | **2 Bands** | **23** | **105** | **10** | **10** |

---

## Implementation Verification Checklist (For `agy`)

1. **Clean v1 Registry:** Register only `01_stl_basics.js` through `05_strings.js` in `js/curriculum/topics/index.js` (remove any leftover `06`–`08` files).
2. **Exact Chunk Join:** Assert `chunks.join("") === target` on every generated question before handing it to `inputValidator.js`.
3. **Matched Slot Tuples:** Blueprints marked `(matched)` MUST pick aligned tuples (e.g., `front`↔`first`, `l`/`r`↔`left`/`right`, `max_element`↔`mx`), never independent Cartesian products.
4. **No Lambdas / Structured Bindings in `T1`/`T2`:** All `T1` and `T2` tasks use plain loops and `.first`/`.second`.
5. **Dynamic Boss Selection:** Check `recentBlindWindow` (`length === 3 && blindCount >= 2`) to pick `bossTasks.hard` (`5–7` lines) vs `bossTasks.light` (`2–3` lines).
6. **Extensible for v2:** Binary Search, Hashing, Bitwise/XOR, Recursion, and Linked Lists can be dropped in later as `06_*.js`+ without touching the engine.