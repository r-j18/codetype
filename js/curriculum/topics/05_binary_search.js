// Topic 5: Binary Search (Band 2 — Search & Strings)
// 6 subtopics, 24 blueprints, 4 boss tasks

export const TOPIC_05_BINARY_SEARCH = {
  id: "05_binary_search",
  codeId: "cpp-binary-search",
  title: "Binary Search",
  shortTitle: "Binary Search",
  band: 2,
  order: 5,
  subtopics: [
    {
      id: "bs-basic",
      topicId: "05_binary_search",
      title: "Standard 1D Loop & Overflow-Safe Mid",
      flashcard: {
        syntax: "while (l <= r) { int mid = l + (r - l) / 2; ... }",
        gotcha: "O(log n). (l + r) / 2 overflows when l + r > INT_MAX — always use l + (r - l) / 2.",
        useCase: "Classic sorted lookup, floor/ceil in sorted array, search insert position."
      },
      blueprints: [
        {
          id: "bs-mid-safe",
          subtopicId: "bs-basic",
          tier: 1,
          pool: [
            { key: "int_lr", type: "int",       l: "l",   r: "r" },
            { key: "int_lh", type: "int",       l: "low", r: "high" },
            { key: "ll_lr",  type: "long long", l: "l",   r: "r" },
            { key: "ll_lh",  type: "long long", l: "low", r: "high" }
          ],
          promptTpl: "Compute overflow-safe midpoint mid of type {{type}} from bounds {{l}} and {{r}}.",
          chunkTpls: ["{{type}} mid = ", "{{l}} + ({{r}} - {{l}}) ", "/ 2;"]
        },
        {
          id: "bs-while-closed",
          subtopicId: "bs-basic",
          tier: 1,
          pool: [
            { key: "lr", l: "l",   r: "r" },
            { key: "lh", l: "low", r: "high" }
          ],
          promptTpl: "Write the standard inclusive binary search while-header for bounds {{l}} and {{r}}.",
          chunkTpls: ["while ({{l}} <= {{r}})"]
        },
        {
          id: "bs-shrink-branch",
          subtopicId: "bs-basic",
          tier: 2,
          pool: { a: ["a", "nums", "arr"], t: ["target", "x"] },
          promptTpl: "Shrink binary search bounds: if {{a}}[mid] < {{t}} move l right, else move r left.",
          chunkTpls: ["if ({{a}}[mid] < {{t}}) l = mid + 1; ", "else r = mid - 1;"]
        },
        {
          id: "bs-floor-ceil",
          subtopicId: "bs-basic",
          tier: 3,
          pool: [
            { key: "ceil_ax",    a: "a",    x: "x",      op: ">=", move: "r = mid - 1;", word: "ceil (smallest >= x)" },
            { key: "floor_ax",   a: "a",    x: "x",      op: "<=", move: "l = mid + 1;", word: "floor (largest <= x)" },
            { key: "ceil_nt",    a: "nums", x: "target", op: ">=", move: "r = mid - 1;", word: "ceil (smallest >= x)" },
            { key: "floor_nt",   a: "nums", x: "target", op: "<=", move: "l = mid + 1;", word: "floor (largest <= x)" }
          ],
          promptTpl: "Record candidate ans = mid and tighten bounds to find {{word}} in sorted {{a}}.",
          chunkTpls: ["if ({{a}}[mid] {{op}} {{x}}) ", "{ ans = mid; {{move}} }"]
        }
      ]
    },
    {
      id: "bs-stl-bounds",
      topicId: "05_binary_search",
      title: "STL lower_bound, upper_bound & Frequencies",
      flashcard: {
        syntax: "int idx = lower_bound(v.begin(), v.end(), x) - v.begin(); | int cnt = upper_bound(...) - lower_bound(...);",
        gotcha: "lower_bound = first >= x; upper_bound = first > x. Subtract v.begin() for index, and ALWAYS check idx < n && v[idx] == x before assuming x exists!",
        useCase: "First/last occurrence, count occurrences in sorted array, search insert position."
      },
      blueprints: [
        {
          id: "stl-lb-ub-idx",
          subtopicId: "bs-stl-bounds",
          tier: 1,
          pool: [
            { key: "lb_vx", fn: "lower_bound", rel: ">= ", v: "v",    x: "x" },
            { key: "ub_vx", fn: "upper_bound", rel: "> ",  v: "v",    x: "x" },
            { key: "lb_nt", fn: "lower_bound", rel: ">= ", v: "nums", x: "target" },
            { key: "ub_nt", fn: "upper_bound", rel: "> ",  v: "nums", x: "target" },
            { key: "lb_ak", fn: "lower_bound", rel: ">= ", v: "a",    x: "k" },
            { key: "ub_ak", fn: "upper_bound", rel: "> ",  v: "a",    x: "k" }
          ],
          promptTpl: "Find the 0-based index idx of the first element {{rel}}{{x}} in sorted vector {{v}}.",
          chunkTpls: ["int idx = ", "{{fn}}({{v}}.begin(), {{v}}.end(), {{x}}) ", "- {{v}}.begin();"]
        },
        {
          id: "stl-binsearch",
          subtopicId: "bs-stl-bounds",
          tier: 1,
          pool: { v: ["v", "nums", "a"], x: ["x", "target"] },
          promptTpl: "Check if {{x}} exists in sorted vector {{v}} using STL binary_search into bool found.",
          chunkTpls: ["bool found = ", "binary_search({{v}}.begin(), ", "{{v}}.end(), {{x}});"]
        },
        {
          id: "stl-freq-sorted",
          subtopicId: "bs-stl-bounds",
          tier: 2,
          pool: { v: ["v", "nums", "a"], x: ["x", "target"] },
          promptTpl: "Count occurrences of {{x}} in sorted vector {{v}} in O(log n) into int cnt using upper_bound and lower_bound.",
          chunkTpls: [
            "int cnt = ",
            "upper_bound({{v}}.begin(), {{v}}.end(), {{x}}) ",
            "- lower_bound({{v}}.begin(), {{v}}.end(), {{x}});"
          ]
        },
        {
          id: "stl-first-valid",
          subtopicId: "bs-stl-bounds",
          tier: 3,
          pool: { v: ["v", "nums", "a"], x: ["x", "target"] },
          promptTpl: "Guard that lower_bound index idx actually found {{x}} in {{v}} (otherwise return -1).",
          chunkTpls: ["if (idx == (int){{v}}.size() || ", "{{v}}[idx] != {{x}}) ", "return -1;"]
        }
      ]
    },
    {
      id: "bs-rotated",
      topicId: "05_binary_search",
      title: "Rotated Sorted Arrays",
      flashcard: {
        syntax: "if (a[l] <= a[mid]) { /* left half sorted */ } | if (a[l] == a[mid] && a[mid] == a[r]) { l++; r--; continue; }",
        gotcha: "In any rotated array with unique elements, at least one half ([l..mid] or [mid..r]) is guaranteed sorted. With duplicates (Rotated II), shrink l++, r-- when all three match.",
        useCase: "Search in Rotated Sorted Array I & II, Find Minimum in Rotated Sorted Array, Rotation Count."
      },
      blueprints: [
        {
          id: "rot-left-sorted",
          subtopicId: "bs-rotated",
          tier: 1,
          pool: { a: ["a", "nums", "arr"] },
          promptTpl: "Check if the left half [l..mid] of rotated array {{a}} is sorted.",
          chunkTpls: ["if ({{a}}[l] <= {{a}}[mid])"]
        },
        {
          id: "rot-in-left",
          subtopicId: "bs-rotated",
          tier: 2,
          pool: { a: ["a", "nums"], t: ["target", "x"] },
          promptTpl: "Assuming left half [l..mid] is sorted, check if {{t}} lies in [{{a}}[l], {{a}}[mid]) and shrink bounds.",
          chunkTpls: ["if ({{a}}[l] <= {{t}} && {{t}} < {{a}}[mid]) ", "r = mid - 1; ", "else l = mid + 1;"]
        },
        {
          id: "rot-dup-shrink",
          subtopicId: "bs-rotated",
          tier: 2,
          pool: { a: ["a", "nums"] },
          promptTpl: "Handle the ambiguous duplicate case in Rotated Sorted Array II when {{a}}[l], {{a}}[mid], and {{a}}[r] are equal.",
          chunkTpls: ["if ({{a}}[l] == {{a}}[mid] && ", "{{a}}[mid] == {{a}}[r]) ", "{ l++; r--; continue; }"]
        },
        {
          id: "rot-find-min",
          subtopicId: "bs-rotated",
          tier: 3,
          pool: { a: ["a", "nums"] },
          promptTpl: "In Find Minimum in Rotated Sorted Array (unique, while l < r), update bounds comparing {{a}}[mid] and {{a}}[r].",
          chunkTpls: ["if ({{a}}[mid] > {{a}}[r]) ", "l = mid + 1; ", "else r = mid;"]
        }
      ]
    },
    {
      id: "bs-peak-single",
      topicId: "05_binary_search",
      title: "Peak & Single Element Patterns",
      flashcard: {
        syntax: "if (a[mid] < a[mid + 1]) l = mid + 1; else r = mid; | if (a[mid] == a[mid ^ 1]) l = mid + 1;",
        gotcha: "mid ^ 1 flips even<->odd (0<->1, 2<->3): before the single element, every pair aligns on (even, odd) so a[mid] == a[mid ^ 1] is true!",
        useCase: "Find Peak Element, Single Element in a Sorted Array."
      },
      blueprints: [
        {
          id: "peak-slope",
          subtopicId: "bs-peak-single",
          tier: 1,
          pool: { a: ["a", "nums", "arr"] },
          promptTpl: "In Find Peak Element (while l < r), move right on an upward slope {{a}}[mid] < {{a}}[mid + 1], else keep mid.",
          chunkTpls: ["if ({{a}}[mid] < {{a}}[mid + 1]) ", "l = mid + 1; ", "else r = mid;"]
        },
        {
          id: "peak-exact-check",
          subtopicId: "bs-peak-single",
          tier: 2,
          pool: { a: ["a", "nums", "arr"] },
          promptTpl: "Check if interior index mid is strictly greater than both neighbors in {{a}} and return mid.",
          chunkTpls: ["if ({{a}}[mid] > {{a}}[mid - 1] && ", "{{a}}[mid] > {{a}}[mid + 1]) ", "return mid;"]
        },
        {
          id: "single-xor-pair",
          subtopicId: "bs-peak-single",
          tier: 2,
          pool: { a: ["a", "nums"] },
          promptTpl: "In Single Element in Sorted Array (while l < r), use the mid ^ 1 parity trick to decide whether to go right or left.",
          chunkTpls: ["if ({{a}}[mid] == {{a}}[mid ^ 1]) ", "l = mid + 1; ", "else r = mid;"]
        },
        {
          id: "single-even-align",
          subtopicId: "bs-peak-single",
          tier: 3,
          pool: { a: ["a", "nums"] },
          promptTpl: "Align mid to an even index (if odd, decrement) then check if pair {{a}}[mid] == {{a}}[mid + 1] holds.",
          chunkTpls: ["if (mid % 2 == 1) mid--; ", "if ({{a}}[mid] == {{a}}[mid + 1]) l = mid + 2; ", "else r = mid;"]
        }
      ]
    },
    {
      id: "bs-on-answer",
      topicId: "05_binary_search",
      title: "Binary Search on Answer",
      flashcard: {
        syntax: "if (canDo(mid)) { ans = mid; r = mid - 1; } else l = mid + 1;",
        gotcha: "Minimize valid answer -> go left (r = mid - 1) on true. Maximize valid answer (Aggressive Cows) -> go right (l = mid + 1) on true. Avoid mid * mid overflow via 1LL * mid * mid.",
        useCase: "Sqrt(x), Koko Eating Bananas, Ship Packages, Allocate Books, Aggressive Cows, Painters Partition."
      },
      blueprints: [
        {
          id: "bsa-minimize",
          subtopicId: "bs-on-answer",
          tier: 1,
          pool: { fn: ["canShip", "possible", "ok"], var: ["ans", "res"] },
          promptTpl: "Binary Search on Answer (minimize): if {{fn}}(mid) is true, save {{var}} and search smaller; else search larger.",
          chunkTpls: ["if ({{fn}}(mid)) ", "{ {{var}} = mid; r = mid - 1; } ", "else l = mid + 1;"]
        },
        {
          id: "bsa-maximize",
          subtopicId: "bs-on-answer",
          tier: 1,
          pool: { fn: ["canPlace", "possible", "ok"], var: ["ans", "best"] },
          promptTpl: "Binary Search on Answer (maximize, e.g. Aggressive Cows): if {{fn}}(mid) is true, save {{var}} and search larger.",
          chunkTpls: ["if ({{fn}}(mid)) ", "{ {{var}} = mid; l = mid + 1; } ", "else r = mid - 1;"]
        },
        {
          id: "bsa-sqrt-safe",
          subtopicId: "bs-on-answer",
          tier: 2,
          pool: { x: ["x", "n"] },
          promptTpl: "Write the overflow-safe square-root check comparing mid^2 <= {{x}} using 64-bit multiplication.",
          chunkTpls: ["if (1LL * mid * mid <= {{x}}) ", "{ ans = mid; l = mid + 1; } ", "else r = mid - 1;"]
        },
        {
          id: "bsa-koko-hours",
          subtopicId: "bs-on-answer",
          tier: 3,
          pool: { p: ["p", "x"], mid: ["mid", "k"], h: ["hours", "cnt"] },
          promptTpl: "Accumulate ceiling hours needed for pile {{p}} at eating speed {{mid}} into long long {{h}}.",
          chunkTpls: ["{{h}} += ", "({{p}} + {{mid}} - 1) ", "/ {{mid}};"]
        }
      ]
    },
    {
      id: "bs-2d",
      topicId: "05_binary_search",
      title: "2D Matrix Binary Search",
      flashcard: {
        syntax: "int r = mid / m, c = mid % m; | if (mat[r][c] > target) c--; else r++;",
        gotcha: "Flattened 2D BS (Search 2D Matrix I): m = columns (NOT rows!), range [0, n * m - 1]. Staircase Search (Matrix II): start at top-right (0, m - 1), O(n + m).",
        useCase: "Search a 2D Matrix I & II, Row with Maximum 1s, Find a Peak Element II."
      },
      blueprints: [
        {
          id: "bs2d-coords",
          subtopicId: "bs-2d",
          tier: 1,
          pool: [
            { key: "mrc",     m: "m",    r: "r",   c: "c" },
            { key: "colrow",  m: "cols", r: "row", c: "col" }
          ],
          promptTpl: "Convert flattened index mid into 2D coordinates {{r}} and {{c}} for a matrix with {{m}} columns.",
          chunkTpls: ["int {{r}} = mid / {{m}}, ", "{{c}} = mid % {{m}};"]
        },
        {
          id: "bs2d-bounds",
          subtopicId: "bs-2d",
          tier: 1,
          pool: [
            { key: "nm",       n: "n",    m: "m" },
            { key: "rowscols", n: "rows", m: "cols" }
          ],
          promptTpl: "Initialize flattened binary search bounds l and r for an {{n}} x {{m}} matrix.",
          chunkTpls: ["int l = 0, ", "r = {{n}} * {{m}} - 1;"]
        },
        {
          id: "bs2d-staircase",
          subtopicId: "bs-2d",
          tier: 2,
          pool: { mat: ["mat", "matrix"], t: ["target", "x"] },
          promptTpl: "In Search 2D Matrix II (starting top-right), shrink column if {{mat}}[r][c] > {{t}}, else advance row.",
          chunkTpls: ["if ({{mat}}[r][c] > {{t}}) c--; ", "else r++;"]
        },
        {
          id: "bs2d-row-ones",
          subtopicId: "bs-2d",
          tier: 3,
          pool: [
            { key: "mati_m",   row: "mat[i]", m: "m" },
            { key: "row_cols", row: "row",    m: "cols" },
            { key: "row_m",    row: "row",    m: "m" }
          ],
          promptTpl: "Count the number of 1s in sorted binary row {{row}} of length {{m}} using lower_bound into int ones.",
          chunkTpls: ["int ones = {{m}} - ", "(lower_bound({{row}}.begin(), {{row}}.end(), 1) ", "- {{row}}.begin());"]
        }
      ]
    }
  ],
  bossTasks: [
    {
      id: "boss-bs-1",
      topicId: "05_binary_search",
      subtopicId: "bs-rotated",
      isBoss: true,
      tier: 3,
      promptTpl: "Search target in unique rotated sorted array nums: write the mid calculation, exact match return, and left-sorted branch.",
      chunkTpls: [
        "int mid = l + (r - l) / 2;\n",
        "if (nums[mid] == target) return mid;\n",
        "if (nums[l] <= nums[mid]) {\n",
        "    if (nums[l] <= target && target < nums[mid]) r = mid - 1;\n",
        "    else l = mid + 1;\n",
        "}"
      ]
    },
    {
      id: "boss-bs-2",
      topicId: "05_binary_search",
      subtopicId: "bs-on-answer",
      isBoss: true,
      tier: 3,
      promptTpl: "Koko Eating Bananas predicate loop: given piles and speed mid, sum ceiling hours into long long hrs and return hrs <= h.",
      chunkTpls: [
        "long long hrs = 0;\n",
        "for (int p : piles) ",
        "hrs += (p + mid - 1) / mid;\n",
        "return hrs <= h;"
      ]
    },
    {
      id: "boss-bs-3",
      topicId: "05_binary_search",
      subtopicId: "bs-2d",
      isBoss: true,
      tier: 3,
      promptTpl: "Search target in strictly sorted n x m matrix mat using flattened binary search (inside while l <= r).",
      chunkTpls: [
        "int mid = l + (r - l) / 2;\n",
        "int val = mat[mid / m][mid % m];\n",
        "if (val == target) return true;\n",
        "if (val < target) l = mid + 1;\n",
        "else r = mid - 1;"
      ]
    },
    {
      id: "boss-bs-4",
      topicId: "05_binary_search",
      subtopicId: "bs-stl-bounds",
      isBoss: true,
      tier: 3,
      promptTpl: "Find first and last occurrence of x in sorted vector a using lower_bound and upper_bound; return {-1, -1} if missing.",
      chunkTpls: [
        "int first = lower_bound(a.begin(), a.end(), x) - a.begin();\n",
        "if (first == (int)a.size() || a[first] != x) return {-1, -1};\n",
        "int last = upper_bound(a.begin(), a.end(), x) - a.begin() - 1;"
      ]
    }
  ]
};
