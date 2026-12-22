// Topic 2: Sorting (Band 1 — Foundations)
// 5 subtopics: Selection Sort, Bubble Sort, Insertion Sort, Merge Sort, Quick Sort & STL sort

export const TOPIC_02_SORTING = {
  id: "02_sorting",
  codeId: "cpp-sorting",
  title: "Sorting",
  shortTitle: "Sorting",
  band: 1,
  order: 2,
  subtopics: [
    {
      id: "sort-selection",
      topicId: "02_sorting",
      title: "Selection Sort",
      flashcard: {
        syntax: "int minIdx = i; for (int j = i + 1; j < n; j++) if (a[j] < a[minIdx]) minIdx = j; swap(a[i], a[minIdx]);",
        gotcha: "O(n^2) always (even if sorted), not stable, but minimizes swaps (at most n - 1 swaps).",
        useCase: "Understanding minimum-selection pass and in-place swap mechanics."
      },
      blueprints: [
        {
          id: "sel-init-min",
          subtopicId: "sort-selection",
          tier: 1,
          pool: { idx: ["minIdx", "mn"], i: ["i", "pos"] },
          promptTpl: "Initialize {{idx}} to {{i}} at the start of Selection Sort's outer pass.",
          chunkTpls: ["int {{idx}} = ", "{{i}};"]
        },
        {
          id: "sel-swap-end",
          subtopicId: "sort-selection",
          tier: 1,
          pool: { a: ["a", "nums", "arr"], idx: ["minIdx", "mn"] },
          promptTpl: "Swap {{a}}[i] with {{a}}[{{idx}}] at the end of Selection Sort pass i.",
          chunkTpls: ["swap({{a}}[i], ", "{{a}}[{{idx}}]);"]
        },
        {
          id: "sel-inner-cmp",
          subtopicId: "sort-selection",
          tier: 2,
          pool: { a: ["a", "nums", "arr"], idx: ["minIdx", "mn"] },
          promptTpl: "Inside Selection Sort's inner loop, update {{idx}} = j if {{a}}[j] < {{a}}[{{idx}}].",
          chunkTpls: ["if ({{a}}[j] < {{a}}[{{idx}}]) ", "{{idx}} = j;"]
        },
        {
          id: "sel-inner-loop",
          subtopicId: "sort-selection",
          tier: 3,
          pool: { n: ["n", "(int)a.size()"], i: ["i", "pos"] },
          promptTpl: "Write the Selection Sort inner for-header scanning j from {{i}} + 1 to {{n}} - 1.",
          chunkTpls: ["for (int j = {{i}} + 1; ", "j < {{n}}; j++)"]
        }
      ]
    },
    {
      id: "sort-bubble",
      topicId: "02_sorting",
      title: "Bubble Sort",
      flashcard: {
        syntax: "if (a[j] > a[j + 1]) { swap(a[j], a[j + 1]); swapped = true; }",
        gotcha: "Track bool swapped = false; to break early in O(n) on already-sorted input!",
        useCase: "Adjacent inversions, early-exit sorted check."
      },
      blueprints: [
        {
          id: "bub-flag",
          subtopicId: "sort-bubble",
          tier: 1,
          pool: { flag: ["swapped", "changed", "moved"] },
          promptTpl: "Declare bool {{flag}} initialized to false before Bubble Sort's inner pass.",
          chunkTpls: ["bool {{flag}} = ", "false;"]
        },
        {
          id: "bub-adj-swap",
          subtopicId: "sort-bubble",
          tier: 1,
          pool: { a: ["a", "nums", "arr"], j: ["j", "i"] },
          promptTpl: "Swap adjacent elements {{a}}[{{j}}] and {{a}}[{{j}} + 1] if out of ascending order.",
          chunkTpls: ["if ({{a}}[{{j}}] > {{a}}[{{j}} + 1]) ", "swap({{a}}[{{j}}], {{a}}[{{j}} + 1]);"]
        },
        {
          id: "bub-inner-bound",
          subtopicId: "sort-bubble",
          tier: 2,
          pool: { n: ["n", "(int)a.size()"], i: ["i", "pass"] },
          promptTpl: "Write Bubble Sort's inner for-header for j stopping at {{n}} - {{i}} - 1.",
          chunkTpls: ["for (int j = 0; ", "j < {{n}} - {{i}} - 1; ", "j++)"]
        },
        {
          id: "bub-early-exit",
          subtopicId: "sort-bubble",
          tier: 3,
          pool: { flag: ["swapped", "changed"] },
          promptTpl: "Break out of Bubble Sort's outer loop if !{{flag}} after an inner pass.",
          chunkTpls: ["if (!{{flag}}) ", "break;"]
        }
      ]
    },
    {
      id: "sort-insertion",
      topicId: "02_sorting",
      title: "Insertion Sort",
      flashcard: {
        syntax: "int key = a[i], j = i - 1; while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; } a[j + 1] = key;",
        gotcha: "O(n) on nearly-sorted arrays, stable, in-place. Shift elements right instead of swapping repeatedly.",
        useCase: "Nearly-sorted data, small subarrays inside hybrid Introsort/Timsort."
      },
      blueprints: [
        {
          id: "ins-key-init",
          subtopicId: "sort-insertion",
          tier: 1,
          pool: { a: ["a", "nums", "arr"], k: ["key", "cur"] },
          promptTpl: "Save {{a}}[i] into int {{k}} and initialize j = i - 1.",
          chunkTpls: ["int {{k}} = {{a}}[i], ", "j = i - 1;"]
        },
        {
          id: "ins-place-key",
          subtopicId: "sort-insertion",
          tier: 1,
          pool: { a: ["a", "nums", "arr"], k: ["key", "cur"] },
          promptTpl: "Place saved {{k}} into its sorted position {{a}}[j + 1].",
          chunkTpls: ["{{a}}[j + 1] = ", "{{k}};"]
        },
        {
          id: "ins-while-shift",
          subtopicId: "sort-insertion",
          tier: 2,
          pool: { a: ["a", "nums", "arr"], k: ["key", "cur"] },
          promptTpl: "Shift elements right while j >= 0 and {{a}}[j] > {{k}}.",
          chunkTpls: ["while (j >= 0 && {{a}}[j] > {{k}}) ", "{ {{a}}[j + 1] = {{a}}[j]; ", "j--; }"]
        },
        {
          id: "ins-outer-header",
          subtopicId: "sort-insertion",
          tier: 3,
          pool: { n: ["n", "(int)a.size()"] },
          promptTpl: "Write Insertion Sort's outer for-header starting from index 1 up to {{n}} - 1.",
          chunkTpls: ["for (int i = 1; ", "i < {{n}}; i++)"]
        }
      ]
    },
    {
      id: "sort-merge",
      topicId: "02_sorting",
      title: "Merge Sort",
      flashcard: {
        syntax: "int mid = l + (r - l) / 2; mergeSort(a, l, mid); mergeSort(a, mid + 1, r);",
        gotcha: "O(n log n) guaranteed, stable, O(n) extra space. Base case: if (l >= r) return;",
        useCase: "Stable sorting, inversion count, divide-and-conquer."
      },
      blueprints: [
        {
          id: "ms-base-case",
          subtopicId: "sort-merge",
          tier: 1,
          pool: [
            { key: "lr", l: "l",   r: "r" },
            { key: "lh", l: "low", r: "high" }
          ],
          promptTpl: "Write Merge Sort's base case returning when {{l}} >= {{r}}.",
          chunkTpls: ["if ({{l}} >= {{r}}) ", "return;"]
        },
        {
          id: "ms-mid",
          subtopicId: "sort-merge",
          tier: 1,
          pool: [
            { key: "lr", l: "l",   r: "r" },
            { key: "lh", l: "low", r: "high" }
          ],
          promptTpl: "Compute overflow-safe int mid between {{l}} and {{r}}.",
          chunkTpls: ["int mid = ", "{{l}} + ({{r}} - {{l}}) / 2;"]
        },
        {
          id: "ms-cmp-push",
          subtopicId: "sort-merge",
          tier: 2,
          pool: { a: ["a", "nums"], tmp: ["tmp", "buf"] },
          promptTpl: "Push the smaller of {{a}}[i] or {{a}}[j] into {{tmp}} and advance its pointer.",
          chunkTpls: ["if ({{a}}[i] <= {{a}}[j]) {{tmp}}.push_back({{a}}[i++]); ", "else {{tmp}}.push_back({{a}}[j++]);"]
        },
        {
          id: "ms-split-calls",
          subtopicId: "sort-merge",
          tier: 3,
          pool: { fn: ["mergeSort", "ms"], a: ["a", "nums"] },
          promptTpl: "Write the two recursive {{fn}} calls splitting [l, r] at mid.",
          chunkTpls: ["{{fn}}({{a}}, l, mid); ", "{{fn}}({{a}}, mid + 1, r);"]
        }
      ]
    },
    {
      id: "sort-quick-stl",
      topicId: "02_sorting",
      title: "Quick Sort & STL sort",
      flashcard: {
        syntax: "sort(v.begin(), v.end()); | sort(v.begin(), v.end(), greater<int>());",
        gotcha: "Custom comparator MUST use strict < or > (never <= or >=) to avoid UB/crash.",
        useCase: "Fast in-place sorting, custom pair/interval ordering."
      },
      blueprints: [
        {
          id: "stl-sort-asc",
          subtopicId: "sort-quick-stl",
          tier: 1,
          pool: { v: ["v", "nums", "a", "arr"] },
          promptTpl: "Sort vector {{v}} in ascending order using STL sort.",
          chunkTpls: ["sort(", "{{v}}.begin(), ", "{{v}}.end());"]
        },
        {
          id: "stl-sort-desc",
          subtopicId: "sort-quick-stl",
          tier: 2,
          pool: { v: ["v", "nums", "a"] },
          promptTpl: "Sort vector<int> {{v}} in descending order using greater<int>().",
          chunkTpls: ["sort({{v}}.begin(), ", "{{v}}.end(), ", "greater<int>());"]
        },
        {
          id: "qs-lomuto-swap",
          subtopicId: "sort-quick-stl",
          tier: 2,
          pool: { a: ["a", "nums"], p: ["pivot", "p"] },
          promptTpl: "In Lomuto partition, if {{a}}[j] <= {{p}}, swap {{a}}[i++] with {{a}}[j].",
          chunkTpls: ["if ({{a}}[j] <= {{p}}) ", "swap({{a}}[i++], ", "{{a}}[j]);"]
        },
        {
          id: "stl-sort-lambda",
          subtopicId: "sort-quick-stl",
          tier: 3,
          pool: { vp: ["vp", "intervals", "edges"], field: ["first", "second"] },
          flipPool: "ORDER_FLIPS",
          promptTpl: "Sort pair vector {{vp}} by .{{field}} in {{dirWord}} order using a lambda.",
          chunkTpls: [
            "sort({{vp}}.begin(), {{vp}}.end(), ",
            "[](const auto& a, const auto& b){ ",
            "return a.{{field}} {{op}} b.{{field}}; });"
          ]
        }
      ]
    }
  ],
  bossTasks: {
    light: [
      {
        id: "boss-sort-light-1",
        topicId: "02_sorting",
        subtopicId: "sort-insertion",
        isBoss: true,
        tier: 2,
        promptTpl: "Write the inner shift loop of Insertion Sort for index i in array a.",
        chunkTpls: [
          "int key = a[i], j = i - 1;\n",
          "while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }\n",
          "a[j + 1] = key;"
        ]
      },
      {
        id: "boss-sort-light-2",
        topicId: "02_sorting",
        subtopicId: "sort-quick-stl",
        isBoss: true,
        tier: 2,
        promptTpl: "Sort vector<int> nums descending, then print its largest element.",
        chunkTpls: [
          "sort(nums.begin(), nums.end(), greater<int>());\n",
          "int mx = nums[0];"
        ]
      }
    ],
    hard: [
      {
        id: "boss-sort-hard-1",
        topicId: "02_sorting",
        subtopicId: "sort-selection",
        isBoss: true,
        tier: 3,
        promptTpl: "Write the full Selection Sort outer and inner loops for vector a of size n.",
        chunkTpls: [
          "for (int i = 0; i < n - 1; i++) {\n",
          "    int minIdx = i;\n",
          "    for (int j = i + 1; j < n; j++)\n",
          "        if (a[j] < a[minIdx]) minIdx = j;\n",
          "    swap(a[i], a[minIdx]);\n",
          "}"
        ]
      },
      {
        id: "boss-sort-hard-2",
        topicId: "02_sorting",
        subtopicId: "sort-bubble",
        isBoss: true,
        tier: 3,
        promptTpl: "Write Bubble Sort with early-exit swapped flag for vector a of size n.",
        chunkTpls: [
          "for (int i = 0; i < n - 1; i++) {\n",
          "    bool swapped = false;\n",
          "    for (int j = 0; j < n - i - 1; j++)\n",
          "        if (a[j] > a[j + 1]) { swap(a[j], a[j + 1]); swapped = true; }\n",
          "    if (!swapped) break;\n",
          "}"
        ]
      }
    ]
  }
};
