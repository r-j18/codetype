// Topic 3: Arrays (Band 1 — Foundations)
// 5 subtopics x 9 blueprints (3 T1 / 3 T2 / 3 T3), 4 Light Bosses (2-3 lines), 4 Hard Bosses (5-7 lines)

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
        gotcha: "Initialize mx = a[0] (or INT_MIN), never 0, so all-negative arrays return the true maximum.",
        useCase: "Max/min element, second largest, sortedness check, and best buy/sell stock."
      },
      blueprints: [
        {
          id: "scan-minmax-upd",
          subtopicId: "arr-scans",
          tier: 1,
          pool: { best: ["best", "ans", "val"], x: ["x", "a[i]", "nums[i]"] },
          flipPool: "MINMAX_FLIPS",
          givenTpl: "int {{best}}, int {{x}}",
          promptTpl: "Update {{best}} with the {{word}} of {{best}} and {{x}} (use {{fn}}).",
          chunkTpls: ["{{best}} = {{fn}}({{best}}, ", "{{x}});"]
        },
        {
          id: "scan-is-sorted-step",
          subtopicId: "arr-scans",
          tier: 1,
          pool: { a: ["a", "nums", "arr"] },
          givenTpl: "vector<int> {{a}}, int i",
          promptTpl: "If {{a}}[i] < {{a}}[i - 1], return false (single line).",
          chunkTpls: ["if ({{a}}[i] < {{a}}[i - 1]) ", "return false;"]
        },
        {
          id: "scan-init-max",
          subtopicId: "arr-scans",
          tier: 1,
          pool: { mx: ["mx", "best", "mn"], a: ["a", "nums", "arr"] },
          givenTpl: "vector<int> {{a}} (non-empty)",
          promptTpl: "Declare int {{mx}} initialized to the first element {{a}}[0].",
          chunkTpls: ["int {{mx}} = ", "{{a}}[0];"]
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
          givenTpl: "int {{f}}, int {{s}}, int {{x}}",
          promptTpl: "Write the else-if branch updating distinct second largest {{s}} = {{x}} when {{x}} > {{s}} and {{x}} < {{f}}.",
          chunkTpls: ["else if ({{x}} > {{s}} && ", "{{x}} < {{f}}) ", "{{s}} = {{x}};"]
        },
        {
          id: "scan-count-match",
          subtopicId: "arr-scans",
          tier: 2,
          pool: { a: ["a", "nums"], t: ["target", "val"], cnt: ["cnt", "freq"] },
          givenTpl: "vector<int> {{a}}, int i, int {{t}}, int {{cnt}}",
          promptTpl: "Increment {{cnt}} when {{a}}[i] equals {{t}} (single line).",
          chunkTpls: ["if ({{a}}[i] == {{t}}) ", "{{cnt}}++;"]
        },
        {
          id: "scan-max-streak",
          subtopicId: "arr-scans",
          tier: 2,
          pool: { cur: ["cur", "streak"], best: ["best", "ans"] },
          givenTpl: "int {{cur}}, int {{best}}",
          promptTpl: "Increment {{cur}} and update {{best}} = max({{best}}, {{cur}}) (on one line).",
          chunkTpls: ["{{cur}}++; ", "{{best}} = max({{best}}, {{cur}});"]
        },
        {
          id: "scan-stock-profit",
          subtopicId: "arr-scans",
          tier: 3,
          pool: { mn: ["minPrice", "mn"], ans: ["profit", "best"], p: ["p", "prices[i]"] },
          givenTpl: "int {{mn}}, int {{ans}}, int {{p}}",
          promptTpl: "Update {{mn}} with min({{mn}}, {{p}}), then update {{ans}} with max({{ans}}, {{p}} - {{mn}}) (one line).",
          chunkTpls: ["{{mn}} = min({{mn}}, {{p}}); ", "{{ans}} = max({{ans}}, {{p}} - {{mn}});"]
        },
        {
          id: "scan-first-max-shift",
          subtopicId: "arr-scans",
          tier: 3,
          pool: [
            { key: "fs_x", f: "first", s: "second", x: "x" },
            { key: "m1_x", f: "mx1",   s: "mx2",    x: "x" }
          ],
          givenTpl: "int {{f}}, int {{s}}, int {{x}}",
          promptTpl: "If {{x}} > {{f}}, shift {{s}} = {{f}} and set {{f}} = {{x}} inside braces (single line).",
          chunkTpls: ["if ({{x}} > {{f}}) ", "{ {{s}} = {{f}}; ", "{{f}} = {{x}}; }"]
        },
        {
          id: "scan-sorted-loop",
          subtopicId: "arr-scans",
          tier: 3,
          pool: { a: ["a", "nums", "arr"], n: ["n", "sz"] },
          givenTpl: "vector<int> {{a}}, int {{n}}",
          promptTpl: "Loop int i from 1 to {{n}} - 1 and return false if {{a}}[i] < {{a}}[i - 1] (single line).",
          chunkTpls: ["for (int i = 1; i < {{n}}; i++) ", "if ({{a}}[i] < {{a}}[i - 1]) ", "return false;"],
          chunkAltsTpls: [["for (int i = 1; i < {{n}}; ++i) "], null, null]
        }
      ]
    },
    {
      id: "arr-inplace",
      topicId: "03_arrays",
      title: "In-Place Edits",
      flashcard: {
        syntax: "reverse(v.begin(), v.end()); | rotate(v.begin(), v.begin() + k, v.end());",
        gotcha: "Always normalize k %= n before rotating! rotate(begin, begin + k, end) shifts LEFT by k.",
        useCase: "Reverse array, rotate by k, move zeroes, and in-place compaction."
      },
      blueprints: [
        {
          id: "arr-swap-ends",
          subtopicId: "arr-inplace",
          tier: 1,
          pool: { a: ["a", "nums", "v"] },
          givenTpl: "vector<int> {{a}}, int l, int r",
          promptTpl: "Swap {{a}}[l] and {{a}}[r] while advancing l++ and r-- (use swap).",
          chunkTpls: ["swap({{a}}[l++], ", "{{a}}[r--]);"]
        },
        {
          id: "arr-reverse-all",
          subtopicId: "arr-inplace",
          tier: 1,
          pool: { v: ["v", "nums", "a"] },
          givenTpl: "vector<int> {{v}}",
          promptTpl: "Reverse all elements of vector {{v}} in place (use reverse).",
          chunkTpls: ["reverse({{v}}.begin(), ", "{{v}}.end());"]
        },
        {
          id: "arr-mod-k",
          subtopicId: "arr-inplace",
          tier: 1,
          pool: { k: ["k", "d", "steps"], n: ["n", "sz"] },
          givenTpl: "int {{k}}, int {{n}} (> 0)",
          promptTpl: "Normalize {{k}} in place modulo {{n}} (use %=).",
          chunkTpls: ["{{k}} %= ", "{{n}};"]
        },
        {
          id: "arr-rotate-left",
          subtopicId: "arr-inplace",
          tier: 2,
          pool: { v: ["v", "nums", "a"], k: ["k", "d"] },
          givenTpl: "vector<int> {{v}}, int {{k}} (0 <= {{k}} < n)",
          promptTpl: "Left-rotate vector {{v}} in place by {{k}} positions (use rotate).",
          chunkTpls: ["rotate({{v}}.begin(), ", "{{v}}.begin() + {{k}}, ", "{{v}}.end());"]
        },
        {
          id: "arr-reverse-sub",
          subtopicId: "arr-inplace",
          tier: 2,
          pool: { v: ["v", "nums", "a"], k: ["k", "m"] },
          givenTpl: "vector<int> {{v}}, int {{k}}",
          promptTpl: "Reverse the first {{k}} elements [0, {{k}}) of vector {{v}} in place (use reverse).",
          chunkTpls: ["reverse({{v}}.begin(), ", "{{v}}.begin() + {{k}});"]
        },
        {
          id: "arr-reverse-tail",
          subtopicId: "arr-inplace",
          tier: 2,
          pool: { v: ["v", "nums", "a"], k: ["k", "m"] },
          givenTpl: "vector<int> {{v}}, int {{k}}",
          promptTpl: "Reverse elements from index {{k}} to the end of {{v}} in place (use reverse).",
          chunkTpls: ["reverse({{v}}.begin() + {{k}}, ", "{{v}}.end());"]
        },
        {
          id: "arr-move-zero",
          subtopicId: "arr-inplace",
          tier: 3,
          pool: { a: ["a", "nums"], j: ["j", "pos"] },
          givenTpl: "vector<int> {{a}}, int i, int {{j}}",
          promptTpl: "If {{a}}[i] != 0, swap {{a}}[{{j}}++] with {{a}}[i] (use swap on one line).",
          chunkTpls: ["if ({{a}}[i] != 0) ", "swap({{a}}[{{j}}++], ", "{{a}}[i]);"]
        },
        {
          id: "arr-unique-erase",
          subtopicId: "arr-inplace",
          tier: 3,
          pool: { v: ["v", "nums", "a"] },
          givenTpl: "vector<int> {{v}} (sorted)",
          promptTpl: "Remove consecutive duplicates from {{v}} in place (use erase with unique).",
          chunkTpls: ["{{v}}.erase(unique({{v}}.begin(), ", "{{v}}.end()), ", "{{v}}.end());"]
        },
        {
          id: "arr-reverse-lr",
          subtopicId: "arr-inplace",
          tier: 3,
          pool: { v: ["v", "nums", "a"] },
          givenTpl: "vector<int> {{v}}, int l, int r",
          promptTpl: "Reverse the inclusive subarray [l, r] of {{v}} in place (use reverse with + r + 1).",
          chunkTpls: ["reverse({{v}}.begin() + l, ", "{{v}}.begin() + r + 1);"]
        }
      ]
    },
    {
      id: "arr-prefix-sum",
      topicId: "03_arrays",
      title: "Prefix Sum",
      flashcard: {
        syntax: "pref[i + 1] = pref[i] + a[i]; | int s = pref[r + 1] - pref[l];",
        gotcha: "Allocate size n + 1 with pref[0] = 0 to avoid special-casing l == 0.",
        useCase: "O(1) range sum queries, pivot index, and difference arrays."
      },
      blueprints: [
        {
          id: "pref-step",
          subtopicId: "arr-prefix-sum",
          tier: 1,
          pool: { pref: ["pref", "ps"], a: ["a", "nums", "arr"] },
          givenTpl: "vector<int> {{pref}}, vector<int> {{a}}, int i",
          promptTpl: "Set 1-indexed prefix sum {{pref}}[i + 1] to {{pref}}[i] + {{a}}[i].",
          chunkTpls: ["{{pref}}[i + 1] = ", "{{pref}}[i] + ", "{{a}}[i];"]
        },
        {
          id: "pref-range",
          subtopicId: "arr-prefix-sum",
          tier: 1,
          pool: { pref: ["pref", "ps"], res: ["sum", "ans"] },
          givenTpl: "vector<int> {{pref}} (1-indexed), int l, int r",
          promptTpl: "Declare int {{res}} as the inclusive range [l, r] sum from {{pref}}.",
          chunkTpls: ["int {{res}} = ", "{{pref}}[r + 1] ", "- {{pref}}[l];"]
        },
        {
          id: "pref-decl",
          subtopicId: "arr-prefix-sum",
          tier: 1,
          pool: { pref: ["pref", "ps"], n: ["n", "sz"] },
          givenTpl: "int {{n}}",
          promptTpl: "Declare 1-indexed prefix vector<int> {{pref}} of size {{n}} + 1 filled with 0.",
          chunkTpls: ["vector<int> {{pref}}", "({{n}} + 1, 0);"]
        },
        {
          id: "pref-partial",
          subtopicId: "arr-prefix-sum",
          tier: 2,
          pool: { a: ["a", "nums"], pref: ["pref", "ps"] },
          givenTpl: "vector<int> {{a}}, vector<int> {{pref}} (size n + 1)",
          promptTpl: "Compute prefix sums of {{a}} starting at {{pref}}.begin() + 1 (use partial_sum).",
          chunkTpls: ["partial_sum({{a}}.begin(), ", "{{a}}.end(), ", "{{pref}}.begin() + 1);"]
        },
        {
          id: "pref-inplace-step",
          subtopicId: "arr-prefix-sum",
          tier: 2,
          pool: { a: ["a", "nums", "pref"] },
          givenTpl: "vector<int> {{a}}, int i (>= 1)",
          promptTpl: "Convert {{a}} into a running prefix sum in place by adding {{a}}[i - 1] to {{a}}[i] (use +=).",
          chunkTpls: ["{{a}}[i] += ", "{{a}}[i - 1];"]
        },
        {
          id: "pref-pivot-check",
          subtopicId: "arr-prefix-sum",
          tier: 2,
          pool: { a: ["a", "nums"], left: ["leftSum", "ls"], tot: ["total", "tot"] },
          givenTpl: "vector<int> {{a}}, int i, int {{left}}, int {{tot}}",
          promptTpl: "Write the if condition checking if {{left}} equals the right-side sum {{tot}} - {{left}} - {{a}}[i].",
          chunkTpls: ["if ({{left}} == ", "{{tot}} - {{left}} - {{a}}[i])"]
        },
        {
          id: "pref-diff",
          subtopicId: "arr-prefix-sum",
          tier: 3,
          pool: { d: ["diff", "d"], x: ["x", "val", "delta"] },
          givenTpl: "vector<int> {{d}} (size n + 1), int l, int r, int {{x}}",
          promptTpl: "Add {{x}} across inclusive range [l, r] in difference array {{d}} (update {{d}}[l] and {{d}}[r + 1]).",
          chunkTpls: ["{{d}}[l] += {{x}}; ", "{{d}}[r + 1] -= {{x}};"]
        },
        {
          id: "pref-build-loop",
          subtopicId: "arr-prefix-sum",
          tier: 3,
          pool: { pref: ["pref", "ps"], a: ["a", "nums"] },
          givenTpl: "vector<int> {{pref}} (size n + 1), vector<int> {{a}}, int n",
          promptTpl: "Loop int i from 0 to n - 1 filling {{pref}}[i + 1] = {{pref}}[i] + {{a}}[i] (single line).",
          chunkTpls: ["for (int i = 0; i < n; i++) ", "{{pref}}[i + 1] = {{pref}}[i] + {{a}}[i];"]
        },
        {
          id: "pref-suffix-step",
          subtopicId: "arr-prefix-sum",
          tier: 3,
          pool: { suf: ["suf", "rightProd"], a: ["a", "nums"] },
          givenTpl: "vector<int> {{suf}}, vector<int> {{a}}, int i",
          promptTpl: "Set suffix sum {{suf}}[i] = {{suf}}[i + 1] + {{a}}[i].",
          chunkTpls: ["{{suf}}[i] = ", "{{suf}}[i + 1] + ", "{{a}}[i];"]
        }
      ]
    },
    {
      id: "arr-kadane",
      topicId: "03_arrays",
      title: "Kadane's Algorithm",
      flashcard: {
        syntax: "cur = max(x, cur + x); best = max(best, cur);",
        gotcha: "Initialize best = a[0] (or INT_MIN), never 0, so all-negative arrays still work.",
        useCase: "Maximum subarray sum in O(n) time and O(1) space."
      },
      blueprints: [
        {
          id: "kad-cur",
          subtopicId: "arr-kadane",
          tier: 1,
          pool: { cur: ["cur", "curSum"], x: ["x", "a[i]", "nums[i]"] },
          givenTpl: "int {{cur}}, int {{x}}",
          promptTpl: "Update Kadane's running sum {{cur}} to either restart at {{x}} or extend {{cur}} + {{x}} (use max).",
          chunkTpls: ["{{cur}} = max({{x}}, ", "{{cur}} + {{x}});"]
        },
        {
          id: "kad-best",
          subtopicId: "arr-kadane",
          tier: 1,
          pool: { best: ["best", "ans", "mx"], cur: ["cur", "curSum"] },
          givenTpl: "int {{best}}, int {{cur}}",
          promptTpl: "Update overall maximum {{best}} with {{cur}} (use max).",
          chunkTpls: ["{{best}} = max({{best}}, ", "{{cur}});"]
        },
        {
          id: "kad-init",
          subtopicId: "arr-kadane",
          tier: 1,
          pool: { cur: ["cur", "sum"], best: ["best", "ans"], a: ["nums", "a"] },
          givenTpl: "vector<int> {{a}} (non-empty)",
          promptTpl: "Declare int {{cur}} = 0 and {{best}} = {{a}}[0] on one declaration line.",
          chunkTpls: ["int {{cur}} = 0, ", "{{best}} = {{a}}[0];"]
        },
        {
          id: "kad-reset",
          subtopicId: "arr-kadane",
          tier: 2,
          pool: { cur: ["cur", "sum"] },
          givenTpl: "int {{cur}}",
          promptTpl: "Reset {{cur}} to 0 if {{cur}} drops below 0 (single line).",
          chunkTpls: ["if ({{cur}} < 0) ", "{{cur}} = 0;"]
        },
        {
          id: "kad-min-cur",
          subtopicId: "arr-kadane",
          tier: 2,
          pool: { cur: ["minCur", "cur"], x: ["x", "nums[i]"] },
          givenTpl: "int {{cur}}, int {{x}}",
          promptTpl: "Update minimum-subarray running sum {{cur}} to restart at {{x}} or extend {{cur}} + {{x}} (use min).",
          chunkTpls: ["{{cur}} = min({{x}}, ", "{{cur}} + {{x}});"]
        },
        {
          id: "kad-add-best",
          subtopicId: "arr-kadane",
          tier: 2,
          pool: { cur: ["cur", "sum"], best: ["best", "ans"], x: ["x", "a[i]"] },
          givenTpl: "int {{cur}}, int {{best}}, int {{x}}",
          promptTpl: "Add {{x}} into {{cur}} (use +=), then update {{best}} = max({{best}}, {{cur}}) (on one line).",
          chunkTpls: ["{{cur}} += {{x}}; ", "{{best}} = max({{best}}, {{cur}});"]
        },
        {
          id: "kad-both",
          subtopicId: "arr-kadane",
          tier: 3,
          pool: { cur: ["cur", "curSum"], best: ["best", "maxSum"], x: ["x", "nums[i]"] },
          givenTpl: "int {{cur}}, int {{best}}, int {{x}}",
          promptTpl: "Update {{cur}} = max({{x}}, {{cur}} + {{x}}) and {{best}} = max({{best}}, {{cur}}) on one line.",
          chunkTpls: ["{{cur}} = max({{x}}, {{cur}} + {{x}}); ", "{{best}} = max({{best}}, {{cur}});"]
        },
        {
          id: "kad-circ-ans",
          subtopicId: "arr-kadane",
          tier: 3,
          pool: { mx: ["maxSum", "bestMax"], mn: ["minSum", "bestMin"], tot: ["total", "tot"] },
          givenTpl: "int {{mx}}, int {{mn}}, int {{tot}}",
          promptTpl: "Return {{mx}} if {{mx}} < 0, otherwise return max({{mx}}, {{tot}} - {{mn}}) (use ternary).",
          chunkTpls: ["return {{mx}} < 0 ? {{mx}} : ", "max({{mx}}, {{tot}} - {{mn}});"]
        },
        {
          id: "kad-prod-swap",
          subtopicId: "arr-kadane",
          tier: 3,
          pool: { mx: ["mx", "curMax"], mn: ["mn", "curMin"], x: ["x", "nums[i]"] },
          givenTpl: "int {{mx}}, int {{mn}}, int {{x}}",
          promptTpl: "For maximum product subarray, swap {{mx}} and {{mn}} whenever {{x}} < 0 (single line).",
          chunkTpls: ["if ({{x}} < 0) ", "swap({{mx}}, {{mn}});"]
        }
      ]
    },
    {
      id: "arr-matrix",
      topicId: "03_arrays",
      title: "2D Matrix Basics",
      flashcard: {
        syntax: "swap(mat[i][j], mat[j][i]); | reverse(row.begin(), row.end());",
        gotcha: "Transpose inner loop starts at j = i + 1; starting at 0 swaps every cell twice!",
        useCase: "Matrix transpose, 90-degree clockwise rotation, diagonals, and spiral traversal."
      },
      blueprints: [
        {
          id: "mat-swap-diag",
          subtopicId: "arr-matrix",
          tier: 1,
          pool: { m: ["mat", "matrix", "grid"] },
          givenTpl: "vector<vector<int>> {{m}}, int i, int j",
          promptTpl: "Swap {{m}}[i][j] with its transpose mirror {{m}}[j][i] (use swap).",
          chunkTpls: ["swap({{m}}[i][j], ", "{{m}}[j][i]);"]
        },
        {
          id: "mat-diag-sum",
          subtopicId: "arr-matrix",
          tier: 1,
          pool: { m: ["mat", "grid"], sum: ["sum", "diagSum"] },
          givenTpl: "vector<vector<int>> {{m}}, int i, int {{sum}}",
          promptTpl: "Add main diagonal cell {{m}}[i][i] to {{sum}} (use +=).",
          chunkTpls: ["{{sum}} += ", "{{m}}[i][i];"]
        },
        {
          id: "mat-anti-diag",
          subtopicId: "arr-matrix",
          tier: 1,
          pool: { m: ["mat", "grid"], sum: ["sum", "anti"] },
          givenTpl: "vector<vector<int>> {{m}}, int i, int n, int {{sum}}",
          promptTpl: "Add anti-diagonal cell {{m}}[i][n - 1 - i] to {{sum}} (use +=).",
          chunkTpls: ["{{sum}} += ", "{{m}}[i][n - 1 - i];"]
        },
        {
          id: "mat-rev-row",
          subtopicId: "arr-matrix",
          tier: 2,
          pool: { m: ["mat", "matrix", "grid"] },
          givenTpl: "vector<vector<int>> {{m}}",
          promptTpl: "Reverse every row of {{m}} in place (use for (auto& row : {{m}}) and reverse).",
          chunkTpls: ["for (auto& row : {{m}}) ", "reverse(row.begin(), ", "row.end());"]
        },
        {
          id: "mat-transpose-inner",
          subtopicId: "arr-matrix",
          tier: 2,
          pool: { n: ["n", "sz"] },
          givenTpl: "int i, int {{n}}",
          promptTpl: "Write the transpose inner for header starting j at i + 1 while j < {{n}}.",
          chunkTpls: ["for (int j = i + 1; ", "j < {{n}}; j++)"]
        },
        {
          id: "mat-dirs-decl",
          subtopicId: "arr-matrix",
          tier: 2,
          pool: { d: ["dirs", "d"] },
          givenTpl: "",
          promptTpl: "Declare int {{d}}[4][2] holding the 4 orthogonal steps {1,0}, {-1,0}, {0,1}, {0,-1}.",
          chunkTpls: ["int {{d}}[4][2] = ", "{{1,0}, {-1,0}, ", "{0,1}, {0,-1}};"]
        },
        {
          id: "mat-spiral-hdr",
          subtopicId: "arr-matrix",
          tier: 3,
          pool: [
            { key: "tblr", t: "top", b: "bottom", l: "left", r: "right" },
            { key: "rc",   t: "r1",  b: "r2",     l: "c1",   r: "c2" }
          ],
          givenTpl: "int {{t}}, int {{b}}, int {{l}}, int {{r}}",
          promptTpl: "Write the outer while header for spiral traversal while {{t}} <= {{b}} and {{l}} <= {{r}}.",
          chunkTpls: ["while ({{t}} <= {{b}} && ", "{{l}} <= {{r}})"]
        },
        {
          id: "mat-flat-idx",
          subtopicId: "arr-matrix",
          tier: 3,
          pool: { m: ["mat", "grid"], c: ["cols", "n"], v: ["val", "x"] },
          givenTpl: "vector<vector<int>> {{m}}, int mid, int {{c}}",
          promptTpl: "Declare int {{v}} reading flattened 1D index mid from 2D matrix {{m}} with {{c}} columns (use mid / {{c}} and mid % {{c}}).",
          chunkTpls: ["int {{v}} = ", "{{m}}[mid / {{c}}][mid % {{c}}];"]
        },
        {
          id: "mat-both-diags",
          subtopicId: "arr-matrix",
          tier: 3,
          pool: { m: ["mat", "grid"], sum: ["sum", "total"] },
          givenTpl: "vector<vector<int>> {{m}}, int i, int n, int {{sum}}",
          promptTpl: "Add {{m}}[i][i] to {{sum}}, and if i != n - 1 - i also add {{m}}[i][n - 1 - i] (one line).",
          chunkTpls: ["{{sum}} += {{m}}[i][i]; ", "if (i != n - 1 - i) ", "{{sum}} += {{m}}[i][n - 1 - i];"]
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
        givenTpl: "vector<int> nums, int cur, int best",
        promptTpl: "Loop int x over nums updating cur = max(x, cur + x) and best = max(best, cur).",
        chunkTpls: [
          "for (int x : nums) {\n",
          "  cur = max(x, cur + x); best = max(best, cur);\n",
          "}"
        ]
      },
      {
        id: "boss-arr-light-2",
        topicId: "03_arrays",
        subtopicId: "arr-prefix-sum",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> a, vector<int> pref (size n + 1), int n, int l, int r",
        promptTpl: "Build 1-indexed pref from a using i from 0 to n - 1, then declare int ans for inclusive range [l, r].",
        chunkTpls: [
          "for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + a[i];\n",
          "int ans = pref[r + 1] - pref[l];"
        ]
      },
      {
        id: "boss-arr-light-3",
        topicId: "03_arrays",
        subtopicId: "arr-scans",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> prices (non-empty)",
        promptTpl: "Declare int minPrice = prices[0], profit = 0; loop int p over prices updating minPrice with min and profit with max(profit, p - minPrice).",
        chunkTpls: [
          "int minPrice = prices[0], profit = 0;\n",
          "for (int p : prices) {\n",
          "  minPrice = min(minPrice, p); profit = max(profit, p - minPrice); }"
        ]
      },
      {
        id: "boss-arr-light-4",
        topicId: "03_arrays",
        subtopicId: "arr-inplace",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> nums, int n",
        promptTpl: "Initialize int j = 0, loop i from 0 to n - 1, and whenever nums[i] != 0 swap nums[j++] with nums[i].",
        chunkTpls: [
          "int j = 0;\n",
          "for (int i = 0; i < n; i++) if (nums[i] != 0) swap(nums[j++], nums[i]);"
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
        givenTpl: "vector<vector<int>> mat (n x n), int n",
        promptTpl: "Rotate mat 90 degrees clockwise in place: transpose with i in [0, n) and j in [i + 1, n), then reverse every row using auto& row.",
        chunkTpls: [
          "for (int i = 0; i < n; i++) {\n",
          "  for (int j = i + 1; j < n; j++)\n",
          "    swap(mat[i][j], mat[j][i]);\n",
          "}\n",
          "for (auto& row : mat)\n",
          "  reverse(row.begin(), row.end());"
        ]
      },
      {
        id: "boss-arr-hard-2",
        topicId: "03_arrays",
        subtopicId: "arr-inplace",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums (size n), int n (> 0), int k",
        promptTpl: "Right-rotate nums by k in place: normalize k %= n, reverse all, reverse [0, k), then reverse [k, n) (and return or finish).",
        chunkTpls: [
          "k %= n;\n",
          "reverse(nums.begin(), nums.end());\n",
          "reverse(nums.begin(), nums.begin() + k);\n",
          "reverse(nums.begin() + k, nums.end());\n",
          "return nums;"
        ]
      },
      {
        id: "boss-arr-hard-3",
        topicId: "03_arrays",
        subtopicId: "arr-scans",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums",
        promptTpl: "Find distinct second largest: declare int first = INT_MIN, second = INT_MIN; loop int x over nums shifting first->second when x > first, else updating second when x > second && x < first.",
        chunkTpls: [
          "int first = INT_MIN, second = INT_MIN;\n",
          "for (int x : nums) {\n",
          "  if (x > first) { second = first; first = x; }\n",
          "  else if (x > second && x < first) second = x;\n",
          "}\n",
          "return second;"
        ]
      },
      {
        id: "boss-arr-hard-4",
        topicId: "03_arrays",
        subtopicId: "arr-prefix-sum",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums, int n, int total",
        promptTpl: "Find pivot index: declare int leftSum = 0; loop i from 0 to n - 1, return i if leftSum == total - leftSum - nums[i], else add nums[i] to leftSum; return -1.",
        chunkTpls: [
          "int leftSum = 0;\n",
          "for (int i = 0; i < n; i++) {\n",
          "  if (leftSum == total - leftSum - nums[i]) return i;\n",
          "  leftSum += nums[i];\n",
          "}\n",
          "return -1;"
        ]
      }
    ]
  }
};
