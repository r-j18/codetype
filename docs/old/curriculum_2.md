# CURRICULUM.md — CodeType C++ Core Curriculum (v1 Redesigned)

## Global Conventions (For Generator & Implementation)

* **Language:** C++17/20, `using namespace std;` always assumed (never require `std::` prefix).

* **Null Pointer:** Always use `nullptr` (never `NULL`).

* **Types:** Default to `int` and `string` (avoid `long long` unless overflow-critical).

* **Prompt Style:** Plain, direct English — state the exact variable names and action clearly with zero fluff or confusing jargon.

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

## Shared Semantic Variable Pools (`js/curriculum/pools.js`)

### `VEC_INIT_BUNDLES` (1D Vectors)

| Key | `type` | `name` | `size` | `init` |
| ----- | ----- | ----- | ----- | ----- |
| `v_zero` | `int` | `v` | `n` | `0` |
| `arr_neg` | `int` | `arr` | `n` | `-1` |
| `cnt_zero` | `int` | `cnt` | `m` | `0` |
| `vis_false` | `bool` | `vis` | `n` | `false` |
| `row_dot` | `char` | `row` | `m` | `'.'` |

### `GRID_BUNDLES` (2D Vectors)

| Key | `type` | `name` | `r` | `c` | `init` |
| ----- | ----- | ----- | ----- | ----- | ----- |
| `g_nm` | `int` | `g` | `n` | `m` | `0` |
| `mat_rc` | `int` | `mat` | `r` | `c` | `-1` |
| `vis_nm` | `bool` | `vis` | `n` | `m` | `false` |
| `board_ch` | `char` | `board` | `n` | `m` | `'.'` |

### `PAIR_BUNDLES`

| Key | `t1` | `t2` | `name` | `a` | `b` | `vp` |
| ----- | ----- | ----- | ----- | ----- | ----- | ----- |
| `ii_p` | `int` | `int` | `p` | `x` | `y` | `vp` |
| `ii_val` | `int` | `int` | `item` | `val` | `idx` | `nums` |
| `ii_iv` | `int` | `int` | `iv` | `start` | `end` | `intervals` |
| `si_user` | `string` | `int` | `entry` | `name` | `score` | `users` |

### `ORDER_FLIPS`

| Key | `op` | `dirWord` |
| ----- | ----- | ----- |
| `asc` | `<` | `ascending` |
| `desc` | `>` | `descending` |

### `EXIST_FLIPS`

| Key | `op` | `stateWord` |
| ----- | ----- | ----- |
| `exists` | `!=` | `is in` |
| `missing` | `==` | `is NOT in` |

# BAND 1 — FOUNDATIONS (Topics 1–3)

## Topic 1: Vectors, Pairs & Basic STL

* **ID:** `cpp-stl-basics`

* **Band:** `1`

* **File:** `js/curriculum/topics/01_stl_basics.js`

### Subtopic 1.1: Vector CRUD & Access (`stl-vec-crud`)

**Flashcard:**

* **Syntax:** `vector<int> v(n, 0);` | `v.push_back(x);` | `v.back();`

* **Gotcha / Complexity:** `push_back` / `pop_back` are `O(1)` amortized. `(n, val)` uses parens — `{n, val}` makes a 2-element vector!

* **Use Case:** Dynamic arrays, storing results, building frequency or visited arrays.

**Blueprints:**

1. **`vec-push-pop` (`T1`)** — Pool: `{ v: ["v", "nums", "res", "arr"], x: ["x", "val", "a[i]"] }`

   * **Prompt:** `Add {{x}} to the end of vector {{v}}.`

   * **Chunks:** `["{{v}}.push_back(", "{{x}});"]`

2. **`vec-pop-back` (`T1`)** — Pool: `{ v: ["v", "nums", "res", "path"] }`

   * **Prompt:** `Remove the last element of vector {{v}}.`

   * **Chunks:** `["{{v}}.pop_back();"]`

3. **`vec-size-empty` (`T1`)** — Pool: `{ v: ["v", "nums", "arr", "res"] }` × `{ fn: ["size", "empty"], ret: ["int n = ", "if ("] }` (matched: `size` → `int n = {{v}}.size();`, `empty` → `if ({{v}}.empty())`)

   * **Prompt:** `Store the size of vector {{v}} in int n.` *(for `size`)* / `Check if vector {{v}} is empty (if-header).` *(for `empty`)*

   * **Chunks (`size`):** `["int n = ", "{{v}}.size();"]`

   * **Chunks (`empty`):** `["if ({{v}}.empty())"]`

4. **`vec-front-back` (`T1`)** — Pool: `{ v: ["v", "nums", "res"], side: ["front", "back"], var: ["first", "last"] }` (matched: `front`→`first`, `back`→`last`)

   * **Prompt:** `Store the {{side}} element of vector {{v}} in int {{var}}.`

   * **Chunks:** `["int {{var}} = ", "{{v}}.{{side}}();"]`

5. **`vec-init-size` (`T2`)** — Uses `VEC_INIT_BUNDLES`

   * **Prompt:** `Create vector<{{type}}> {{name}} of size {{size}}, all set to {{init}}.`

   * **Chunks:** `["vector<{{type}}> ", "{{name}}(", "{{size}}, ", "{{init}});"]`

6. **`vec-resize-clear` (`T2`)** — Uses `VEC_INIT_BUNDLES`

   * **Prompt:** `Resize vector {{name}} to size {{size}}, filling new slots with {{init}}.`

   * **Chunks:** `["{{name}}.resize(", "{{size}}, ", "{{init}});"]`

7. **`vec-erase-idx` (`T3`)** — Pool: `{ v: ["v", "nums", "arr"], i: ["i", "pos", "k"] }`

   * **Prompt:** `Erase the element at index {{i}} from vector {{v}}.`

   * **Chunks:** `["{{v}}.erase(", "{{v}}.begin() + {{i}});"]`

### Subtopic 1.2: 2D Vectors (`stl-vec-2d`)

**Flashcard:**

* **Syntax:** `vector<vector<int>> g(n, vector<int>(m, 0));` | `int cols = g[0].size();`

* **Gotcha / Complexity:** `g.size()` is the number of **rows**; `g[0].size()` is the number of **columns** (guard `!g.empty()` first).

