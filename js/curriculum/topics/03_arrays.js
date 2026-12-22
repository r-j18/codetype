// Topic 3: Arrays (Band 1 — Foundations)
// 5 subtopics: Single-Pass Scans, In-Place Edits, Prefix Sum, Kadane's Algorithm, 2D Matrix Basics

export const TOPIC_03_ARRAYS = {
  id: "03_arrays",
  codeId: "cpp-arrays",
  title: "Arrays",
  shortTitle: "Arrays",
  band: 1,
  order: 3,
  subtopics: [
    {
      id: "arr-scans",
      topicId: "03_arrays",
      title: "Single-Pass Scans",
      flashcard: {
        syntax: "int mx = a[0]; for (int x : a) mx = max(mx, x);",
        gotcha: "Initialize mx = a[0] (or INT_MIN), never 0, so all-negative arrays still work.",
        useCase: "Max/min element, second largest, sorted check in O(n) time."
      },
      blueprints: [
        {
          id: "scan-max-upd",
          subtopicId: "arr-scans",
          tier: 1,
          pool: { mx: ["mx", "best"], x: ["x", "a[i]", "nums[i]"] },
          promptTpl: "Update running maximum {{mx}} with element {{x}}.",
          chunkTpls: ["{{mx}} = max({{mx}}, ", "{{x}});"]
        },
        {
          id: "scan-is-sorted-step",
          subtopicId: "arr-scans",
          tier: 1,
          pool: { a: ["a", "nums", "arr"] },
          promptTpl: "Return false if {{a}}[i] < {{a}}[i - 1] while scanning sortedness.",
          chunkTpls: ["if ({{a}}[i] < {{a}}[i - 1]) ", "return false;"]
        },
        {
          id: "scan-second-max",
          subtopicId: "arr-scans",
          tier: 2,
          pool: [
            { key: "fs_x",  f: "first", s: "second", x: "x" },
            { key: "fs_ai", f: "first", s: "second", x: "a[i]" },
            { key: "mx_x",  f: "mx1",   s: "mx2",    x: "x" },
            { key: "mx_ai", f: "mx1",   s: "mx2",    x: "a[i]" }
          ],
          promptTpl: "Update distinct second largest {{s}} when {{x}} is strictly between {{s}} and {{f}}.",
          chunkTpls: ["else if ({{x}} > {{s}} && ", "{{x}} < {{f}}) ", "{{s}} = {{x}};"]
        },
        {
          id: "scan-stock-profit",
          subtopicId: "arr-scans",
          tier: 3,
          pool: { mn: ["minPrice", "mn"], ans: ["profit", "best"], p: ["p", "prices[i]"] },
          promptTpl: "Update running minimum {{mn}} and max profit {{ans}} for price {{p}}.",
          chunkTpls: ["{{mn}} = min({{mn}}, {{p}}); ", "{{ans}} = max({{ans}}, {{p}} - {{mn}});"]
        }
      ]
    },
    {
      id: "arr-inplace",
      topicId: "03_arrays",
      title: "In-Place Edits",
      flashcard: {
        syntax: "reverse(v.begin(), v.end()); | rotate(v.begin(), v.begin() + k, v.end());",
        gotcha: "Take k %= n before rotating! rotate(begin, begin + k, end) shifts LEFT by k.",
        useCase: "Reverse array, rotate by k, move zeroes, in-place deduplication."
      },
      blueprints: [
        {
          id: "arr-swap-ends",
          subtopicId: "arr-inplace",
          tier: 1,
          pool: { a: ["a", "nums", "v"] },
          promptTpl: "Swap elements at indices l and r in {{a}} and advance both inward.",
          chunkTpls: ["swap({{a}}[l++], ", "{{a}}[r--]);"]
        },
        {
          id: "arr-reverse-all",
          subtopicId: "arr-inplace",
          tier: 1,
          pool: { v: ["v", "nums", "a"] },
          promptTpl: "Reverse all elements of vector {{v}} in-place.",
          chunkTpls: ["reverse({{v}}.begin(), ", "{{v}}.end());"]
        },
        {
          id: "arr-rotate-left",
          subtopicId: "arr-inplace",
          tier: 2,
          pool: { v: ["v", "nums", "a"], k: ["k", "d"] },
          promptTpl: "Left-rotate vector {{v}} by {{k}} positions (0 <= {{k}} < n) using rotate.",
          chunkTpls: ["rotate({{v}}.begin(), ", "{{v}}.begin() + {{k}}, ", "{{v}}.end());"]
        },
        {
          id: "arr-move-zero",
          subtopicId: "arr-inplace",
          tier: 3,
          pool: { a: ["a", "nums"], j: ["j", "pos"] },
          promptTpl: "If {{a}}[i] != 0, swap it to write-index {{j}} and increment {{j}}.",
          chunkTpls: ["if ({{a}}[i] != 0) ", "swap({{a}}[{{j}}++], ", "{{a}}[i]);"]
        }
      ]
    },
    {
      id: "arr-prefix-sum",
      topicId: "03_arrays",
      title: "Prefix Sum",
      flashcard: {
        syntax: "pref[i + 1] = pref[i] + a[i]; | int s = pref[r + 1] - pref[l];",
        gotcha: "Size n + 1 with pref[0] = 0 avoids any l == 0 special case on range [l, r].",
        useCase: "O(1) range sum queries, equilibrium index, subarray sum checks."
      },
      blueprints: [
        {
          id: "pref-step",
          subtopicId: "arr-prefix-sum",
          tier: 1,
          pool: { pref: ["pref", "ps"], a: ["a", "nums", "arr"] },
          promptTpl: "Compute 1-indexed prefix sum {{pref}}[i + 1] from {{pref}}[i] and {{a}}[i].",
          chunkTpls: ["{{pref}}[i + 1] = ", "{{pref}}[i] + ", "{{a}}[i];"]
        },
        {
          id: "pref-range",
          subtopicId: "arr-prefix-sum",
          tier: 1,
          pool: { pref: ["pref", "ps"], res: ["sum", "ans"] },
          promptTpl: "Store inclusive [l, r] sum from 1-indexed {{pref}} into int {{res}}.",
          chunkTpls: ["int {{res}} = ", "{{pref}}[r + 1] ", "- {{pref}}[l];"]
        },
        {
          id: "pref-partial",
          subtopicId: "arr-prefix-sum",
          tier: 2,
          pool: { a: ["a", "nums"], pref: ["pref", "ps"] },
          promptTpl: "Fill 1-indexed {{pref}} (starting at {{pref}}.begin() + 1) from {{a}} using partial_sum.",
          chunkTpls: ["partial_sum({{a}}.begin(), ", "{{a}}.end(), ", "{{pref}}.begin() + 1);"]
        },
        {
          id: "pref-diff",
          subtopicId: "arr-prefix-sum",
          tier: 3,
          pool: { d: ["diff", "d"], x: ["x", "val", "1"] },
          promptTpl: "Add {{x}} over inclusive range [l, r] in difference array {{d}}.",
          chunkTpls: ["{{d}}[l] += {{x}}; ", "{{d}}[r + 1] -= {{x}};"]
        }
      ]
    },
    {
      id: "arr-kadane",
      topicId: "03_arrays",
      title: "Kadane's Algorithm",
      flashcard: {
        syntax: "cur = max(x, cur + x); best = max(best, cur);",
        gotcha: "Initialize best = a[0] (or INT_MIN) so negative-only arrays return the largest negative element.",
        useCase: "Maximum subarray sum in O(n) time and O(1) space."
      },
      blueprints: [
        {
          id: "kad-cur",
          subtopicId: "arr-kadane",
          tier: 1,
          pool: { cur: ["cur", "sum"], x: ["x", "a[i]", "nums[i]"] },
          promptTpl: "Update Kadane's running subarray sum {{cur}} with {{x}}.",
          chunkTpls: ["{{cur}} = max({{x}}, ", "{{cur}} + {{x}});"]
        },
        {
          id: "kad-best",
          subtopicId: "arr-kadane",
          tier: 1,
          pool: { best: ["best", "ans", "mx"], cur: ["cur", "sum"] },
          promptTpl: "Update overall maximum {{best}} with current subarray sum {{cur}}.",
          chunkTpls: ["{{best}} = max({{best}}, ", "{{cur}});"]
        },
        {
          id: "kad-reset",
          subtopicId: "arr-kadane",
          tier: 2,
          pool: { cur: ["cur", "sum"] },
          promptTpl: "Reset running sum {{cur}} to 0 if it drops below 0.",
          chunkTpls: ["if ({{cur}} < 0) ", "{{cur}} = 0;"]
        },
        {
          id: "kad-both",
          subtopicId: "arr-kadane",
          tier: 3,
          pool: { cur: ["cur", "currSum"], best: ["best", "maxSum"], x: ["x", "nums[i]"] },
          promptTpl: "Write Kadane's combined update for {{cur}} and {{best}} with {{x}}.",
          chunkTpls: ["{{cur}} = max({{x}}, {{cur}} + {{x}}); ", "{{best}} = max({{best}}, {{cur}});"]
        }
      ]
    },
    {
      id: "arr-matrix",
      topicId: "03_arrays",
      title: "2D Matrix Basics",
      flashcard: {
        syntax: "swap(mat[i][j], mat[j][i]); | reverse(row.begin(), row.end());",
        gotcha: "Transpose inner loop starts at j = i + 1 (starting at 0 swaps every pair twice!).",
        useCase: "Matrix transpose, 90-degree clockwise rotation, row/column traversals."
      },
      blueprints: [
        {
          id: "mat-swap-diag",
          subtopicId: "arr-matrix",
          tier: 1,
          pool: { m: ["mat", "matrix", "grid"] },
          promptTpl: "Swap {{m}}[i][j] with its transpose mirror {{m}}[j][i].",
          chunkTpls: ["swap({{m}}[i][j], ", "{{m}}[j][i]);"]
        },
        {
          id: "mat-rev-row",
          subtopicId: "arr-matrix",
          tier: 2,
          pool: { m: ["mat", "matrix", "grid"] },
          promptTpl: "Reverse each row of 2D vector {{m}} in-place.",
          chunkTpls: ["for (auto& row : {{m}}) ", "reverse(row.begin(), ", "row.end());"]
        },
        {
          id: "mat-diag-sum",
          subtopicId: "arr-matrix",
          tier: 2,
          pool: { m: ["mat", "grid"], sum: ["sum", "diagSum"] },
          promptTpl: "Add main diagonal element {{m}}[i][i] to {{sum}}.",
          chunkTpls: ["{{sum}} += ", "{{m}}[i][i];"]
        },
        {
          id: "mat-spiral-hdr",
          subtopicId: "arr-matrix",
          tier: 3,
          pool: [
            { key: "tblr", t: "top", b: "bottom", l: "left", r: "right" },
            { key: "rc",   t: "r1",  b: "r2",     l: "c1",   r: "c2" }
          ],
          promptTpl: "Write the outer while-header for spiral traversal with {{t}}, {{b}}, {{l}}, {{r}}.",
          chunkTpls: ["while ({{t}} <= {{b}} && ", "{{l}} <= {{r}})"]
        }
      ]
    }
  ],
  bossTasks: {
    light: [
      {
        id: "boss-arr-light-1",
        topicId: "03_arrays",
        subtopicId: "arr-kadane",
        isBoss: true,
        tier: 2,
        promptTpl: "Run Kadane's loop over vector nums with cur = 0 and best = INT_MIN.",
        chunkTpls: [
          "for (int x : nums) {\n",
          "    cur = max(x, cur + x);\n",
          "    best = max(best, cur);\n",
          "}"
        ]
      },
      {
        id: "boss-arr-light-2",
        topicId: "03_arrays",
        subtopicId: "arr-prefix-sum",
        isBoss: true,
        tier: 2,
        promptTpl: "Build 1-indexed prefix sum pref of size n + 1 from vector a, then compute range [l, r] into int ans.",
        chunkTpls: [
          "for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + a[i];\n",
          "int ans = pref[r + 1] - pref[l];"
        ]
      }
    ],
    hard: [
      {
        id: "boss-arr-hard-1",
        topicId: "03_arrays",
        subtopicId: "arr-matrix",
        isBoss: true,
        tier: 3,
        promptTpl: "Rotate n x n matrix mat 90 degrees clockwise in-place (transpose + reverse rows).",
        chunkTpls: [
          "for (int i = 0; i < n; i++) {\n",
          "    for (int j = i + 1; j < n; j++)\n",
          "        swap(mat[i][j], mat[j][i]);\n",
          "}\n",
          "for (auto& row : mat)\n",
          "    reverse(row.begin(), row.end());"
        ]
      },
      {
        id: "boss-arr-hard-2",
        topicId: "03_arrays",
        subtopicId: "arr-inplace",
        isBoss: true,
        tier: 3,
        promptTpl: "Right-rotate vector nums of size n by k positions in-place using 3 reverses.",
        chunkTpls: [
          "k %= n;\n",
          "reverse(nums.begin(), nums.end());\n",
          "reverse(nums.begin(), nums.begin() + k);\n",
          "reverse(nums.begin() + k, nums.end());"
        ]
      }
    ]
  }
};
