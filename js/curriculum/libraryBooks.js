// Archival Library 10-Volume C++17/20 Handbook Data
// Each volume maps to a live CodeType topicId and each chapter to its subtopicId.
// Mastery percentages & spine pips are computed live from js/storage.js (never hardcoded).

export const BOOKS = [
  {
    "id": "stl_basics",
    "roman": "I",
    "title": "STL Basics",
    "band": 1,
    "color": "#3d5245",
    "h": "90%",
    "mentalModel": "Master C++17/20 standard containers so memory management never slows down your algorithm.",
    "chapters": [
      {
        "title": "Vectors",
        "subtitle": "Contiguous dynamic arrays & safe sizing",
        "trigger": "Default sequence container for DP tables, result lists, and O(1) random access.",
        "diagramTitle": "Contiguous Buffer & Amortized Growth",
        "diagram": "idx:   0    1    2\nmem: [ 4 ][ 7 ][ 2 ] <-- push_back(x) O(1)\nsize = 3, cap = 4 (doubles when full)",
        "complexity": [
          [
            "push_back / pop_back",
            "O(1) amort."
          ],
          [
            "Random access v[i]",
            "O(1)"
          ],
          [
            "insert / erase mid",
            "O(n)"
          ]
        ],
        "gotchas": [
          "(n, val) is size + fill; {n, val} is a 2-element vector.",
          "Cast (int)v.size() before subtracting to avoid unsigned wrap."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Init & Append",
            "code": "vector<int> v(n, 0);\nv.push_back(x);\nint len = (int)v.size();"
          },
          {
            "tier": "T2 Pattern",
            "name": "Safe Pop & Back",
            "code": "if (!v.empty()) {\n  int last = v.back();\n  v.pop_back();\n}"
          }
        ],
        "subtopicId": "stl-vectors"
      },
      {
        "title": "2D Vectors",
        "subtitle": "Grids, DP matrices & adjacency lists",
        "trigger": "Reach for 2D vectors for R×C matrix traversals, 2D DP states, and graph adjacency lists.",
        "diagramTitle": "Row-Major Matrix Layout",
        "diagram": "grid[0]: [ 0, 0, 0 ]\ngrid[1]: [ 0, 0, 0 ]  R = grid.size()\ngrid[2]: [ 0, 0, 0 ]  C = grid[0].size()",
        "complexity": [
          [
            "Allocate R×C grid",
            "O(R · C)"
          ],
          [
            "Cell access grid[r][c]",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Always check !grid.empty() before reading grid[0].size().",
          "Pass 2D vectors by reference (vector<vector<int>>& g) to avoid copies."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "R×C Grid Init",
            "code": "vector<vector<int>> g(R, vector<int>(C, -1));"
          },
          {
            "tier": "T2 Pattern",
            "name": "4-Directional Step",
            "code": "int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};\nfor (int d = 0; d < 4; d++) {\n  int nr = r + dr[d], nc = c + dc[d];\n}"
          }
        ],
        "subtopicId": "stl-2d-vectors"
      },
      {
        "title": "Pairs & Sets",
        "subtitle": "Ordered pairs & balanced BST sets",
        "trigger": "Use pair for coordinates/edges; use set when you need sorted unique keys with O(log n) bounds.",
        "diagramTitle": "std::set Red-Black Tree Order",
        "diagram": "set<int> s = {2, 5, 9};\ns.lower_bound(4) --> points to 5\ns.begin() = min, *s.rbegin() = max",
        "complexity": [
          [
            "set insert / erase / count",
            "O(log n)"
          ],
          [
            "set lower_bound",
            "O(log n)"
          ]
        ],
        "gotchas": [
          "Prefer s.lower_bound(x) over std::lower_bound(s.begin(), s.end(), x) (O(n) on trees!).",
          "Pair comparisons compare .first first, then .second."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Pair & Vector of Pairs",
            "code": "pair<int, int> p = {r, c};\nvector<pair<int, int>> edges;\nedges.push_back({u, w});"
          },
          {
            "tier": "T3 Idiom",
            "name": "Set Min/Max & Bound",
            "code": "set<int> s;\ns.insert(x);\nauto it = s.lower_bound(target);"
          }
        ],
        "subtopicId": "stl-pairs"
      },
      {
        "title": "Stacks, Queues & PQ",
        "subtitle": "LIFO, FIFO & binary heap priority queues",
        "trigger": "Stack for matching/monotonic scans, queue for BFS levels, priority_queue for Top-K & Dijkstra.",
        "diagramTitle": "Max-Heap vs Min-Heap",
        "diagram": "Max-Heap: priority_queue<int> pq;\nMin-Heap: priority_queue<int, vector<int>,\n                         greater<int>> minH;",
        "complexity": [
          [
            "stack / queue push & pop",
            "O(1)"
          ],
          [
            "priority_queue push / pop",
            "O(log n)"
          ],
          [
            "priority_queue top()",
            "O(1)"
          ]
        ],
        "gotchas": [
          "pop() returns void—always read top() or front() before popping.",
          "priority_queue is a max-heap by default."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "BFS Level Loop",
            "code": "queue<int> q;\nq.push(src);\nwhile (!q.empty()) {\n  int u = q.front(); q.pop();\n}"
          },
          {
            "tier": "T3 Idiom",
            "name": "Min-Heap Top-K",
            "code": "priority_queue<int, vector<int>, greater<int>> pq;\nfor (int x : nums) {\n  pq.push(x);\n  if ((int)pq.size() > k) pq.pop();\n}"
          }
        ],
        "subtopicId": "stl-stacks-queues-sets"
      }
    ],
    "cheatSheet": [
      [
        "vector<int> v(n, 0);",
        "size n, fill 0 · O(n)"
      ],
      [
        "v.push_back(x); v.pop_back();",
        "end ops · O(1)"
      ],
      [
        "vector<vector<int>> g(R, vector<int>(C));",
        "2D grid · O(RC)"
      ],
      [
        "set<int> s; s.lower_bound(x);",
        "sorted BST · O(log n)"
      ],
      [
        "priority_queue<int, vector<int>, greater<int>>",
        "min-heap · O(log n)"
      ]
    ],
    "boss": {
      "title": "Kth Largest Element (Min-Heap)",
      "complexity": "O(n log k) time · O(k) space",
      "code": "priority_queue<int, vector<int>, greater<int>> pq;\nfor (int x : nums) {\n  pq.push(x);\n  if ((int)pq.size() > k) {\n    pq.pop();\n  }\n}\nreturn pq.top();",
      "notes": [
        "Min-heap keeps the k largest elements seen so far.",
        "Evicting when size > k ensures the smallest of the top k sits at top().",
        "Cast pq.size() to int for clean comparison with k."
      ]
    },
    "topicId": "01_stl_basics"
  },
  {
    "id": "sorting",
    "roman": "II",
    "title": "Sorting",
    "band": 1,
    "color": "#3e4c59",
    "h": "82%",
    "mentalModel": "Sorting turns chaotic scans into adjacent duplicates, aligned intervals, and greedy order.",
    "chapters": [
      {
        "title": "Elementary Sorts",
        "subtitle": "Insertion, bubble & selection mechanics",
        "trigger": "Insertion sort shines on nearly-sorted arrays and small subarrays (used inside Introsort).",
        "diagramTitle": "Insertion Sort Shift",
        "diagram": "[ 2, 5, 8 | 4 ]  key = 4\n[ 2, 4, 5, 8 ]   shift > key right",
        "complexity": [
          [
            "Worst / Average",
            "O(n²)"
          ],
          [
            "Best (nearly sorted)",
            "O(n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Guard j >= 0 BEFORE accessing a[j] inside the while condition.",
          "Selection sort is not stable; insertion sort is stable."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Insertion Sort Core",
            "code": "for (int i = 1; i < n; i++) {\n  int key = a[i], j = i - 1;\n  while (j >= 0 && a[j] > key) {\n    a[j + 1] = a[j]; j--;\n  }\n  a[j + 1] = key;\n}"
          }
        ],
        "subtopicId": "sort-selection"
      },
      {
        "title": "Merge Sort",
        "subtitle": "Divide, conquer & count inversions",
        "trigger": "Guaranteed O(n log n) stable sort; essential for counting inversions and sorting linked lists.",
        "diagramTitle": "Split & Merge Halves",
        "diagram": "[5, 2, 4, 1] -> [5, 2] | [4, 1]\nmerge: [2, 5] + [1, 4] => [1, 2, 4, 5]",
        "complexity": [
          [
            "Time (all cases)",
            "O(n log n)"
          ],
          [
            "Auxiliary Space",
            "O(n)"
          ]
        ],
        "gotchas": [
          "Use l + (r - l) / 2 to compute mid safely.",
          "Always copy remaining tail elements from both halves."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Merge Two Halves",
            "code": "vector<int> tmp;\nint i = l, j = mid + 1;\nwhile (i <= mid && j <= r)\n  tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);\nwhile (i <= mid) tmp.push_back(a[i++]);\nwhile (j <= r) tmp.push_back(a[j++]);"
          }
        ],
        "subtopicId": "sort-merge"
      },
      {
        "title": "Quick Sort",
        "subtitle": "Lomuto partition & Quickselect Kth",
        "trigger": "In-place O(n log n) average sort; partition logic powers O(n) average Quickselect.",
        "diagramTitle": "Lomuto Partition Around Pivot",
        "diagram": "[ <= pivot | > pivot | unseen | pivot ]\n             p         j",
        "complexity": [
          [
            "Average Time",
            "O(n log n)"
          ],
          [
            "Worst Time",
            "O(n²)"
          ],
          [
            "Stack Space",
            "O(log n)"
          ]
        ],
        "gotchas": [
          "Pick a random pivot on adversarial sorted inputs to avoid O(n²).",
          "Swap pivot into index p at the end of partition."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Lomuto Partition",
            "code": "int pivot = a[r], p = l;\nfor (int j = l; j < r; j++) {\n  if (a[j] <= pivot) swap(a[p++], a[j]);\n}\nswap(a[p], a[r]);\nreturn p;"
          }
        ],
        "subtopicId": "sort-quick-stl"
      },
      {
        "title": "STL sort & Lambdas",
        "subtitle": "Custom comparators & erase-unique",
        "trigger": "Interval merging, custom tie-breakers, and fast in-place deduplication.",
        "diagramTitle": "Strict Weak Ordering Rule",
        "diagram": "comp(a, b) == true  ==>  a comes BEFORE b\ncomp(a, a) MUST be false (never <= or >=)",
        "complexity": [
          [
            "std::sort / stable_sort",
            "O(n log n)"
          ],
          [
            "unique + erase",
            "O(n)"
          ]
        ],
        "gotchas": [
          "Returning a <= b in a lambda comparator causes undefined behavior/crashes.",
          "Pass objects by const& in lambdas to avoid O(n) copies per compare."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Ascending & Descending",
            "code": "sort(v.begin(), v.end());\nsort(v.begin(), v.end(), greater<int>());"
          },
          {
            "tier": "T3 Idiom",
            "name": "Lambda & Erase-Unique",
            "code": "sort(iv.begin(), iv.end(), [](const auto& a, const auto& b) {\n  return a[0] < b[0];\n});\nv.erase(unique(v.begin(), v.end()), v.end());"
          }
        ],
        "subtopicId": "sort-quick-stl"
      }
    ],
    "cheatSheet": [
      [
        "sort(v.begin(), v.end());",
        "ascending · O(n log n)"
      ],
      [
        "sort(v.begin(), v.end(), greater<int>());",
        "descending · O(n log n)"
      ],
      [
        "stable_sort(v.begin(), v.end());",
        "preserves ties · O(n log n)"
      ],
      [
        "nth_element(v.begin(), v.begin()+k, v.end());",
        "quickselect · O(n) avg"
      ],
      [
        "v.erase(unique(v.begin(), v.end()), v.end());",
        "dedup sorted · O(n)"
      ]
    ],
    "boss": {
      "title": "Merge Overlapping Intervals",
      "complexity": "O(n log n) time · O(n) space",
      "code": "sort(iv.begin(), iv.end());\nvector<vector<int>> res;\nfor (const auto& cur : iv) {\n  if (res.empty() || res.back()[1] < cur[0])\n    res.push_back(cur);\n  else\n    res.back()[1] = max(res.back()[1], cur[1]);\n}",
      "notes": [
        "Sorting vector<vector<int>> orders by start time automatically.",
        "If no overlap with res.back(), push a new interval.",
        "Otherwise extend the current merged interval’s end time."
      ]
    },
    "topicId": "02_sorting"
  },
  {
    "id": "arrays",
    "roman": "III",
    "title": "Arrays",
    "band": 1,
    "color": "#6e5a3b",
    "h": "94%",
    "mentalModel": "Precompute running state or mutate in place to collapse O(n²) scans into O(n).",
    "chapters": [
      {
        "title": "Single-Pass Scans",
        "subtitle": "Running min/max & best profit",
        "trigger": "Track a running extremum (minSoFar, maxSoFar) while computing the answer at index i.",
        "diagramTitle": "Best Time to Buy & Sell",
        "diagram": "prices: [7, 1, 5, 3, 6]\nminSoFar: 7 -> 1 -> 1 -> 1 -> 1\nbest:     0 -> 0 -> 4 -> 4 -> 5",
        "complexity": [
          [
            "Time",
            "O(n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Initialize minVal = INT_MAX (or nums[0]), never 0.",
          "Update best before or after minVal depending on whether i == j is allowed."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Running Min & Profit",
            "code": "int minP = INT_MAX, best = 0;\nfor (int p : prices) {\n  minP = min(minP, p);\n  best = max(best, p - minP);\n}"
          }
        ],
        "subtopicId": "arr-scans"
      },
      {
        "title": "In-Place Edits",
        "subtitle": "Reversal trick & cyclic rotation",
        "trigger": "Rotate arrays by k steps or reverse subranges using O(1) extra memory.",
        "diagramTitle": "3-Reverse Right Rotation (k = 2)",
        "diagram": "[1,2,3,4,5] -> rev all  [5,4,3,2,1]\n-> rev [0..k-1] [4,5,3,2,1]\n-> rev [k..n-1] [4,5,1,2,3]",
        "complexity": [
          [
            "Time",
            "O(n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Always normalize k %= n before rotating (and guard n == 0).",
          "std::reverse takes half-open range [first, last)."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Rotate Right by k",
            "code": "k %= (int)nums.size();\nreverse(nums.begin(), nums.end());\nreverse(nums.begin(), nums.begin() + k);\nreverse(nums.begin() + k, nums.end());"
          }
        ],
        "subtopicId": "arr-inplace"
      },
      {
        "title": "Prefix Sum & Kadane’s",
        "subtitle": "O(1) range sums & max subarray",
        "trigger": "Immutable range-sum queries use 1-indexed prefix sums; max contiguous sum uses Kadane.",
        "diagramTitle": "1-Indexed Prefix Padding",
        "diagram": "nums:   [ 3, 1, 4, 2 ]\npref: [0, 3, 4, 8, 10]\nsum(l..r) = pref[r + 1] - pref[l]",
        "complexity": [
          [
            "Build Prefix / Kadane",
            "O(n)"
          ],
          [
            "Range Sum Query",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Pad pref[0] = 0 so l == 0 needs no special branch.",
          "Initialize Kadane cur = best = nums[0] to handle all-negative arrays."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "1-Indexed Prefix",
            "code": "vector<int> pref(n + 1, 0);\nfor (int i = 0; i < n; i++)\n  pref[i + 1] = pref[i] + nums[i];"
          },
          {
            "tier": "T3 Idiom",
            "name": "Kadane Max Subarray",
            "code": "int cur = nums[0], best = nums[0];\nfor (int i = 1; i < n; i++) {\n  cur = max(nums[i], cur + nums[i]);\n  best = max(best, cur);\n}"
          }
        ],
        "subtopicId": "arr-prefix-sum"
      },
      {
        "title": "2D Matrix Basics",
        "subtitle": "Transpose, rotate 90° & spiral bounds",
        "trigger": "In-place image rotation (transpose + reverse rows) and boundary-shrinking spiral walks.",
        "diagramTitle": "Rotate 90° Clockwise",
        "diagram": "1. Transpose: swap(m[i][j], m[j][i]) for j > i\n2. Reverse each row: reverse(row.begin(), row.end())",
        "complexity": [
          [
            "Time",
            "O(n²)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "In transpose, loop j = i + 1; starting at j = 0 swaps twice and undoes it!",
          "In spiral walk, re-check top <= bottom before bottom-row sweep."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Rotate Matrix 90° CW",
            "code": "for (int i = 0; i < n; i++)\n  for (int j = i + 1; j < n; j++)\n    swap(mat[i][j], mat[j][i]);\nfor (auto& row : mat)\n  reverse(row.begin(), row.end());"
          }
        ],
        "subtopicId": "arr-matrix"
      }
    ],
    "cheatSheet": [
      [
        "pref[i + 1] = pref[i] + a[i];",
        "prefix build · O(n)"
      ],
      [
        "pref[r + 1] - pref[l]",
        "sum [l, r] · O(1)"
      ],
      [
        "cur = max(a[i], cur + a[i]);",
        "Kadane step · O(1)"
      ],
      [
        "reverse(v.begin(), v.begin() + k);",
        "in-place rev · O(k)"
      ],
      [
        "swap(m[i][j], m[j][i]); // j > i",
        "transpose · O(n²)"
      ]
    ],
    "boss": {
      "title": "Product of Array Except Self",
      "complexity": "O(n) time · O(1) extra space",
      "code": "int n = (int)nums.size();\nvector<int> ans(n, 1);\nfor (int i = 1; i < n; i++)\n  ans[i] = ans[i - 1] * nums[i - 1];\nint suf = 1;\nfor (int i = n - 1; i >= 0; i--) {\n  ans[i] *= suf;\n  suf *= nums[i];\n}",
      "notes": [
        "First pass stores prefix product strictly to the left of i.",
        "Second pass multiplies by running suffix product from the right.",
        "Zero division needed; handles zeroes cleanly."
      ]
    },
    "topicId": "03_arrays"
  },
  {
    "id": "hashing",
    "roman": "IV",
    "title": "Hashing",
    "band": 1,
    "color": "#5e3a3d",
    "h": "85%",
    "mentalModel": "Trade O(n) space for O(1) average lookup to eliminate inner search loops.",
    "chapters": [
      {
        "title": "unordered_map Core",
        "subtitle": "Key-value lookup, count & safe access",
        "trigger": "Fastest way to map arbitrary keys (values, strings, prefix sums) to indices or counts.",
        "diagramTitle": "Safe Lookup vs Bracket Insert",
        "diagram": "mp[k]       --> inserts {k, 0} if missing!\nmp.count(k) --> returns 0 or 1 (no insert)",
        "complexity": [
          [
            "insert / count / erase",
            "O(1) avg"
          ],
          [
            "Worst case (hash collision)",
            "O(n)"
          ]
        ],
        "gotchas": [
          "Never check existence with if (mp[k])—it mutates the map.",
          "Use mp.find(k) != mp.end() when you also need the value immediately."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Safe Check & Insert",
            "code": "unordered_map<int, int> mp;\nif (mp.count(key)) return mp[key];\nmp[key] = idx;"
          },
          {
            "tier": "T2 Pattern",
            "name": "Iterator Lookup",
            "code": "auto it = mp.find(key);\nif (it != mp.end()) ans = it->second;"
          }
        ],
        "subtopicId": "hash-map-ops"
      },
      {
        "title": "unordered_set & Dedup",
        "subtitle": "O(1) membership & consecutive runs",
        "trigger": "Detect duplicates, track visited states, or find O(n) longest consecutive sequence.",
        "diagramTitle": "Sequence Start Check",
        "diagram": "set = {100, 4, 200, 1, 3, 2}\nOnly start counting if !s.count(x - 1)",
        "complexity": [
          [
            "insert / count / erase",
            "O(1) avg"
          ],
          [
            "Build from vector",
            "O(n) avg"
          ]
        ],
        "gotchas": [
          "unordered_set cannot hash std::pair by default without a custom hash.",
          "Deduplicating a vector: unordered_set<int> s(v.begin(), v.end());"
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Range Init & Check",
            "code": "unordered_set<int> seen(nums.begin(), nums.end());\nbool hasX = seen.count(x) > 0;"
          }
        ],
        "subtopicId": "hash-set-dedup"
      },
      {
        "title": "Frequency Maps",
        "subtitle": "Counting occurrences & top-k buckets",
        "trigger": "Anagrams, majority elements, and grouping items by count or canonical key.",
        "diagramTitle": "Map Iteration (C++17)",
        "diagram": "for (auto& [val, cnt] : freq)\n  // val = key, cnt = frequency",
        "complexity": [
          [
            "Build Frequency Map",
            "O(n)"
          ],
          [
            "Iterate Map",
            "O(unique)"
          ]
        ],
        "gotchas": [
          "For lowercase a–z only, int freq[26] = {} beats unordered_map in speed.",
          "Erasing keys with cnt == 0 keeps freq.size() equal to distinct count."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Count & Filter",
            "code": "unordered_map<int, int> freq;\nfor (int x : nums) freq[x]++;\nfor (auto& [k, v] : freq) {\n  if (v == 1) return k;\n}"
          }
        ],
        "subtopicId": "hash-freq-count"
      },
      {
        "title": "Complement & Prefix-Map",
        "subtitle": "Two Sum & Subarray Sum Equals K",
        "trigger": "Find pairs summing to target or count subarrays summing to k (even with negatives!).",
        "diagramTitle": "Prefix Sum + Hash Map",
        "diagram": "curSum - prevSum == k  ==>  prevSum = curSum - k\ncnt[0] = 1  (empty prefix before index 0)",
        "complexity": [
          [
            "Time",
            "O(n)"
          ],
          [
            "Space",
            "O(n)"
          ]
        ],
        "gotchas": [
          "Always seed cnt[0] = 1 for Subarray Sum = K.",
          "Check complement BEFORE inserting current element in Two Sum."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Two Sum Complement",
            "code": "unordered_map<int, int> seen;\nfor (int i = 0; i < n; i++) {\n  int need = target - nums[i];\n  if (seen.count(need)) return {seen[need], i};\n  seen[nums[i]] = i;\n}"
          }
        ],
        "subtopicId": "hash-complement-prefix"
      }
    ],
    "cheatSheet": [
      [
        "mp.count(k) / mp.find(k) != mp.end()",
        "safe check · O(1)"
      ],
      [
        "freq[x]++;",
        "tally · O(1)"
      ],
      [
        "for (auto& [k, v] : mp)",
        "C++17 bind · O(n)"
      ],
      [
        "unordered_set<int> s(v.begin(), v.end());",
        "dedup · O(n)"
      ],
      [
        "cnt[0] = 1; // prefix map seed",
        "subarray = k · O(n)"
      ]
    ],
    "boss": {
      "title": "Subarray Sum Equals K",
      "complexity": "O(n) time · O(n) space",
      "code": "unordered_map<int, int> cnt;\ncnt[0] = 1;\nint sum = 0, ans = 0;\nfor (int x : nums) {\n  sum += x;\n  if (cnt.count(sum - k)) ans += cnt[sum - k];\n  cnt[sum]++;\n}",
      "notes": [
        "cnt[0] = 1 accounts for subarrays starting at index 0.",
        "Query cnt[sum - k] before incrementing cnt[sum] (critical when k == 0).",
        "Works with negative numbers where Sliding Window fails."
      ]
    },
    "topicId": "06_hashing"
  },
  {
    "id": "bit_math",
    "roman": "V",
    "title": "Bit & Math",
    "band": 1,
    "color": "#4e543c",
    "h": "78%",
    "mentalModel": "Use integer arithmetic and single-cycle bitmasks for constant-space number problems.",
    "chapters": [
      {
        "title": "Digits & Reverse Int",
        "subtitle": "Modulo 10 extraction & overflow guards",
        "trigger": "Palindrome numbers, digit sums, and reversing signed 32-bit integers safely.",
        "diagramTitle": "Pop & Push Digit",
        "diagram": "digit = x % 10;   x /= 10;\nrev = rev * 10 + digit;",
        "complexity": [
          [
            "Time",
            "O(log₁₀ n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Check rev > INT_MAX / 10 BEFORE multiplying by 10 to prevent UB.",
          "In C++, (-7) % 10 == -7 (sign follows dividend)."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Safe Digit Reverse",
            "code": "int rev = 0;\nwhile (x != 0) {\n  int d = x % 10; x /= 10;\n  if (rev > INT_MAX / 10 || rev < INT_MIN / 10) return 0;\n  rev = rev * 10 + d;\n}"
          }
        ],
        "subtopicId": "bm-digits-rev"
      },
      {
        "title": "GCD, Primes & Mod",
        "subtitle": "Euclidean GCD, Sieve & modular math",
        "trigger": "Fraction reduction, divisibility cycles, and large-answer modulo 1e9 + 7.",
        "diagramTitle": "Safe Positive Modulo",
        "diagram": "const int MOD = 1e9 + 7;\nint r = ((a % MOD) + MOD) % MOD;",
        "complexity": [
          [
            "std::gcd(a, b)",
            "O(log min(a,b))"
          ],
          [
            "Sieve of Eratosthenes",
            "O(n log log n)"
          ]
        ],
        "gotchas": [
          "Cast to long long before multiplying two ints under MOD: (1LL * a * b) % MOD.",
          "C++17 provides std::gcd(a, b) and std::lcm(a, b) in <numeric>."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "GCD & Mod Multiply",
            "code": "int g = gcd(a, b);\nint prod = (int)((1LL * a * b) % MOD);"
          }
        ],
        "subtopicId": "bm-gcd-primes-mod"
      },
      {
        "title": "Bit Masks & Checks",
        "subtitle": "Read, set, clear & toggle i-th bit",
        "trigger": "Compact visited sets (n <= 20), subset enumeration, and parity checks.",
        "diagramTitle": "Single-Bit Operations",
        "diagram": "read:   (mask >> i) & 1\nset:    mask |=  (1 << i)\nclear:  mask &= ~(1 << i)\ntoggle: mask ^=  (1 << i)",
        "complexity": [
          [
            "All bit ops",
            "O(1)"
          ]
        ],
        "gotchas": [
          "== binds tighter than &! Always write (x & 1) == 0, never x & 1 == 0.",
          "Use 1LL << i when i >= 31 to avoid signed 32-bit shift overflow."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Check & Set Bit",
            "code": "bool isSet = (mask & (1 << i)) != 0;\nmask |= (1 << i);\nmask &= ~(1 << i);"
          }
        ],
        "subtopicId": "bm-bit-masks"
      },
      {
        "title": "XOR & n & (n - 1)",
        "subtitle": "Pair cancellation & Brian Kernighan",
        "trigger": "Single Number, Missing Number, Power of Two, and counting set bits (popcount).",
        "diagramTitle": "Clear Lowest Set Bit",
        "diagram": "n     = 101100 (44)\nn - 1 = 101011 (43)\n&     = 101000 (40) <-- lowest 1-bit gone",
        "complexity": [
          [
            "Power of Two",
            "O(1)"
          ],
          [
            "Kernighan Popcount",
            "O(set bits)"
          ]
        ],
        "gotchas": [
          "For Power of Two, guard n > 0 because 0 & -1 == 0.",
          "x ^ x == 0 and x ^ 0 == x (order-independent)."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Single Number & Pow2",
            "code": "int ans = 0;\nfor (int x : nums) ans ^= x;\nbool pow2 = n > 0 && (n & (n - 1)) == 0;"
          }
        ],
        "subtopicId": "bm-xor-tricks"
      }
    ],
    "cheatSheet": [
      [
        "(x & 1) == 0",
        "even check · O(1)"
      ],
      [
        "n > 0 && (n & (n - 1)) == 0",
        "power of two · O(1)"
      ],
      [
        "mask |= (1 << i);",
        "set i-th bit · O(1)"
      ],
      [
        "gcd(a, b) // <numeric>",
        "Euclidean · O(log n)"
      ],
      [
        "(1LL * a * b) % MOD",
        "safe mod mul · O(1)"
      ]
    ],
    "boss": {
      "title": "Brian Kernighan Bit Count",
      "complexity": "O(k) time (k = set bits) · O(1) space",
      "code": "int countBits(uint32_t n) {\n  int cnt = 0;\n  while (n != 0) {\n    n &= (n - 1);\n    cnt++;\n  }\n  return cnt;\n}",
      "notes": [
        "Each iteration strips the rightmost 1-bit directly.",
        "Skips all 0-bits in between, beating a 32-step shift loop.",
        "Use uint32_t so right-shifts or masks stay unsigned."
      ]
    },
    "topicId": "07_bit_math"
  },
  {
    "id": "two_pointers",
    "roman": "VI",
    "title": "Two Pointers",
    "band": 2,
    "color": "#3c415c",
    "h": "91%",
    "mentalModel": "Move two indices monotonically across sorted or linear data to achieve O(n) time and O(1) space.",
    "chapters": [
      {
        "title": "Read / Write",
        "subtitle": "In-place filtering & deduplication",
        "trigger": "Remove target values, move zeroes, or deduplicate a sorted array without extra memory.",
        "diagramTitle": "Slow Write vs Fast Read",
        "diagram": "[ 1, 0, 3, 0, 5 ]\n     w     r     --> swap(a[w++], a[r])",
        "complexity": [
          [
            "Time",
            "O(n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Use swap instead of overwrite if relative order of removed items (like zeroes) matters.",
          "w at the end equals the new logical length."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "In-Place Filter",
            "code": "int w = 0;\nfor (int r = 0; r < (int)nums.size(); r++) {\n  if (nums[r] != val) nums[w++] = nums[r];\n}\nreturn w;"
          }
        ],
        "subtopicId": "tp-read-write"
      },
      {
        "title": "Opposite-Ends",
        "subtitle": "Sorted Two Sum & container area",
        "trigger": "Sorted array pair sums, palindromes, and maximizing area between two walls.",
        "diagramTitle": "Converging Pointers",
        "diagram": "[ 1, 3, 5, 8, 11 ]  target = 10\n  l ->        <- r",
        "complexity": [
          [
            "Time",
            "O(n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Every branch must advance l or decrement r so while (l < r) always terminates.",
          "In Container With Most Water, always move the shorter wall inward."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Sorted Pair Sum",
            "code": "int l = 0, r = (int)a.size() - 1;\nwhile (l < r) {\n  int s = a[l] + a[r];\n  if (s == target) return {l, r};\n  else if (s < target) l++;\n  else r--;\n}"
          }
        ],
        "subtopicId": "tp-opposite-ends"
      },
      {
        "title": "Two-Array Merge",
        "subtitle": "Merge sorted arrays & intersections",
        "trigger": "Combine two sorted sequences or fill a padded array from the back in O(1) space.",
        "diagramTitle": "Back-to-Front Merge (No Overwrite)",
        "diagram": "a: [1, 3, 5, _, _, _]   b: [2, 4, 6]\n          i        k              j",
        "complexity": [
          [
            "Time",
            "O(m + n)"
          ],
          [
            "Extra Space",
            "O(1) in-place"
          ]
        ],
        "gotchas": [
          "When merging into a in-place, start from the back (k = m + n - 1).",
          "Only remaining elements in b need copying if i finishes first."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "In-Place Back Merge",
            "code": "int i = m - 1, j = n - 1, k = m + n - 1;\nwhile (j >= 0) {\n  if (i >= 0 && a[i] > b[j]) a[k--] = a[i--];\n  else a[k--] = b[j--];\n}"
          }
        ],
        "subtopicId": "tp-two-array-merge"
      },
      {
        "title": "3-Pointer Partition",
        "subtitle": "Dutch National Flag (0s, 1s, 2s)",
        "trigger": "Sort 3 distinct categories in a single pass with O(1) space.",
        "diagramTitle": "Three-Way Invariant",
        "diagram": "[ 0s | 1s | unseen | 2s ]\n      lo   mid      hi",
        "complexity": [
          [
            "Time",
            "O(n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "When swapping a[mid] with a[hi], do NOT increment mid—the swapped value is unseen!",
          "Loop condition is mid <= hi (inclusive)."
        ],
        "snippets": [
          {
            "tier": "T3 Idiom",
            "name": "Dutch National Flag",
            "code": "int lo = 0, mid = 0, hi = n - 1;\nwhile (mid <= hi) {\n  if (a[mid] == 0) swap(a[lo++], a[mid++]);\n  else if (a[mid] == 1) mid++;\n  else swap(a[mid], a[hi--]);\n}"
          }
        ],
        "subtopicId": "tp-partition"
      }
    ],
    "cheatSheet": [
      [
        "if (keep(a[r])) a[w++] = a[r];",
        "compact · O(n)"
      ],
      [
        "while (l < r) { ... }",
        "opposite ends · O(n)"
      ],
      [
        "while (j >= 0) a[k--] = ...;",
        "back merge · O(m+n)"
      ],
      [
        "while (mid <= hi) { ... }",
        "3-way flag · O(n)"
      ]
    ],
    "boss": {
      "title": "3Sum (Sorted + Two Pointers)",
      "complexity": "O(n²) time · O(1) extra space",
      "code": "sort(a.begin(), a.end());\nfor (int i = 0; i < n; i++) {\n  if (i > 0 && a[i] == a[i - 1]) continue;\n  int l = i + 1, r = n - 1;\n  while (l < r) {\n    int s = a[i] + a[l] + a[r];\n    if (s < 0) l++; else if (s > 0) r--;\n    else { res.push_back({a[i], a[l++], a[r--]});\n           while (l < r && a[l] == a[l - 1]) l++; }\n  }\n}",
      "notes": [
        "Skip duplicate anchors i > 0 && a[i] == a[i - 1].",
        "After recording a triplet, advance l past duplicate values.",
        "Avoids hash sets completely with O(1) auxiliary space."
      ]
    },
    "topicId": "04_two_pointers"
  },
  {
    "id": "strings",
    "roman": "VII",
    "title": "Strings",
    "band": 2,
    "color": "#69473a",
    "h": "84%",
    "mentalModel": "C++ std::string is mutable—append in place, slice by length, and index ASCII with ch - 'a'.",
    "chapters": [
      {
        "title": "Core Ops & substr",
        "subtitle": "Slicing, finding & amortized append",
        "trigger": "Substring extraction, prefix/suffix matching, and building output strings.",
        "diagramTitle": "substr(pos, len) — Length, Not End!",
        "diagram": "s = \"codetype\"\ns.substr(4, 4) --> \"type\" (start=4, len=4)",
        "complexity": [
          [
            "s.push_back(c) / s += c",
            "O(1) amort."
          ],
          [
            "s.substr(pos, len)",
            "O(len)"
          ]
        ],
        "gotchas": [
          "s.substr(pos, len) takes LENGTH as 2nd arg, not end index.",
          "Never do s = s + c inside a loop (O(n²)); use s += c."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Slice & Find",
            "code": "string sub = s.substr(pos, len);\nbool found = s.find(pat) != string::npos;\ns.push_back(ch);"
          }
        ],
        "subtopicId": "str-core-ops"
      },
      {
        "title": "Chars & Conversions",
        "subtitle": "ASCII math, cctype & stoi/to_string",
        "trigger": "Alphanumeric filtering, case normalization, and integer-string parsing.",
        "diagramTitle": "Safe cctype Cast",
        "diagram": "isalnum((unsigned char)c)\ntolower((unsigned char)c)\nint d = c - '0';",
        "complexity": [
          [
            "cctype / char math",
            "O(1)"
          ],
          [
            "stoi / to_string",
            "O(digits)"
          ]
        ],
        "gotchas": [
          "Cast char to (unsigned char) for isalnum/tolower to prevent UB on negative chars.",
          "stoi throws on overflow; guard length or use stoll."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Normalize & Convert",
            "code": "if (isalnum((unsigned char)c))\n  c = (char)tolower((unsigned char)c);\nint num = stoi(tok);\nstring str = to_string(num);"
          }
        ],
        "subtopicId": "str-chars-conv"
      },
      {
        "title": "Two-Pointer Strings",
        "subtitle": "Palindromes & expand around center",
        "trigger": "Valid Palindrome (skipping punctuation) and Longest Palindromic Substring.",
        "diagramTitle": "Expand Around Center",
        "diagram": "odd:  expand(s, i, i)      // \"aba\"\neven: expand(s, i, i + 1)  // \"abba\"",
        "complexity": [
          [
            "Valid Palindrome",
            "O(n)"
          ],
          [
            "Expand All Centers",
            "O(n²)"
          ]
        ],
        "gotchas": [
          "Check BOTH odd (i, i) and even (i, i + 1) centers for palindromes.",
          "Skip non-alphanumeric chars with inner while (l < r && !isalnum(...))."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Expand Center Helper",
            "code": "while (l >= 0 && r < n && s[l] == s[r]) {\n  l--; r++;\n}\n// palindrome length is r - l - 1"
          }
        ],
        "subtopicId": "str-two-ptr"
      },
      {
        "title": "Freq & stringstream",
        "subtitle": "26-slot anagram arrays & word parsing",
        "trigger": "Anagrams, character counts, and splitting space- or delimiter-separated tokens.",
        "diagramTitle": "stringstream Tokenization",
        "diagram": "stringstream ss(line);\nwhile (ss >> word) // auto-skips extra spaces",
        "complexity": [
          [
            "26-slot Freq Check",
            "O(n)"
          ],
          [
            "stringstream Split",
            "O(n)"
          ]
        ],
        "gotchas": [
          "int freq[26] = {} zero-initializes all 26 entries.",
          "Use getline(ss, tok, ',') for custom delimiters like CSV."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Anagram Check",
            "code": "int freq[26] = {};\nfor (char c : s) freq[c - 'a']++;\nfor (char c : t) freq[c - 'a']--;\nfor (int x : freq) if (x != 0) return false;"
          },
          {
            "tier": "T3 Idiom",
            "name": "Split by Delimiter",
            "code": "stringstream ss(line);\nstring tok;\nwhile (getline(ss, tok, ',')) tokens.push_back(tok);"
          }
        ],
        "subtopicId": "str-freq-words"
      }
    ],
    "cheatSheet": [
      [
        "s.substr(pos, len)",
        "slice by length · O(len)"
      ],
      [
        "s.find(p) != string::npos",
        "contains · O(n·m)"
      ],
      [
        "tolower((unsigned char)c)",
        "safe lower · O(1)"
      ],
      [
        "int freq[26] = {};",
        "a-z tally · O(1) space"
      ],
      [
        "while (ss >> word)",
        "whitespace split · O(n)"
      ]
    ],
    "boss": {
      "title": "Valid Palindrome (Alphanumeric)",
      "complexity": "O(n) time · O(1) space",
      "code": "int l = 0, r = (int)s.size() - 1;\nwhile (l < r) {\n  while (l < r && !isalnum((unsigned char)s[l])) l++;\n  while (l < r && !isalnum((unsigned char)s[r])) r--;\n  if (tolower((unsigned char)s[l]) !=\n      tolower((unsigned char)s[r])) return false;\n  l++; r--;\n}\nreturn true;",
      "notes": [
        "Inner while loops guard l < r to skip punctuation safely.",
        "Unsigned char cast avoids UB on signed char platforms.",
        "Zero extra string allocation needed."
      ]
    },
    "topicId": "05_strings"
  },
  {
    "id": "binary_search",
    "roman": "VIII",
    "title": "Binary Search",
    "band": 2,
    "color": "#2f463d",
    "h": "93%",
    "mentalModel": "Whenever a predicate flips monotonically from false to true, halve the search space each step.",
    "chapters": [
      {
        "title": "Classic [l, r]",
        "subtitle": "Closed interval & overflow-safe mid",
        "trigger": "Exact target lookup in a sorted array.",
        "diagramTitle": "Closed Interval [l, r]",
        "diagram": "[ ... | l .... mid .... r | ... ]\n  nums[mid] < target  ==>  l = mid + 1\n  nums[mid] > target  ==>  r = mid - 1",
        "complexity": [
          [
            "Time",
            "O(log n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Always use l + (r - l) / 2 to prevent l + r signed overflow.",
          "Use while (l <= r) for closed intervals so a 1-element range is checked."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Classic Search",
            "code": "int l = 0, r = (int)a.size() - 1;\nwhile (l <= r) {\n  int mid = l + (r - l) / 2;\n  if (a[mid] == target) return mid;\n  else if (a[mid] < target) l = mid + 1;\n  else r = mid - 1;\n}\nreturn -1;"
          }
        ],
        "subtopicId": "bs-classic"
      },
      {
        "title": "First / Last Bounds",
        "subtitle": "Finding leftmost & rightmost match",
        "trigger": "Duplicate targets where you need the first index, last index, or count of occurrences.",
        "diagramTitle": "Leftmost Boundary",
        "diagram": "arr: [1, 2, 2, 2, 5]  target = 2\nwhen a[mid] >= target: ans = mid; r = mid - 1;",
        "complexity": [
          [
            "Time",
            "O(log n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Don’t return immediately on a[mid] == target—record ans and keep shrinking.",
          "Verify ans != -1 && a[ans] == target if target might be absent."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "First Occurrence",
            "code": "int l = 0, r = n - 1, ans = -1;\nwhile (l <= r) {\n  int mid = l + (r - l) / 2;\n  if (a[mid] >= target) { ans = mid; r = mid - 1; }\n  else l = mid + 1;\n}"
          }
        ],
        "subtopicId": "bs-first-last"
      },
      {
        "title": "lower / upper_bound",
        "subtitle": "STL binary search iterators",
        "trigger": "Quickest, bug-free way to find insertion index or count duplicates in sorted vectors.",
        "diagramTitle": "lower_bound vs upper_bound",
        "diagram": "lower_bound --> first element >= target\nupper_bound --> first element >  target\ncount(x)    --> upper_bound - lower_bound",
        "complexity": [
          [
            "Time",
            "O(log n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Always check it != v.end() before dereferencing *it.",
          "Convert iterator to index with (int)(it - v.begin())."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "STL Bounds & Count",
            "code": "auto lo = lower_bound(v.begin(), v.end(), x);\nauto hi = upper_bound(v.begin(), v.end(), x);\nint idx = (int)(lo - v.begin());\nint cnt = (int)(hi - lo);"
          }
        ],
        "subtopicId": "bs-stl-bounds"
      },
      {
        "title": "Search on Answer",
        "subtitle": "Monotonic feasibility & rotated arrays",
        "trigger": "Minimize the maximum (Koko Eating Bananas, Ship Packages) or search rotated sorted arrays.",
        "diagramTitle": "Feasibility Predicate F F F T T T",
        "diagram": "while (l < r):\n  if (ok(mid)) r = mid;     // keep mid!\n  else         l = mid + 1;",
        "complexity": [
          [
            "Time",
            "O(n log(range))"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "With while (l < r), set r = mid (NOT mid - 1) when ok(mid) is true.",
          "If maximizing instead of minimizing, bias mid upward: l + (r - l + 1) / 2."
        ],
        "snippets": [
          {
            "tier": "T3 Idiom",
            "name": "Minimize Feasible Answer",
            "code": "int l = loBound, r = hiBound;\nwhile (l < r) {\n  int mid = l + (r - l) / 2;\n  if (canFinish(mid)) r = mid;\n  else l = mid + 1;\n}\nreturn l;"
          }
        ],
        "subtopicId": "bs-answer-rotated"
      }
    ],
    "cheatSheet": [
      [
        "int mid = l + (r - l) / 2;",
        "safe mid · O(1)"
      ],
      [
        "lower_bound(v.begin(), v.end(), x)",
        "first >= x · O(log n)"
      ],
      [
        "upper_bound(v.begin(), v.end(), x)",
        "first > x · O(log n)"
      ],
      [
        "while (l < r) ok(mid) ? r=mid : l=mid+1;",
        "min feasible · O(log R)"
      ]
    ],
    "boss": {
      "title": "Search in Rotated Sorted Array",
      "complexity": "O(log n) time · O(1) space",
      "code": "int l = 0, r = (int)a.size() - 1;\nwhile (l <= r) {\n  int m = l + (r - l) / 2;\n  if (a[m] == t) return m;\n  if (a[l] <= a[m]) {\n    if (a[l] <= t && t < a[m]) r = m - 1; else l = m + 1;\n  } else {\n    if (a[m] < t && t <= a[r]) l = m + 1; else r = m - 1;\n  }\n}\nreturn -1;",
      "notes": [
        "At least one half [l..m] or [m..r] is always strictly sorted.",
        "Use <= on a[l] <= a[m] to handle 2-element ranges where l == m.",
        "Check if target lies inside the sorted half to decide direction."
      ]
    },
    "topicId": "08_binary_search"
  },
  {
    "id": "sliding_window",
    "roman": "IX",
    "title": "Sliding Window",
    "band": 2,
    "color": "#383836",
    "h": "87%",
    "mentalModel": "Maintain a contiguous window [l, r]: expand r every step, shrink l only when invalid.",
    "chapters": [
      {
        "title": "Fixed Window k",
        "subtitle": "Constant-size running sum or average",
        "trigger": "Maximum sum/average of any contiguous subarray of exact length k.",
        "diagramTitle": "Add Right, Drop Left",
        "diagram": "[ 2, 1, 5, 1, 3 ]  k = 3\n  ^-- drop a[r - k] when r >= k",
        "complexity": [
          [
            "Time",
            "O(n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Only record the answer once r >= k - 1 (window has reached size k).",
          "Drop a[r - k] when r >= k."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Fixed-Size Max Sum",
            "code": "int win = 0, best = INT_MIN;\nfor (int r = 0; r < n; r++) {\n  win += a[r];\n  if (r >= k) win -= a[r - k];\n  if (r >= k - 1) best = max(best, win);\n}"
          }
        ],
        "subtopicId": "sw-fixed"
      },
      {
        "title": "Expand & Shrink",
        "subtitle": "Variable window for non-negative arrays",
        "trigger": "Smallest subarray with sum >= target, or longest subarray with at most k zeroes.",
        "diagramTitle": "Amortized O(n) Movement",
        "diagram": "[ a, b, c, d, e ]\n     l ──── r    len = r - l + 1",
        "complexity": [
          [
            "Time",
            "O(n) amortized"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Fails on subarray sums with negative numbers (use Prefix Sum + Hash Map).",
          "Both l and r only move right, so inner while runs <= n times total."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Min Length Subarray >= S",
            "code": "int l = 0, sum = 0, best = INT_MAX;\nfor (int r = 0; r < n; r++) {\n  sum += a[r];\n  while (sum >= target) {\n    best = min(best, r - l + 1);\n    sum -= a[l++];\n  }\n}"
          }
        ],
        "subtopicId": "sw-variable"
      },
      {
        "title": "Freq Map Window",
        "subtitle": "Longest unique substring & anagrams",
        "trigger": "Longest substring without repeating characters or minimum window substring.",
        "diagramTitle": "Window Frequency Invariant",
        "diagram": "freq[s[r]]++\nwhile (freq[s[r]] > 1) freq[s[l++]]--",
        "complexity": [
          [
            "Time",
            "O(n)"
          ],
          [
            "Space",
            "O(charset)"
          ]
        ],
        "gotchas": [
          "Use int freq[128] = {} for full ASCII strings instead of unordered_map.",
          "Update best AFTER restoring the window invariant."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "No-Repeat Substring",
            "code": "int freq[128] = {}, l = 0, best = 0;\nfor (int r = 0; r < (int)s.size(); r++) {\n  freq[(unsigned char)s[r]]++;\n  while (freq[(unsigned char)s[r]] > 1)\n    freq[(unsigned char)s[l++]]--;\n  best = max(best, r - l + 1);\n}"
          }
        ],
        "subtopicId": "sw-freq-map"
      },
      {
        "title": "At-Most-K Trick",
        "subtitle": "Counting exact-K subarrays via subtraction",
        "trigger": "Count subarrays with EXACTLY k distinct elements or k odd numbers.",
        "diagramTitle": "Exact(k) Identity",
        "diagram": "exact(k) = atMost(k) - atMost(k - 1)\nInside atMost(k): ans += (r - l + 1);",
        "complexity": [
          [
            "Time",
            "O(n)"
          ],
          [
            "Space",
            "O(k)"
          ]
        ],
        "gotchas": [
          "Each valid window [l..r] contributes (r - l + 1) valid subarrays ending at r.",
          "Erase key from map when freq[k] drops to 0 so mp.size() tracks distinct count."
        ],
        "snippets": [
          {
            "tier": "T3 Idiom",
            "name": "At-Most-K Distinct",
            "code": "unordered_map<int, int> mp;\nint l = 0, ans = 0;\nfor (int r = 0; r < n; r++) {\n  mp[a[r]]++;\n  while ((int)mp.size() > k) {\n    if (--mp[a[l]] == 0) mp.erase(a[l]);\n    l++;\n  }\n  ans += r - l + 1;\n}"
          }
        ],
        "subtopicId": "sw-freq-map"
      }
    ],
    "cheatSheet": [
      [
        "int len = r - l + 1;",
        "window length · O(1)"
      ],
      [
        "if (r >= k) win -= a[r - k];",
        "fixed slide · O(1)"
      ],
      [
        "while (!valid) remove(a[l++]);",
        "shrink loop · O(1) amort."
      ],
      [
        "exact(k) = atMost(k) - atMost(k - 1)",
        "count exact · O(n)"
      ]
    ],
    "boss": {
      "title": "Longest Repeating Char Replacement",
      "complexity": "O(n) time · O(1) space",
      "code": "int freq[26] = {}, l = 0, maxF = 0, best = 0;\nfor (int r = 0; r < (int)s.size(); r++) {\n  maxF = max(maxF, ++freq[s[r] - 'A']);\n  while ((r - l + 1) - maxF > k) {\n    freq[s[l] - 'A']--;\n    l++;\n  }\n  best = max(best, r - l + 1);\n}",
      "notes": [
        "Replacements needed = window length minus most frequent char.",
        "maxF never needs to decrease—a smaller maxF cannot beat best.",
        "Runs in strict O(n) with a tiny 26-int array."
      ]
    },
    "topicId": "09_sliding_window"
  },
  {
    "id": "linked_list",
    "roman": "X",
    "title": "Linked List",
    "band": 2,
    "color": "#574e46",
    "h": "83%",
    "mentalModel": "Anchor mutations with a stack dummy head, save cur->next before rewiring, and guard nullptr.",
    "chapters": [
      {
        "title": "ListNode* & Dummy",
        "subtitle": "Safe traversal & stack-allocated dummy",
        "trigger": "Any list problem where the head node itself might be deleted or replaced.",
        "diagramTitle": "Dummy Anchor Eliminates Head Edge Case",
        "diagram": "dummy(0) -> head -> n2 -> nullptr\nreturn dummy.next;",
        "complexity": [
          [
            "Traversal",
            "O(n)"
          ],
          [
            "Dummy Overhead",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Stack-allocate ListNode dummy(0, head) (no new, no memory leak).",
          "Always use nullptr in C++17/20, never NULL."
        ],
        "snippets": [
          {
            "tier": "T1 Core",
            "name": "Dummy & Traverse",
            "code": "ListNode dummy(0, head);\nListNode* cur = &dummy;\nwhile (cur->next != nullptr) {\n  cur = cur->next;\n}\nreturn dummy.next;"
          }
        ],
        "subtopicId": "ll-traversal-dummy"
      },
      {
        "title": "Fast & Slow",
        "subtitle": "Middle node & Floyd cycle detection",
        "trigger": "Find list midpoint in one pass, detect cycles, or locate cycle entry node.",
        "diagramTitle": "2× Speed Pointer Gap",
        "diagram": "slow += 1 step, fast += 2 steps\nwhen fast hits end, slow is at middle",
        "complexity": [
          [
            "Time",
            "O(n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Always guard BOTH fast != nullptr && fast->next != nullptr.",
          "Check slow == fast AFTER moving pointers in cycle detection."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Find Middle / Cycle",
            "code": "ListNode* slow = head;\nListNode* fast = head;\nwhile (fast != nullptr && fast->next != nullptr) {\n  slow = slow->next;\n  fast = fast->next->next;\n  if (slow == fast) return true;\n}"
          }
        ],
        "subtopicId": "ll-fast-slow"
      },
      {
        "title": "In-Place Reversal",
        "subtitle": "Three-pointer prev / cur / nxt flip",
        "trigger": "Reverse full list, reverse sublist [left, right], or check linked-list palindrome.",
        "diagramTitle": "Save nxt Before Flipping",
        "diagram": "prev   cur -> nxt\nprev <- cur   nxt  (then advance both)",
        "complexity": [
          [
            "Time",
            "O(n)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "Always save ListNode* nxt = cur->next BEFORE setting cur->next = prev.",
          "Return prev (not cur, which ends at nullptr)."
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Iterative Reversal",
            "code": "ListNode* prev = nullptr;\nListNode* cur = head;\nwhile (cur != nullptr) {\n  ListNode* nxt = cur->next;\n  cur->next = prev;\n  prev = cur;\n  cur = nxt;\n}\nreturn prev;"
          }
        ],
        "subtopicId": "ll-reversal"
      },
      {
        "title": "Merge & Delete",
        "subtitle": "Splice sorted lists & bypass nodes",
        "trigger": "Merge Two Sorted Lists, Remove Nth From End, and delete duplicates.",
        "diagramTitle": "Bypassing Target Node",
        "diagram": "cur -> [del] -> next2\ncur->next = cur->next->next;",
        "complexity": [
          [
            "Time",
            "O(n + m)"
          ],
          [
            "Extra Space",
            "O(1)"
          ]
        ],
        "gotchas": [
          "In Remove Nth From End, advance fast n steps from dummy so slow stops BEFORE target.",
          "Attach remaining non-null tail in O(1): tail->next = l1 ? l1 : l2;"
        ],
        "snippets": [
          {
            "tier": "T2 Pattern",
            "name": "Bypass Node",
            "code": "cur->next = cur->next->next;"
          },
          {
            "tier": "T2 Pattern",
            "name": "Attach Remaining Tail",
            "code": "tail->next = (l1 != nullptr) ? l1 : l2;\nreturn dummy.next;"
          }
        ],
        "subtopicId": "ll-merge-delete"
      }
    ],
    "cheatSheet": [
      [
        "ListNode dummy(0, head);",
        "head anchor · O(1)"
      ],
      [
        "while (fast && fast->next)",
        "2x guard · O(n)"
      ],
      [
        "ListNode* nxt = cur->next;",
        "save link · O(1)"
      ],
      [
        "cur->next = cur->next->next;",
        "bypass node · O(1)"
      ],
      [
        "tail->next = l1 ? l1 : l2;",
        "splice tail · O(1)"
      ]
    ],
    "boss": {
      "title": "Merge Two Sorted Lists",
      "complexity": "O(n + m) time · O(1) space",
      "code": "ListNode dummy(0);\nListNode* tail = &dummy;\nwhile (l1 != nullptr && l2 != nullptr) {\n  if (l1->val <= l2->val) { tail->next = l1; l1 = l1->next; }\n  else { tail->next = l2; l2 = l2->next; }\n  tail = tail->next;\n}\ntail->next = l1 ? l1 : l2;\nreturn dummy.next;",
      "notes": [
        "Stack dummy avoids special-casing which list starts first.",
        "Reuses existing nodes—zero heap allocations.",
        "Single ternary attaches whichever sorted tail remains."
      ]
    },
    "topicId": "10_linked_list"
  }
];

export function getBookById(bookId) {
  return BOOKS.find((b) => b.id === bookId) || null;
}

export function getBookByTopicId(topicId) {
  return BOOKS.find((b) => b.topicId === topicId) || null;
}