* **Use Case:** Grids, matrices, DP tables, storing list of lists (like Pascal's Triangle or intervals).

**Blueprints:**

1. **`vec2d-dims` (`T1`)** — Pool: `{ g: ["g", "mat", "grid"], r: ["n", "rows"], c: ["m", "cols"] }` (matched: `n`/`m`, `rows`/`cols`)

   * **Prompt:** `Store the number of rows in int {{r}} and columns in int {{c}} for 2D vector {{g}}.`

   * **Chunks:** `["int {{r}} = {{g}}.size(), ", "{{c}} = {{g}}[0].size();"]`

2. **`vec2d-push-cell` (`T1`)** — Pool: `{ g: ["g", "adj", "res"], i: ["i", "r", "u"], x: ["x", "val", "v"] }`

   * **Prompt:** `Add {{x}} to the end of row {{i}} in 2D vector {{g}}.`

   * **Chunks:** `["{{g}}[{{i}}].push_back(", "{{x}});"]`

3. **`vec2d-init` (`T2`)** — Uses `GRID_BUNDLES`

   * **Prompt:** `Create a {{r}} x {{c}} 2D vector {{name}} of {{type}}, all set to {{init}}.`

   * **Chunks:** `["vector<vector<{{type}}>> ", "{{name}}(", "{{r}}, ", "vector<{{type}}>(", "{{c}}, ", "{{init}}));"]`

4. **`vec2d-push-row` (`T2`)** — Pool: `{ res: ["res", "ans", "mat"], a: ["a", "start", "x"], b: ["b", "end", "y"] }`

   * **Prompt:** `Add a new row {{{a}}, {{b}}} to 2D vector {{res}}.`

   * **Chunks:** `["{{res}}.push_back(", "{{{a}}, {{b}}});"]`

5. **`vec2d-rows-only` (`T3`)** — Pool: `{ g: ["g", "adj", "rows"], n: ["n", "r", "V"] }`

   * **Prompt:** `Create a 2D int vector {{g}} with {{n}} empty rows.`

   * **Chunks:** `["vector<vector<int>> ", "{{g}}({{n}});"]`

### Subtopic 1.3: Pairs & `vector<pair>` (`stl-pairs`)

**Flashcard:**

* **Syntax:** `pair<int, int> p = {x, y};` | `vp.push_back({a, b});` | `vp[i].first` / `vp[i].second`

* **Gotcha / Complexity:** Always use `.first` and `.second` (no parens — they are fields, not methods). Pairs compare by `.first` first, then `.second`.

* **Use Case:** Storing `(value, index)`, coordinates `(r, c)`, intervals `(start, end)`.

**Blueprints:**

1. **`pair-decl` (`T1`)** — Uses `PAIR_BUNDLES`

   * **Prompt:** `Create pair<{{t1}}, {{t2}}> {{name}} with values {{{a}}, {{b}}}.`

   * **Chunks:** `["pair<{{t1}}, {{t2}}> ", "{{name}} = ", "{{{a}}, {{b}}};"]`

2. **`pair-access` (`T1`)** — Pool: `{ p: ["p", "cur", "iv"], field: ["first", "second"], var: ["a", "b", "val"] }`

   * **Prompt:** `Store {{p}}.{{field}} in int {{var}}.`

   * **Chunks:** `["int {{var}} = ", "{{p}}.{{field}};"]`

3. **`vec-pair-decl` (`T1`)** — Uses `PAIR_BUNDLES`

   * **Prompt:** `Create an empty vector of pair<{{t1}}, {{t2}}> named {{vp}}.`

   * **Chunks:** `["vector<pair<{{t1}}, {{t2}}>> ", "{{vp}};"]`

4. **`vec-pair-push` (`T2`)** — Uses `PAIR_BUNDLES`

   * **Prompt:** `Add pair {{{a}}, {{b}}} to the end of {{vp}}.`

   * **Chunks:** `["{{vp}}.push_back(", "{{{a}}, {{b}}});"]`

5. **`vec-pair-idx-field` (`T2`)** — Pool: `{ vp: ["vp", "intervals", "items"], i: ["i", "k"], field: ["first", "second"], var: ["x", "val"] }`

   * **Prompt:** `Store .{{field}} of {{vp}}[{{i}}] in int {{var}}.`

   * **Chunks:** `["int {{var}} = ", "{{vp}}[{{i}}].{{field}};"]`

6. **`vec-pair-back-upd` (`T2`)** — Pool: `{ vp: ["vp", "merged", "res"], field: ["first", "second"], val: ["x", "end", "y"] }`

   * **Prompt:** `Change .{{field}} of the last pair in {{vp}} to {{val}}.`

   * **Chunks:** `["{{vp}}.back().{{field}} = ", "{{val}};"]`

7. **`vec-pair-loop` (`T3`)** — Pool: `{ vp: ["vp", "items", "edges"], sum: ["sum", "total"], field: ["first", "second"] }`

   * **Prompt:** `Loop i from 0 to {{vp}}.size() - 1 and add {{vp}}[i].{{field}} to {{sum}}.`

   * **Chunks:** `["for (int i = 0; i < (int){{vp}}.size(); i++) ", "{{sum}} += {{vp}}[i].{{field}};"]`

### Subtopic 1.4: Stacks, Queues & Basic Sets (`stl-adapters-set`)

**Flashcard:**

* **Syntax:** `int x = st.top(); st.pop();` | `int u = q.front(); q.pop();` | `if (s.count(x))`

* **Gotcha / Complexity:** `.pop()` returns `void` — always read `.top()` (stack) or `.front()` (queue) first! `set` stays sorted (`O(log n)`).

* **Use Case:** Matching brackets (`stack`), FIFO processing (`queue`), tracking unique elements (`set`).

**Blueprints:**

1. **`stack-top-pop` (`T1`)** — Pool: `{ st: ["st", "stk"], x: ["x", "c", "val"], type: ["int", "char"] }` (matched: `x`/`val`→`int`, `c`→`char`)

   * **Prompt:** `Get the top of stack {{st}} into {{type}} {{x}}, then pop it.`

   * **Chunks:** `["{{type}} {{x}} = ", "{{st}}.top(); ", "{{st}}.pop();"]`

2. **`queue-front-pop` (`T1`)** — Pool: `{ q: ["q", "line"], u: ["u", "cur", "x"] }`

   * **Prompt:** `Get the front of queue {{q}} into int {{u}}, then pop it.`

   * **Chunks:** `["int {{u}} = ", "{{q}}.front(); ", "{{q}}.pop();"]`

3. **`set-insert-count` (`T1`)** — Pool: `{ s: ["s", "st", "seen"], x: ["x", "val", "nums[i]"] }`

   * **Prompt:** `Insert {{x}} into set {{s}}.`

   * **Chunks:** `["{{s}}.insert(", "{{x}});"]`

4. **`set-check-count` (`T2`)** — Pool: `{ s: ["s", "st", "seen"], x: ["x", "target", "val"] }`

   * **Prompt:** `Check if {{x}} is in set {{s}} using count() (if-header).`

   * **Chunks:** `["if ({{s}}.count(", "{{x}}))"]`

5. **`set-find-check` (`T3`)** — Uses `EXIST_FLIPS` × Pool: `{ s: ["s", "st", "seen"], x: ["x", "val", "target"] }`

   * **Prompt:** `Check if {{x}} {{stateWord}} set {{s}} using find() (if-header).`

   * **Chunks:** `["if ({{s}}.find({{x}}) ", "{{op}} ", "{{s}}.end())"]`

### Subtopic 1.5: Priority Queues & Pair Heaps (`stl-pq`)

**Flashcard:**

* **Syntax:** `priority_queue<int> pq;` (max-heap) | `priority_queue<int, vector<int>, greater<int>> minPq;`

* **Gotcha / Complexity:** Default `priority_queue` is a **max-heap** (`.top()` = largest). For `priority_queue<pair<int, int>>`, it orders by `.first` (largest first), then `.second`.

* **Use Case:** Kth Largest element, repeatedly picking max/min item, `(score, index)` priority queues.

**Blueprints:**

1. **`pq-max-decl` (`T1`)** — Pool: `{ pq: ["pq", "maxHeap", "h"], type: ["int", "pair<int, int>"] }`

   * **Prompt:** `Create a max-heap priority_queue named {{pq}} for {{type}}.`

   * **Chunks:** `["priority_queue<{{type}}> ", "{{pq}};"]`

2. **`pq-top-pop` (`T1`)** — Pool: `{ pq: ["pq", "h"], x: ["x", "mx", "topVal"] }`

   * **Prompt:** `Get the top of priority_queue {{pq}} into int {{x}}, then pop it.`

   * **Chunks:** `["int {{x}} = ", "{{pq}}.top(); ", "{{pq}}.pop();"]`

3. **`pq-pair-push` (`T2`)** — Pool: `{ pq: ["pq", "h"], a: ["val", "score", "a[i]"], b: ["i", "idx", "id"] }`

   * **Prompt:** `Push pair {{{a}}, {{b}}} into priority_queue {{pq}}.`

   * **Chunks:** `["{{pq}}.push(", "{{{a}}, {{b}}});"]`

4. **`pq-pair-top-field` (`T2`)** — Pool: `{ pq: ["pq", "h"], field: ["first", "second"], var: ["val", "idx"] }` (matched: `first`→`val`, `second`→`idx`)

   * **Prompt:** `Store .{{field}} of the top pair in {{pq}} into int {{var}}.`

   * **Chunks:** `["int {{var}} = ", "{{pq}}.top().{{field}};"]`

5. **`pq-min-decl` (`T3`)** — Pool: `{ pq: ["minPq", "pq", "h"], type: ["int", "pair<int, int>"] }`

   * **Prompt:** `Create a min-heap priority_queue named {{pq}} for {{type}}.`

   * **Chunks:** `["priority_queue<{{type}}, ", "vector<{{type}}>, ", "greater<{{type}}>> ", "{{pq}};"]`

### Topic 1 Boss Tasks

#### Light Boss (2–3 lines)

1. **`boss-stl-light-1`**

   * **Prompt:** `Create vector<pair<int, int>> vp, push {nums[i], i}, and store the last pair's .first in int x.`

   * **Target:**

     ```cpp
     vector<pair<int, int>> vp;
     vp.push_back({nums[i], i});
     int x = vp.back().first;
     ```

   * **Chunks:** `["vector<pair<int, int>> vp;\n", "vp.push_back({nums[i], i});\n", "int x = vp.back().first;"]`

2. **`boss-stl-light-2`**

   * **Prompt:** `Create an n x m 2D int vector g filled with 0, then store its column count in int cols.`

   * **Target:**

     ```cpp
     vector<vector<int>> g(n, vector<int>(m, 0));
     int cols = g[0].size();
     ```

   * **Chunks:** `["vector<vector<int>> g(n, vector<int>(m, 0));\n", "int cols = g[0].size();"]`

#### Hard Boss (5–7 lines)

1. **`boss-stl-hard-1`**

   * **Prompt:** `Fill vector<pair<int, int>> vp with {nums[i], i} for i = 0..n-1, then push all pairs from vp into max-heap pq.`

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

   * **Prompt:** `Find the kth largest element in nums: use a min-heap pq, pop whenever size > k, and store pq.top() in int ans.`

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

## Topic 2: Core Sorting & STL Sort

* **ID:** `cpp-sorting`

* **Band:** `1`

* **File:** `js/curriculum/topics/02_sorting.js`

### Subtopic 2.1: Selection Sort (`sort-selection`)

**Flashcard:**

* **Syntax:** `int minIdx = i; for (int j = i + 1; j < n; j++) if (a[j] < a[minIdx]) minIdx = j; swap(a[i], a[minIdx]);`

* **Gotcha / Complexity:** Always `O(n^2)` time, `O(1)` space. Inner loop starts at `i + 1`; swap happens **once** after the inner loop finishes.

* **Use Case:** Minimum swaps (`<= n - 1`), understanding in-place selection.

**Blueprints:**

1. **`sel-outer-loop` (`T1`)** — Pool: `{ i: ["i", "pos"], n: ["n", "(int)a.size()"] }`

   * **Prompt:** `Selection Sort outer loop: loop {{i}} from 0 while {{i}} < {{n}} - 1.`

   * **Chunks:** `["for (int {{i}} = 0; {{i}} < {{n}} - 1; {{i}}++)"]`

2. **`sel-min-check` (`T1`)** — Pool: `{ a: ["a", "nums", "arr"], m: ["minIdx", "mn"] }`

   * **Prompt:** `Selection Sort: if {{a}}[j] is smaller than {{a}}[{{m}}], set {{m}} = j.`

   * **Chunks:** `["if ({{a}}[j] < {{a}}[{{m}}]) ", "{{m}} = j;"]`

3. **`sel-swap` (`T2`)** — Pool: `{ a: ["a", "nums", "arr"], m: ["minIdx", "mn"] }`

   * **Prompt:** `Selection Sort: swap {{a}}[i] with {{a}}[{{m}}].`

   * **Chunks:** `["swap({{a}}[i], ", "{{a}}[{{m}}]);"]`

4. **`sel-inner-loop` (`T2`)** — Pool: `{ n: ["n", "(int)a.size()"] }`

   * **Prompt:** `Selection Sort inner loop: loop j from i + 1 while j < {{n}}.`

   * **Chunks:** `["for (int j = i + 1; j < {{n}}; j++)"]`

### Subtopic 2.2: Bubble Sort (`sort-bubble`)

**Flashcard:**

* **Syntax:** `if (a[j] > a[j + 1]) { swap(a[j], a[j + 1]); swapped = true; }`

* **Gotcha / Complexity:** `O(n^2)` worst, **`O(n)` best** when using the `swapped` early-exit flag! Inner loop stops at `j < n - 1 - i` so `j + 1` never goes out of bounds.

* **Use Case:** Detecting nearly-sorted arrays, adjacent-swap sorting.

**Blueprints:**

1. **`bub-adj-swap` (`T1`)** — Pool: `{ a: ["a", "nums", "arr"] }`

   * **Prompt:** `Bubble Sort: if {{a}}[j] > {{a}}[j + 1], swap them.`

   * **Chunks:** `["if ({{a}}[j] > {{a}}[j + 1]) ", "swap({{a}}[j], {{a}}[j + 1]);"]`

2. **`bub-inner-bound` (`T2`)** — Pool: `{ n: ["n", "(int)a.size()"] }`

   * **Prompt:** `Bubble Sort inner loop: loop j from 0 while j < {{n}} - 1 - i.`

   * **Chunks:** `["for (int j = 0; j < {{n}} - 1 - i; j++)"]`

3. **`bub-early-exit` (`T2`)** — Pool: `{ f: ["swapped", "didSwap"] }`

   * **Prompt:** `Bubble Sort early exit: if {{f}} is false, break.`

   * **Chunks:** `["if (!{{f}}) ", "break;"]`

4. **`bub-swap-flag` (`T3`)** — Pool: `{ a: ["a", "nums"], f: ["swapped", "didSwap"] }`

   * **Prompt:** `Bubble Sort: if {{a}}[j] > {{a}}[j + 1], swap them and set {{f}} = true.`

   * **Chunks:** `["if ({{a}}[j] > {{a}}[j + 1]) ", "{ swap({{a}}[j], {{a}}[j + 1]); {{f}} = true; }"]`

### Subtopic 2.3: Insertion Sort (`sort-insertion`)

**Flashcard:**

* **Syntax:** `int key = a[i], j = i - 1; while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; } a[j + 1] = key;`

* **Gotcha / Complexity:** `O(n^2)` worst, `O(n)` on already-sorted arrays. Check `j >= 0` BEFORE `a[j] > key`! Place `key` at `a[j + 1]` after the loop.

* **Use Case:** Small arrays, online insertion into a sorted prefix.

**Blueprints:**

1. **`ins-init` (`T1`)** — Pool: `{ a: ["a", "nums", "arr"], k: ["key", "cur"] }`

   * **Prompt:** `Insertion Sort setup: set int {{k}} = {{a}}[i] and j = i - 1.`

   * **Chunks:** `["int {{k}} = {{a}}[i], ", "j = i - 1;"]`

2. **`ins-shift-while` (`T2`)** — Pool: `{ a: ["a", "nums", "arr"], k: ["key", "cur"] }`

   * **Prompt:** `Insertion Sort while-header: loop while j >= 0 and {{a}}[j] > {{k}}.`

   * **Chunks:** `["while (j >= 0 && ", "{{a}}[j] > {{k}})"]`

3. **`ins-shift-body` (`T1`)** — Pool: `{ a: ["a", "nums", "arr"] }`

   * **Prompt:** `Insertion Sort shift: copy {{a}}[j] to {{a}}[j + 1] and decrement j.`

   * **Chunks:** `["{{a}}[j + 1] = {{a}}[j]; ", "j--;"]`

4. **`ins-place-key` (`T2`)** — Pool: `{ a: ["a", "nums", "arr"], k: ["key", "cur"] }`

   * **Prompt:** `Insertion Sort finish: place {{k}} into {{a}}[j + 1].`

   * **Chunks:** `["{{a}}[j + 1] = ", "{{k}};"]`

### Subtopic 2.4: Merge Sort (`sort-merge`)

**Flashcard:**

* **Syntax:** `while (i <= mid && j <= r) temp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);`

* **Gotcha / Complexity:** Guaranteed `O(n log n)` time, `O(n)` extra space, **stable** (because of `<=`). Remember to copy `temp[k]` back to `a[l + k]`!

* **Use Case:** Stable `O(n log n)` sorting, merging two sorted halves.

**Blueprints:**

1. **`merge-while-hdr` (`T1`)** — Pool: `{ m: ["mid", "m"], r: ["r", "high"] }` (matched: `mid`/`r`, `m`/`high`)

   * **Prompt:** `Merge loop header: loop while i <= {{m}} and j <= {{r}}.`

   * **Chunks:** `["while (i <= {{m}} && ", "j <= {{r}})"]`

2. **`merge-pick-smaller` (`T2`)** — Pool: `{ a: ["a", "nums"], t: ["temp", "buf"] }`

   * **Prompt:** `If {{a}}[i] <= {{a}}[j] push {{a}}[i++] to {{t}}, else push {{a}}[j++] to {{t}}.`

   * **Chunks:** `["if ({{a}}[i] <= {{a}}[j]) {{t}}.push_back({{a}}[i++]); ", "else {{t}}.push_back({{a}}[j++]);"]`

3. **`merge-copy-back` (`T2`)** — Pool: `{ a: ["a", "nums"], t: ["temp", "buf"], l: ["l", "low"] }`

   * **Prompt:** `Copy every element of {{t}} back into {{a}} starting at index {{l}}.`

   * **Chunks:** `["for (int k = 0; k < (int){{t}}.size(); k++) ", "{{a}}[{{l}} + k] = {{t}}[k];"]`

4. **`merge-rec-base` (`T3`)** — Pool: `{ l: ["l", "low"], r: ["r", "high"] }` (matched)

   * **Prompt:** `Merge Sort base case: if {{l}} >= {{r}}, return.`

   * **Chunks:** `["if ({{l}} >= {{r}}) ", "return;"]`

5. **`merge-rec-calls` (`T3`)** — Pool: `{ fn: ["mergeSort", "ms"], a: ["a", "nums"] }`

   * **Prompt:** `Call {{fn}} on left half [l, mid] and right half [mid + 1, r] of {{a}}.`

   * **Chunks:** `["{{fn}}({{a}}, l, mid); ", "{{fn}}({{a}}, mid + 1, r);"]`

### Subtopic 2.5: Quick Sort (`sort-quick`)

**Flashcard:**

* **Syntax:** `int pivot = a[r], i = l; for (int j = l; j < r; j++) if (a[j] <= pivot) swap(a[i++], a[j]); swap(a[i], a[r]);`

* **Gotcha / Complexity:** `O(n log n)` avg, `O(1)` extra space (in-place). After the partition loop, `i` is the pivot's final index — swap `a[i]` with `a[r]` and return `i`.

* **Use Case:** Fast in-place sorting, partitioning around a pivot.

**Blueprints:**

1. **`qsort-pivot-init` (`T1`)** — Pool: `{ a: ["a", "nums"], l: ["l", "low"], r: ["r", "high"] }` (matched)

   * **Prompt:** `Quick Sort setup: set int pivot = {{a}}[{{r}}] and i = {{l}}.`

   * **Chunks:** `["int pivot = {{a}}[{{r}}], ", "i = {{l}};"]`

2. **`qsort-part-swap` (`T2`)** — Pool: `{ a: ["a", "nums", "arr"], p: ["pivot", "p"] }`

   * **Prompt:** `Quick Sort partition: if {{a}}[j] <= {{p}}, swap {{a}}[i++] and {{a}}[j].`

   * **Chunks:** `["if ({{a}}[j] <= {{p}}) ", "swap({{a}}[i++], {{a}}[j]);"]`

3. **`qsort-pivot-place` (`T2`)** — Pool: `{ a: ["a", "nums"], r: ["r", "high"] }`

   * **Prompt:** `Quick Sort finish: swap {{a}}[i] with {{a}}[{{r}}], then return i.`

   * **Chunks:** `["swap({{a}}[i], {{a}}[{{r}}]); ", "return i;"]`

4. **`qsort-rec-calls` (`T3`)** — Pool: `{ fn: ["quickSort", "qs"], a: ["a", "nums"], p: ["p", "pi"] }`

   * **Prompt:** `Call {{fn}} on left side [l, {{p}} - 1] and right side [{{p}} + 1, r] of {{a}}.`

   * **Chunks:** `["{{fn}}({{a}}, l, {{p}} - 1); ", "{{fn}}({{a}}, {{p}} + 1, r);"]`

### Subtopic 2.6: STL `sort` & Helpers (`sort-stl`)

**Flashcard:**

* **Syntax:** `sort(v.begin(), v.end());` | `sort(v.begin(), v.end(), greater<int>());` | `reverse(v.begin(), v.end());`

* **Gotcha / Complexity:** `sort` on `vector<pair<int, int>>` automatically sorts by `.first`, then `.second`. Lambda comparators MUST use `<` or `>` (never `<=`).

* **Use Case:** Everyday sorting in `O(n log n)`, descending sort, sorting pairs/intervals.

**Blueprints:**

1. **`stl-sort-asc` (`T1`)** — Pool: `{ v: ["v", "nums", "arr", "vp"] }`

   * **Prompt:** `Sort vector {{v}} in ascending order.`

   * **Chunks:** `["sort(", "{{v}}.begin(), ", "{{v}}.end());"]`

2. **`stl-reverse` (`T1`)** — Pool: `{ v: ["v", "nums", "s"] }`

   * **Prompt:** `Reverse {{v}} in-place.`

   * **Chunks:** `["reverse(", "{{v}}.begin(), ", "{{v}}.end());"]`

3. **`stl-sort-desc` (`T2`)** — Pool: `{ v: ["v", "nums", "scores"] }`

   * **Prompt:** `Sort vector<int> {{v}} in descending order using greater<int>().`

   * **Chunks:** `["sort({{v}}.begin(), ", "{{v}}.end(), ", "greater<int>());"]`

4. **`stl-max-min-elem` (`T2`)** — Pool: `{ fn: ["max_element", "min_element"], var: ["mx", "mn"], word: ["maximum", "minimum"] }` (matched) × `{ v: ["v", "nums", "a"] }`

   * **Prompt:** `Store the {{word}} element of vector {{v}} in int {{var}}.`

   * **Chunks:** `["int {{var}} = ", "*{{fn}}({{v}}.begin(), ", "{{v}}.end());"]`

5. **`stl-lambda-pair` (`T3`)** — Uses `ORDER_FLIPS` × Pool: `{ vp: ["vp", "intervals", "items"], field: ["first", "second"] }`

   * **Prompt:** `Sort pair vector {{vp}} by .{{field}} ({{dirWord}}) using a lambda.`

   * **Chunks:** `["sort({{vp}}.begin(), {{vp}}.end(), ", "[](pair<int, int>& a, pair<int, int>& b){ ", "return a.{{field}} {{op}} b.{{field}}; ", "});"]`

### Topic 2 Boss Tasks

#### Light Boss (2–3 lines)

1. **`boss-sort-light-1` (Insertion Sort shift)**

   * **Prompt:** `Insertion Sort pass for index i on a: save key = a[i], shift larger elements right, and place key.`

   * **Target:**

     ```cpp
     int key = a[i], j = i - 1;
     while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }
     a[j + 1] = key;
     ```

   * **Chunks:** `["int key = a[i], j = i - 1;\n", "while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }\n", "a[j + 1] = key;"]`

2. **`boss-sort-light-2` (Selection Sort pass)**

   * **Prompt:** `Selection Sort pass for index i on a (size n): find minIdx in [i + 1, n - 1] and swap with a[i].`

   * **Target:**

     ```cpp
     int minIdx = i;
     for (int j = i + 1; j < n; j++) if (a[j] < a[minIdx]) minIdx = j;
     swap(a[i], a[minIdx]);
     ```

   * **Chunks:** `["int minIdx = i;\n", "for (int j = i + 1; j < n; j++) ", "if (a[j] < a[minIdx]) minIdx = j;\n", "swap(a[i], a[minIdx]);"]`

#### Hard Boss (5–7 lines)

1. **`boss-sort-hard-1` (Quick Sort Lomuto Partition)**

   * **Prompt:** `Quick Sort partition on a[l..r]: use a[r] as pivot, swap elements <= pivot to the front, place pivot at i, and return i.`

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

   * **Prompt:** `Merge sorted halves a[l..mid] and a[mid+1..r] into vector<int> temp, add leftovers, and copy temp back to a[l..r].`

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

## Topic 3: Arrays (Core Concepts)

* **ID:** `cpp-arrays`

* **Band:** `1`

* **File:** `js/curriculum/topics/03_arrays.js`

### Subtopic 3.1: Single-Pass Scans & Extremes (`arr-scans`)

**Flashcard:**

* **Syntax:** `mn = min(mn, x); best = max(best, x - mn);` | `cur = (x == 1) ? cur + 1 : 0;`

* **Gotcha / Complexity:** Always initialize `mx = a[0]` (or `INT_MIN`) instead of `0` so negative numbers work.

* **Use Case:** Max element, 2nd largest, max consecutive 1s, max difference `a[j] - a[i]` (`j > i`).

**Blueprints:**

1. **`arr-update-mx` (`T1`)** — Pool: `{ mx: ["mx", "best"], x: ["a[i]", "x", "nums[i]"] }`

   * **Prompt:** `Update {{mx}} to the larger of {{mx}} and {{x}}.`

   * **Chunks:** `["{{mx}} = max({{mx}}, ", "{{x}});"]`

2. **`arr-ones-streak` (`T1`)** — Pool: `{ cur: ["cur", "streak"], best: ["best", "mx"], x: ["x", "a[i]"] }`

   * **Prompt:** `If {{x}} == 1, increment {{cur}} and update {{best}}; else reset {{cur}} to 0.`

   * **Chunks:** `["if ({{x}} == 1) { {{cur}}++; {{best}} = max({{best}}, {{cur}}); } ", "else {{cur}} = 0;"]`

3. **`arr-max-diff` (`T2`)** — Pool: `{ mn: ["mn", "minVal"], best: ["best", "ans"], x: ["x", "a[i]"] }`

   * **Prompt:** `Update min value {{mn}} with {{x}}, then update {{best}} with {{x}} - {{mn}}.`

   * **Chunks:** `["{{mn}} = min({{mn}}, {{x}}); ", "{{best}} = max({{best}}, {{x}} - {{mn}});"]`

4. **`arr-second-max` (`T3`)** — Pool: `{ f: ["first", "mx1"], s: ["second", "mx2"], x: ["x", "a[i]"] }`

   * **Prompt:** `Else if {{x}} is between {{s}} and {{f}} (strictly), set {{s}} = {{x}}.`

   * **Chunks:** `["else if ({{x}} > {{s}} && ", "{{x}} < {{f}}) ", "{{s}} = {{x}};"]`

### Subtopic 3.2: In-Place Array Edits (`arr-edits`)

**Flashcard:**

* **Syntax:** `if (a[i] < a[i - 1]) return false;` | `reverse(a.begin(), a.end());`

* **Gotcha / Complexity:** Always reduce rotation shift with `k %= n` before rotating! For carry-from-right (adding 1 to digit array), loop from `i = n - 1` down to `0`.

* **Use Case:** Check sorted array, rotate array by `k`, add 1 to digits array.

**Blueprints:**

1. **`arr-check-sorted` (`T1`)** — Pool: `{ a: ["a", "nums", "arr"] }`

   * **Prompt:** `If {{a}}[i] is less than {{a}}[i - 1], return false.`

   * **Chunks:** `["if ({{a}}[i] < {{a}}[i - 1]) ", "return false;"]`

2. **`arr-mod-k` (`T1`)** — Pool: `{ k: ["k", "d"], n: ["n", "(int)a.size()"] }`

   * **Prompt:** `Keep rotation count {{k}} within bounds by setting {{k}} = {{k}} % {{n}}.`

   * **Chunks:** `["{{k}} = {{k}} % {{n}};"]`

3. **`arr-plus-one-step` (`T2`)** — Pool: `{ d: ["d", "digits", "a"] }`

   * **Prompt:** `Add 1 to digit {{d}}[i]: if < 9, increment and return {{d}}; else set {{d}}[i] = 0.`

   * **Chunks:** `["if ({{d}}[i] < 9) { {{d}}[i]++; return {{d}}; } ", "{{d}}[i] = 0;"]`

4. **`arr-reverse-slice` (`T2`)** — Pool: `{ v: ["v", "nums", "a"], k: ["k", "d"] }`

   * **Prompt:** `Reverse the first {{k}} elements of vector {{v}}.`

   * **Chunks:** `["reverse({{v}}.begin(), ", "{{v}}.begin() + {{k}});"]`

### Subtopic 3.3: Prefix Sum & Running Subarray Sum (`arr-prefix-kadane`)

**Flashcard:**

* **Syntax:** `pref[i + 1] = pref[i] + a[i];` | `cur = max(x, cur + x); best = max(best, cur);`

* **Gotcha / Complexity:** Size `n + 1` prefix array (`pref[0] = 0`) makes any `[l, r]` sum a single subtraction `pref[r + 1] - pref[l]`.

* **Use Case:** Range sum queries, pivot index (`leftSum == total - leftSum - a[i]`), maximum subarray sum (Kadane's).

**Blueprints:**

1. **`pref-build` (`T1`)** — Pool: `{ p: ["pref", "ps"], a: ["a", "nums"] }`

   * **Prompt:** `Set {{p}}[i + 1] equal to {{p}}[i] + {{a}}[i].`

   * **Chunks:** `["{{p}}[i + 1] = ", "{{p}}[i] + {{a}}[i];"]`

2. **`pref-range` (`T1`)** — Pool: `{ p: ["pref", "ps"], s: ["sum", "ans"] }`

   * **Prompt:** `Store the sum of range [l, r] from 1-indexed prefix array {{p}} in int {{s}}.`

   * **Chunks:** `["int {{s}} = ", "{{p}}[r + 1] - {{p}}[l];"]`

3. **`arr-pivot-check` (`T2`)** — Pool: `{ a: ["a", "nums"], l: ["leftSum", "ls"], t: ["total", "sum"] }`

   * **Prompt:** `Pivot index check: if {{l}} equals {{t}} - {{l}} - {{a}}[i], return i.`

   * **Chunks:** `["if ({{l}} == {{t}} - {{l}} - {{a}}[i]) ", "return i;"]`

4. **`kadane-step` (`T3`)** — Pool: `{ cur: ["cur", "sum"], best: ["best", "mx"], x: ["x", "a[i]"] }`

   * **Prompt:** `Kadane's step: update {{cur}} = max({{x}}, {{cur}} + {{x}}), then update {{best}}.`

   * **Chunks:** `["{{cur}} = max({{x}}, {{cur}} + {{x}}); ", "{{best}} = max({{best}}, {{cur}});"]`

### Subtopic 3.4: 2D Matrix Basics (`arr-matrix`)

**Flashcard:**

* **Syntax:** `swap(mat[i][j], mat[j][i]);` | `int sum = mat[i][i] + mat[i][n - 1 - i];`

* **Gotcha / Complexity:** Transpose inner loop starts at `j = i + 1` (if `j = 0`, you swap twice and undo it!). Secondary diagonal index is `(i, n - 1 - i)`.

* **Use Case:** Row/column sums, diagonal sums, transpose, 90° rotation.

**Blueprints:**

1. **`mat-diag-main` (`T1`)** — Pool: `{ m: ["mat", "g"], s: ["sum", "ans"] }`

   * **Prompt:** `Add main diagonal element {{m}}[i][i] to {{s}}.`

   * **Chunks:** `["{{s}} += ", "{{m}}[i][i];"]`

2. **`mat-diag-anti` (`T1`)** — Pool: `{ m: ["mat", "g"], s: ["sum", "ans"], n: ["n", "cols"] }`

   * **Prompt:** `Add anti-diagonal element {{m}}[i][{{n}} - 1 - i] to {{s}}.`

   * **Chunks:** `["{{s}} += ", "{{m}}[i][{{n}} - 1 - i];"]`

3. **`mat-transpose-swap` (`T2`)** — Pool: `{ m: ["mat", "g", "grid"] }`

   * **Prompt:** `Transpose swap: swap {{m}}[i][j] with {{m}}[j][i].`

   * **Chunks:** `["swap({{m}}[i][j], ", "{{m}}[j][i]);"]`

4. **`mat-reverse-rows` (`T3`)** — Pool: `{ m: ["mat", "g", "grid"] }`

   * **Prompt:** `Loop over each row i of {{m}} and reverse {{m}}[i] in-place.`

   * **Chunks:** `["for (int i = 0; i < (int){{m}}.size(); i++) ", "reverse({{m}}[i].begin(), {{m}}[i].end());"]`

### Topic 3 Boss Tasks

#### Light Boss (2–3 lines)

1. **`boss-arr-light-1`**

   * **Prompt:** `Right-rotate vector nums by k using 3 reverse() calls (assume k < n).`

   * **Target:**

     ```cpp
     reverse(nums.begin(), nums.end());
     reverse(nums.begin(), nums.begin() + k);
     reverse(nums.begin() + k, nums.end());
     ```

   * **Chunks:** `["reverse(nums.begin(), nums.end());\n", "reverse(nums.begin(), nums.begin() + k);\n", "reverse(nums.begin() + k, nums.end());"]`

2. **`boss-arr-light-2`**

   * **Prompt:** `Create 1-indexed prefix sum vector pref of size n + 1 (filled with 0) and fill it from vector a.`

   * **Target:**

     ```cpp
     vector<int> pref(n + 1, 0);
     for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + a[i];
     ```

   * **Chunks:** `["vector<int> pref(n + 1, 0);\n", "for (int i = 0; i < n; i++) ", "pref[i + 1] = pref[i] + a[i];"]`

#### Hard Boss (5–7 lines)

1. **`boss-arr-hard-1`**

   * **Prompt:** `Kadane's max subarray sum on nums: start cur and best at nums[0], loop i from 1 to size - 1, and return best.`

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

   * **Prompt:** `Rotate n x n matrix mat 90 degrees clockwise: transpose upper triangle (j = i + 1), then reverse every row.`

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

# BAND 2 — PATTERNS & STRINGS (Topics 4–5)

## Topic 4: Simple Two Pointers

* **ID:** `cpp-two-pointers`

* **Band:** `2`

* **File:** `js/curriculum/topics/04_two_pointers.js`

### Subtopic 4.1: Read / Write Pointer (`tp-read-write`)

**Flashcard:**

* **Syntax:** `if (a[i] != 0) swap(a[w++], a[i]);` | `if (a[i] != a[w - 1]) a[w++] = a[i];`

* **Gotcha / Complexity:** `O(n)` time, `O(1)` space. `i` scans every element; `w` only advances when a valid element is kept.

* **Use Case:** Move zeroes to end, remove target value in-place, deduplicate sorted array.

**Blueprints:**

1. **`tp-move-zeroes` (`T1`)** — Pool: `{ a: ["a", "nums"], w: ["w", "j", "pos"] }`

   * **Prompt:** `Move zeroes: if {{a}}[i] != 0, swap {{a}}[{{w}}++] and {{a}}[i].`

   * **Chunks:** `["if ({{a}}[i] != 0) ", "swap({{a}}[{{w}}++], {{a}}[i]);"]`

2. **`tp-remove-val` (`T1`)** — Pool: `{ a: ["a", "nums"], w: ["w", "k"], val: ["val", "target"] }`

   * **Prompt:** `Remove {{val}}: if {{a}}[i] != {{val}}, copy {{a}}[i] into {{a}}[{{w}}++].`

   * **Chunks:** `["if ({{a}}[i] != {{val}}) ", "{{a}}[{{w}}++] = {{a}}[i];"]`

3. **`tp-dedup-sorted` (`T2`)** — Pool: `{ a: ["a", "nums"], w: ["w", "k"] }`

   * **Prompt:** `Remove duplicates: if {{a}}[i] != {{a}}[{{w}} - 1], copy {{a}}[i] into {{a}}[{{w}}++].`

   * **Chunks:** `["if ({{a}}[i] != {{a}}[{{w}} - 1]) ", "{{a}}[{{w}}++] = {{a}}[i];"]`

4. **`tp-keep-at-most-2` (`T3`)** — Pool: `{ a: ["a", "nums"], w: ["w", "k"] }`

   * **Prompt:** `Keep at most 2 duplicates: if {{w}} < 2 or {{a}}[i] != {{a}}[{{w}} - 2], copy {{a}}[i] into {{a}}[{{w}}++].`

   * **Chunks:** `["if ({{w}} < 2 || {{a}}[i] != {{a}}[{{w}} - 2]) ", "{{a}}[{{w}}++] = {{a}}[i];"]`

### Subtopic 4.2: Opposite-Ends Pointers (`tp-opposite`)

**Flashcard:**

* **Syntax:** `int l = 0, r = n - 1; while (l < r) { ... }`

* **Gotcha / Complexity:** In sorted pair sum, if `a[l] + a[r] < target` move `l++`, else `r--`. In container area, always move the **shorter** wall inward!

* **Use Case:** Reverse array, sorted Two Sum, Container With Most Water.

**Blueprints:**

1. **`tp-opp-init` (`T1`)** — Pool: `{ l: ["l", "left"], r: ["r", "right"], n: ["n", "(int)a.size()"] }` (matched: `l`/`r`, `left`/`right`)

   * **Prompt:** `Set two-pointer ends: int {{l}} = 0 and {{r}} = {{n}} - 1.`

   * **Chunks:** `["int {{l}} = 0, ", "{{r}} = {{n}} - 1;"]`

2. **`tp-opp-reverse` (`T1`)** — Pool: `{ a: ["a", "nums", "s"] }`

   * **Prompt:** `Swap {{a}}[l++] and {{a}}[r--].`

   * **Chunks:** `["swap({{a}}[l++], ", "{{a}}[r--]);"]`

3. **`tp-sorted-pair` (`T2`)** — Pool: `{ s: ["sum", "cur"], t: ["target", "k"] }`

   * **Prompt:** `Sorted pair sum: if {{s}} < {{t}} do l++, else do r--.`

   * **Chunks:** `["if ({{s}} < {{t}}) l++; ", "else r--;"]`

4. **`tp-water-area` (`T3`)** — Pool: `{ h: ["h", "height"], best: ["best", "ans"] }`

   * **Prompt:** `Update {{best}} with (r - l) * min({{h}}[l], {{h}}[r]), then move the shorter side inward.`

   * **Chunks:** `["{{best}} = max({{best}}, (r - l) * min({{h}}[l], {{h}}[r])); ", "if ({{h}}[l] < {{h}}[r]) l++; else r--;"]`

### Subtopic 4.3: Two-Array Merge & Intersection (`tp-two-arrays`)

**Flashcard:**

* **Syntax:** `while (i < n && j < m) { if (a[i] <= b[j]) res.push_back(a[i++]); else res.push_back(b[j++]); }`

* **Gotcha / Complexity:** Always drain remaining elements from both arrays after the `&&` loop! Merging in-place into `a` (with trailing zeros) works from the **back** (`k = m + n - 1`).

* **Use Case:** Merge two sorted arrays, sorted array intersection, squares of sorted array.

**Blueprints:**

1. **`tp-two-while` (`T1`)** — Pool: `{ n: ["n", "(int)a.size()"], m: ["m", "(int)b.size()"] }` (matched)

   * **Prompt:** `Loop while i < {{n}} and j < {{m}} (while-header).`

   * **Chunks:** `["while (i < {{n}} && ", "j < {{m}})"]`

2. **`tp-merge-step` (`T2`)** — Pool: `{ a: ["a", "v1"], b: ["b", "v2"], r: ["res", "out"] }`

   * **Prompt:** `If {{a}}[i] <= {{b}}[j] push {{a}}[i++] to {{r}}, else push {{b}}[j++] to {{r}}.`

   * **Chunks:** `["if ({{a}}[i] <= {{b}}[j]) {{r}}.push_back({{a}}[i++]); ", "else {{r}}.push_back({{b}}[j++]);"]`

3. **`tp-intersect-step` (`T2`)** — Pool: `{ a: ["a", "v1"], b: ["b", "v2"], r: ["res", "ans"] }`

   * **Prompt:** `Sorted intersection: if {{a}}[i] == {{b}}[j], push {{a}}[i] to {{r}} and increment both i and j.`

   * **Chunks:** `["if ({{a}}[i] == {{b}}[j]) ", "{ {{r}}.push_back({{a}}[i]); i++; j++; }"]`

4. **`tp-merge-back` (`T3`)** — Pool: `{ a: ["a", "nums1"], b: ["b", "nums2"] }`

   * **Prompt:** `Merge from back: set {{a}}[k--] to the larger of {{a}}[i--] or {{b}}[j--] using ternary.`

   * **Chunks:** `["{{a}}[k--] = ({{a}}[i] > {{b}}[j]) ? ", "{{a}}[i--] : {{b}}[j--];"]`

### Subtopic 4.4: Partition Pointers (`tp-partition`)

**Flashcard:**

* **Syntax:** `if (a[l] % 2 == 0) l++; else swap(a[l], a[r--]);`

* **Gotcha / Complexity:** When swapping with `r--` (or `high--` in 0/1/2 Dutch Flag), do **NOT** increment `l` / `mid` — the swapped-in element hasn't been checked yet!

* **Use Case:** Move evens before odds, sort 0s & 1s, sort 0s/1s/2s (Dutch National Flag).

**Blueprints:**

1. **`tp-even-odd` (`T1`)** — Pool: `{ a: ["a", "nums"] }`

   * **Prompt:** `Move evens left: if {{a}}[l] % 2 == 0 do l++, else swap {{a}}[l] with {{a}}[r--].`

   * **Chunks:** `["if ({{a}}[l] % 2 == 0) l++; ", "else swap({{a}}[l], {{a}}[r--]);"]`

2. **`tp-zero-one` (`T2`)** — Pool: `{ a: ["a", "nums"] }`

   * **Prompt:** `Sort 0s and 1s: if {{a}}[l] == 0 do l++, else swap {{a}}[l] with {{a}}[r--].`

   * **Chunks:** `["if ({{a}}[l] == 0) l++; ", "else swap({{a}}[l], {{a}}[r--]);"]`

3. **`tp-dnf-zero` (`T2`)** — Pool: `{ a: ["a", "nums"] }`

   * **Prompt:** `Sort 0/1/2: if {{a}}[mid] == 0, swap {{a}}[low++] and {{a}}[mid++].`

   * **Chunks:** `["if ({{a}}[mid] == 0) ", "swap({{a}}[low++], {{a}}[mid++]);"]`

4. **`tp-dnf-two` (`T3`)** — Pool: `{ a: ["a", "nums"] }`

   * **Prompt:** `Sort 0/1/2: else if {{a}}[mid] == 2, swap {{a}}[mid] and {{a}}[high--].`

   * **Chunks:** `["else if ({{a}}[mid] == 2) ", "swap({{a}}[mid], {{a}}[high--]);"]`

### Topic 4 Boss Tasks

#### Light Boss (2–3 lines)

1. **`boss-tp-light-1`**

   * **Prompt:** `Move all zeroes in vector nums to the end using write pointer w.`

   * **Target:**

     ```cpp
     int w = 0;
     for (int i = 0; i < (int)nums.size(); i++) {
         if (nums[i] != 0) swap(nums[w++], nums[i]);
     }
     ```

   * **Chunks:** `["int w = 0;\n", "for (int i = 0; i < (int)nums.size(); i++) {\n", "if (nums[i] != 0) swap(nums[w++], nums[i]);\n", "}"]`

2. **`boss-tp-light-2`**

   * **Prompt:** `Reverse vector a (size n) in-place using pointers l and r.`

   * **Target:**

     ```cpp
     int l = 0, r = n - 1;
     while (l < r) swap(a[l++], a[r--]);
     ```

   * **Chunks:** `["int l = 0, r = n - 1;\n", "while (l < r) ", "swap(a[l++], a[r--]);"]`

#### Hard Boss (5–7 lines)

1. **`boss-tp-hard-1`**

   * **Prompt:** `Two Sum on sorted vector a: return {l, r} where a[l] + a[r] == target, or {-1, -1} if not found.`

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

   * **Prompt:** `Sort vector a of 0s, 1s, and 2s in one pass using low, mid, and high pointers.`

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

## Topic 5: Strings (Core Concepts)

* **ID:** `cpp-strings`

* **Band:** `2`

* **File:** `js/curriculum/topics/05_strings.js`

### Subtopic 5.1: Core String Ops (`str-core`)

**Flashcard:**

* **Syntax:** `s.push_back(c);` | `s.substr(i, len);` | `if (s.find(t) != string::npos)`

* **Gotcha / Complexity:** Second arg of `substr(pos, len)` is **length**, NOT end index! Use `s.push_back(c)` (or `s += c`), NOT `s = s + c` (which copies the whole string every time).

* **Use Case:** Building strings, slicing substrings, searching for a pattern.

**Blueprints:**

1. **`str-size-empty` (`T1`)** — Pool: `{ s: ["s", "word", "str"], var: ["n", "len"] }`

   * **Prompt:** `Store the length of string {{s}} in int {{var}}.`

   * **Chunks:** `["int {{var}} = ", "{{s}}.size();"]`

2. **`str-push-char` (`T1`)** — Pool: `{ res: ["res", "ans", "cur"], c: ["c", "s[i]"] }`

   * **Prompt:** `Add character {{c}} to the end of string {{res}}.`

   * **Chunks:** `["{{res}}.push_back(", "{{c}});"]`

3. **`str-substr` (`T2`)** — Pool: `{ s: ["s", "str", "word"], i: ["i", "pos", "l"], len: ["len", "k"], out: ["sub", "res"] }`

   * **Prompt:** `Store substring of {{s}} starting at {{i}} with length {{len}} in string {{out}}.`

   * **Chunks:** `["string {{out}} = ", "{{s}}.substr({{i}}, ", "{{len}});"]`

4. **`str-find-npos` (`T2`)** — Uses `EXIST_FLIPS` × Pool: `{ s: ["s", "text"], t: ["t", "pat"] }`

   * **Prompt:** `Check if {{t}} {{stateWord}} string {{s}} using find() (if-header).`

   * **Chunks:** `["if ({{s}}.find({{t}}) ", "{{op}} ", "string::npos)"]`

5. **`str-pop-back` (`T1`)** — Pool: `{ s: ["s", "pref", "res"] }`

   * **Prompt:** `Remove the last character of string {{s}}.`

   * **Chunks:** `["{{s}}.pop_back();"]`

### Subtopic 5.2: Chars & Conversions (`str-chars`)

**Flashcard:**

* **Syntax:** `int d = c - '0';` | `int idx = c - 'a';` | `int x = stoi(s);` | `string s = to_string(x);`

* **Gotcha / Complexity:** Subtract `'0'` to turn digit char into `0..9`; subtract `'a'` to turn lowercase letter into `0..25`. `tolower(c)` converts uppercase to lowercase.

* **Use Case:** Digit parsing, frequency array indexing, int-to-string conversion.

**Blueprints:**

1. **`char-to-digit` (`T1`)** — Pool: `{ c: ["c", "s[i]"], d: ["d", "digit"] }`

   * **Prompt:** `Convert digit char {{c}} to int {{d}}.`

   * **Chunks:** `["int {{d}} = ", "{{c}} - '0';"]`

2. **`char-to-idx` (`T1`)** — Pool: `{ c: ["c", "s[i]"], idx: ["idx", "pos"] }`

   * **Prompt:** `Convert lowercase char {{c}} to 0..25 index int {{idx}}.`

   * **Chunks:** `["int {{idx}} = ", "{{c}} - 'a';"]`

3. **`str-stoi` (`T2`)** — Pool: `{ s: ["s", "tok", "numStr"], x: ["x", "val"] }`

   * **Prompt:** `Convert string {{s}} to int {{x}} using stoi.`

   * **Chunks:** `["int {{x}} = ", "stoi({{s}});"]`

4. **`str-to-string` (`T2`)** — Pool: `{ x: ["x", "num", "ans"], s: ["s", "res"] }`

   * **Prompt:** `Convert int {{x}} to string {{s}} using to_string.`

   * **Chunks:** `["string {{s}} = ", "to_string({{x}});"]`

5. **`char-alnum-lower` (`T3`)** — Pool: `{ s: ["s", "str"] }`

   * **Prompt:** `If tolower({{s}}[l]) != tolower({{s}}[r]), return false.`

   * **Chunks:** `["if (tolower({{s}}[l]) != ", "tolower({{s}}[r])) ", "return false;"]`

### Subtopic 5.3: Two-Pointer Strings (`str-two-ptr`)

**Flashcard:**

* **Syntax:** `if (s[l++] != s[r--]) return false;` | `while (l < r && !isalnum(s[l])) l++;`

* **Gotcha / Complexity:** Always check `l < r` inside inner skipping loops so `l` never crosses `r`!

* **Use Case:** Reverse string, palindrome check, skipping non-alphanumeric chars, common prefix.

**Blueprints:**

1. **`str-pal-step` (`T1`)** — Pool: `{ s: ["s", "word", "str"] }`

   * **Prompt:** `Palindrome check: if {{s}}[l++] != {{s}}[r--], return false.`

   * **Chunks:** `["if ({{s}}[l++] != ", "{{s}}[r--]) ", "return false;"]`

2. **`str-skip-spaces-back` (`T1`)** — Pool: `{ s: ["s", "str"], i: ["i", "r"] }`

   * **Prompt:** `Skip trailing spaces: while {{i}} >= 0 and {{s}}[{{i}}] == ' ', decrement {{i}}.`

   * **Chunks:** `["while ({{i}} >= 0 && ", "{{s}}[{{i}}] == ' ') ", "{{i}}--;"]`

3. **`str-skip-nonalnum` (`T2`)** — Pool: `{ s: ["s", "str"] }`

   * **Prompt:** `Skip non-alphanumeric chars: while l < r and !isalnum({{s}}[l]), do l++.`

   * **Chunks:** `["while (l < r && ", "!isalnum({{s}}[l])) ", "l++;"]`

4. **`str-lcp-shrink` (`T3`)** — Pool: `{ p: ["pref", "ans"], w: ["strs[i]", "w"] }`

   * **Prompt:** `While {{w}} does not start with {{p}}, pop the last char of {{p}}.`

   * **Chunks:** `["while ({{w}}.find({{p}}) != 0) ", "{{p}}.pop_back();"]`

### Subtopic 5.4: Char Frequency & Words (`str-freq-words`)

**Flashcard:**

* **Syntax:** `vector<int> cnt(26, 0); cnt[c - 'a']++;` | `stringstream ss(s); while (ss >> w)`

* **Gotcha / Complexity:** For lowercase anagram checks, `vector<int> cnt(26, 0)` is faster and simpler than a map. `ss >> w` automatically skips extra spaces!

* **Use Case:** Valid Anagram, character frequency counts, splitting words by whitespace.

**Blueprints:**

1. **`str-cnt26-decl` (`T1`)** — Pool: `{ cnt: ["cnt", "freq"] }`

   * **Prompt:** `Create int vector {{cnt}} of size 26 filled with 0.`

   * **Chunks:** `["vector<int> {{cnt}}(", "26, 0);"]`

2. **`str-cnt26-inc` (`T1`)** — Pool: `{ cnt: ["cnt", "freq"], c: ["c", "s[i]"] }`

   * **Prompt:** `Increment the count for lowercase char {{c}} in {{cnt}}.`

   * **Chunks:** `["{{cnt}}[{{c}} - 'a']++;"]`

3. **`str-anagram-diff` (`T2`)** — Pool: `{ cnt: ["cnt", "freq"], s: ["s", "a"], t: ["t", "b"] }`

   * **Prompt:** `Increment {{cnt}} for {{s}}[i] and decrement {{cnt}} for {{t}}[i].`

   * **Chunks:** `["{{cnt}}[{{s}}[i] - 'a']++; ", "{{cnt}}[{{t}}[i] - 'a']--;"]`

4. **`str-ss-while` (`T3`)** — Pool: `{ ss: ["ss", "in"], s: ["s", "line"], w: ["w", "word"] }`

   * **Prompt:** `Create stringstream {{ss}} from {{s}}, then write the while-header reading words into {{w}}.`

   * **Chunks:** `["stringstream {{ss}}({{s}}); ", "while ({{ss}} >> {{w}})"]`

### Topic 5 Boss Tasks

#### Light Boss (2–3 lines)

1. **`boss-str-light-1`**

   * **Prompt:** `Check if string s is a palindrome using pointers l and r, returning true if it matches.`

   * **Target:**

     ```cpp
     int l = 0, r = (int)s.size() - 1;
     while (l < r) if (s[l++] != s[r--]) return false;
     return true;
     ```

   * **Chunks:** `["int l = 0, r = (int)s.size() - 1;\n", "while (l < r) ", "if (s[l++] != s[r--]) return false;\n", "return true;"]`

2. **`boss-str-light-2`**

   * **Prompt:** `Count all lowercase letters in string s using vector<int> cnt(26, 0).`

   * **Target:**

     ```cpp
     vector<int> cnt(26, 0);
     for (char c : s) cnt[c - 'a']++;
     ```

   * **Chunks:** `["vector<int> cnt(26, 0);\n", "for (char c : s) ", "cnt[c - 'a']++;"]`

#### Hard Boss (5–7 lines)

1. **`boss-str-hard-1`**

   * **Prompt:** `Check if lowercase strings s and t (same length) are anagrams using vector<int> cnt(26, 0).`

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

   * **Prompt:** `Return the length of the last word in string s by skipping trailing spaces from the end, then counting non-space chars.`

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

## Master Topic Registry (`js/curriculum/topics/index.js`)

| \# | Topic ID | Title | Band | Subtopics | Blueprints | Light Boss | Hard Boss |
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- |
| 1 | `cpp-stl-basics` | Vectors, Pairs & Basic STL | 1 | 5 | 29 | 2 | 2 |
| 2 | `cpp-sorting` | Core Sorting & STL Sort | 1 | 6 | 26 | 2 | 2 |
| 3 | `cpp-arrays` | Arrays (Core Concepts) | 1 | 4 | 16 | 2 | 2 |
| 4 | `cpp-two-pointers` | Simple Two Pointers | 2 | 4 | 16 | 2 | 2 |
| 5 | `cpp-strings` | Strings (Core Concepts) | 2 | 4 | 18 | 2 | 2 |
| **Total** | **5 Core Topics (v1)** | | **2 Bands** | **23** | **105** | **10** | **10** |

## Implementation Verification Checklist (For `agy`)

1. **Clean v1 Registry:** Register only `01_stl_basics.js` through `05_strings.js` in `js/curriculum/topics/index.js` (remove any leftover `06`–`08` files).

2. **Exact Chunk Join:** Assert `chunks.join("") === target` on every generated question before handing it to `inputValidator.js`.

3. **Matched Slot Tuples:** Blueprints marked `(matched)` MUST pick aligned tuples (e.g., `front`↔`first`, `l`/`r`↔`left`/`right`, `max_element`↔`mx`), never independent Cartesian products.

4. **No Lambdas / Structured Bindings in `T1`/`T2`:** All `T1` and `T2` tasks use plain loops and `.first`/`.second`.

5. **Dynamic Boss Selection:** Check `recentBlindWindow` (`length === 3 && blindCount >= 2`) to pick `bossTasks.hard` (`5–7` lines) vs `bossTasks.light` (`2–3` lines).

6. **Extensible for v2:** Binary Search, Hashing, Bitwise/XOR, Recursion, and Linked Lists can be dropped in later as `06_*.js`+ without touching the engine.