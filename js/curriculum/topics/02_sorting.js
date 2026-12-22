// Topic 2: Sorting (Band 1 — Foundations)
// 5 subtopics x 9 blueprints (3 T1 / 3 T2 / 3 T3), 4 Light Bosses (2-3 lines), 4 Hard Bosses (5-7 lines)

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
      flashcards: [
        {
          title: "Init Min Index",
          blueprintIds: ["sel-init-min"],
          rows: [{ code: "int minIdx = i;", note: "start of pass" }],
          gotchas: ["Reset minIdx = i at the start of every pass"]
        },
        {
          title: "Outer Pass Header",
          blueprintIds: ["sel-outer-hdr"],
          rows: [{ code: "for (int i = 0; i < n - 1; i++)", note: "n - 1 passes" }],
          gotchas: ["Last element is already placed after n - 1 passes"]
        },
        {
          title: "Swap Min into Place",
          blueprintIds: ["sel-swap-end", "sel-swap-guard"],
          rows: [{ code: "swap(a[i], a[minIdx]);", note: "≤ n-1 swaps" }],
          gotchas: ["Guard minIdx != i to skip redundant self-swaps"]
        },
        {
          title: "Track Minimum",
          blueprintIds: ["sel-inner-cmp", "sel-inner-loop"],
          rows: [{ code: "for (int j = i + 1; j < n; j++)", note: "scan suffix" }],
          gotchas: ["Update minIdx = j when a[j] < a[minIdx]"]
        },
        {
          title: "Inner Scan Loop",
          blueprintIds: ["sel-inner-full", "sel-desc-cmp", "sel-init-and-scan"],
          rows: [{ code: "if (a[j] < a[minIdx]) minIdx = j;", note: "flip > for desc" }],
          gotchas: ["Always O(n²), unstable, O(1) extra space"]
        }
      ],
      blueprints: [
        {
          id: "sel-init-min",
          subtopicId: "sort-selection",
          tier: 1,
          pool: { idx: ["minIdx", "mn", "best"], i: ["i", "pos"] },
          givenTpl: "int {{i}}",
          promptTpl: "Declare int {{idx}} initialized to {{i}} at the start of a Selection Sort pass.",
          chunkTpls: ["int {{idx}} = ", "{{i}};"]
        },
        {
          id: "sel-swap-end",
          subtopicId: "sort-selection",
          tier: 1,
          pool: { a: ["a", "nums", "arr"], idx: ["minIdx", "mn"] },
          givenTpl: "vector<int> {{a}}, int i, int {{idx}}",
          promptTpl: "Swap {{a}}[i] and {{a}}[{{idx}}] in place (use swap).",
          chunkTpls: ["swap({{a}}[i], ", "{{a}}[{{idx}}]);"]
        },
        {
          id: "sel-outer-hdr",
          subtopicId: "sort-selection",
          tier: 1,
          pool: { n: ["n", "sz", "len"], i: ["i", "pos"] },
          givenTpl: "int {{n}}",
          promptTpl: "Write the Selection Sort outer for header running {{i}} from 0 while {{i}} < {{n}} - 1.",
          chunkTpls: ["for (int {{i}} = 0; ", "{{i}} < {{n}} - 1; ", "{{i}}++)"],
          chunkAltsTpls: [null, null, ["++{{i}})"]]
        },
        {
          id: "sel-inner-cmp",
          subtopicId: "sort-selection",
          tier: 2,
          pool: { a: ["a", "nums", "arr"], idx: ["minIdx", "mn"] },
          givenTpl: "vector<int> {{a}}, int j, int {{idx}}",
          promptTpl: "If {{a}}[j] < {{a}}[{{idx}}], assign {{idx}} = j (single line).",
          chunkTpls: ["if ({{a}}[j] < {{a}}[{{idx}}]) ", "{{idx}} = j;"]
        },
        {
          id: "sel-swap-guard",
          subtopicId: "sort-selection",
          tier: 2,
          pool: { a: ["a", "nums", "arr"], idx: ["minIdx", "mn"] },
          givenTpl: "vector<int> {{a}}, int i, int {{idx}}",
          promptTpl: "Only swap {{a}}[i] and {{a}}[{{idx}}] when {{idx}} != i (single-line if).",
          chunkTpls: ["if ({{idx}} != i) ", "swap({{a}}[i], {{a}}[{{idx}}]);"]
        },
        {
          id: "sel-inner-loop",
          subtopicId: "sort-selection",
          tier: 2,
          pool: { n: ["n", "sz"], i: ["i", "pos"] },
          givenTpl: "int {{i}}, int {{n}}",
          promptTpl: "Write the Selection Sort inner for header running j from {{i}} + 1 while j < {{n}}.",
          chunkTpls: ["for (int j = {{i}} + 1; ", "j < {{n}}; j++)"],
          chunkAltsTpls: [null, ["j < {{n}}; ++j)"]]
        },
        {
          id: "sel-inner-full",
          subtopicId: "sort-selection",
          tier: 3,
          pool: { a: ["a", "nums", "arr"], idx: ["minIdx", "mn"], n: ["n", "sz"] },
          givenTpl: "vector<int> {{a}}, int i, int {{idx}}, int {{n}}",
          promptTpl: "Write the full inner loop scanning j from i + 1 to {{n}} - 1 and updating {{idx}} = j whenever {{a}}[j] < {{a}}[{{idx}}].",
          chunkTpls: ["for (int j = i + 1; j < {{n}}; j++) ", "if ({{a}}[j] < {{a}}[{{idx}}]) ", "{{idx}} = j;"]
        },
        {
          id: "sel-desc-cmp",
          subtopicId: "sort-selection",
          tier: 3,
          pool: { a: ["a", "nums", "arr"], idx: ["maxIdx", "best"], n: ["n", "sz"] },
          givenTpl: "vector<int> {{a}}, int i, int {{idx}}, int {{n}}",
          promptTpl: "For descending Selection Sort, scan j from i + 1 to {{n}} - 1 updating {{idx}} = j when {{a}}[j] > {{a}}[{{idx}}].",
          chunkTpls: ["for (int j = i + 1; j < {{n}}; j++) ", "if ({{a}}[j] > {{a}}[{{idx}}]) ", "{{idx}} = j;"]
        },
        {
          id: "sel-init-and-scan",
          subtopicId: "sort-selection",
          tier: 3,
          pool: { a: ["a", "nums"], idx: ["minIdx", "mn"] },
          givenTpl: "vector<int> {{a}}, int i, int n",
          promptTpl: "Declare int {{idx}} = i, then scan j from i + 1 to n - 1 updating {{idx}} if {{a}}[j] < {{a}}[{{idx}}].",
          chunkTpls: ["int {{idx}} = i; ", "for (int j = i + 1; j < n; j++) ", "if ({{a}}[j] < {{a}}[{{idx}}]) {{idx}} = j;"]
        }
      ]
    },
    {
      id: "sort-bubble",
      topicId: "02_sorting",
      title: "Bubble Sort",
      flashcards: [
        {
          title: "Early-Exit Flag",
          blueprintIds: ["bub-flag", "bub-early-exit"],
          rows: [
            { code: "bool swapped = false;", note: "before inner loop" },
            { code: "if (!swapped) break;", note: "O(n) if sorted" }
          ],
          gotchas: ["Reset swapped = false on every outer pass"]
        },
        {
          title: "Adjacent Swap",
          blueprintIds: ["bub-adj-swap", "bub-swap-and-flag"],
          rows: [{ code: "if (a[j] > a[j + 1]) swap(a[j], a[j + 1]);", note: "bubble right" }],
          gotchas: ["Set swapped = true whenever a swap runs"]
        },
        {
          title: "Loop Bounds",
          blueprintIds: ["bub-inner-bound", "bub-outer-hdr"],
          rows: [
            { code: "for (int i = 0; i < n - 1; i++)", note: "outer pass" },
            { code: "for (int j = 0; j < n - i - 1; j++)", note: "skip sorted tail" }
          ],
          gotchas: ["Inner bound stops at n - i - 1 to avoid OOB"]
        },
        {
          title: "Swap & Count Block",
          blueprintIds: ["bub-if-block", "bub-desc-if", "bub-inv-count"],
          rows: [{ code: "if (a[j] > a[j + 1]) { swap(a[j], a[j + 1]); swapped = true; }", note: "flip < for desc" }],
          gotchas: ["O(n²) worst case, stable, in place"]
        }
      ],
      blueprints: [
        {
          id: "bub-flag",
          subtopicId: "sort-bubble",
          tier: 1,
          pool: { flag: ["swapped", "changed", "moved"] },
          givenTpl: "",
          promptTpl: "Declare bool {{flag}} initialized to false before Bubble Sort's inner loop.",
          chunkTpls: ["bool {{flag}} = ", "false;"]
        },
        {
          id: "bub-early-exit",
          subtopicId: "sort-bubble",
          tier: 1,
          pool: { flag: ["swapped", "changed", "moved"] },
          givenTpl: "bool {{flag}}",
          promptTpl: "Break out of Bubble Sort's outer loop if {{flag}} is false (use !{{flag}}).",
          chunkTpls: ["if (!{{flag}}) ", "break;"]
        },
        {
          id: "bub-adj-swap",
          subtopicId: "sort-bubble",
          tier: 1,
          pool: { a: ["a", "nums", "arr"], j: ["j", "i"] },
          givenTpl: "vector<int> {{a}}, int {{j}}",
          promptTpl: "Swap adjacent elements {{a}}[{{j}}] and {{a}}[{{j}} + 1] if {{a}}[{{j}}] > {{a}}[{{j}} + 1] (single line).",
          chunkTpls: ["if ({{a}}[{{j}}] > {{a}}[{{j}} + 1]) ", "swap({{a}}[{{j}}], {{a}}[{{j}} + 1]);"]
        },
        {
          id: "bub-inner-bound",
          subtopicId: "sort-bubble",
          tier: 2,
          pool: { n: ["n", "sz"], i: ["i", "pass"] },
          givenTpl: "int {{n}}, int {{i}}",
          promptTpl: "Write Bubble Sort's inner for header running j from 0 while j < {{n}} - {{i}} - 1.",
          chunkTpls: ["for (int j = 0; ", "j < {{n}} - {{i}} - 1; ", "j++)"],
          chunkAltsTpls: [null, null, ["++j)"]]
        },
        {
          id: "bub-swap-and-flag",
          subtopicId: "sort-bubble",
          tier: 2,
          pool: { a: ["a", "nums"], flag: ["swapped", "changed"] },
          givenTpl: "vector<int> {{a}}, int j, bool {{flag}}",
          promptTpl: "Swap {{a}}[j] with {{a}}[j + 1] and set {{flag}} = true (on one line).",
          chunkTpls: ["swap({{a}}[j], {{a}}[j + 1]); ", "{{flag}} = true;"]
        },
        {
          id: "bub-outer-hdr",
          subtopicId: "sort-bubble",
          tier: 2,
          pool: { n: ["n", "sz"], i: ["i", "pass"] },
          givenTpl: "int {{n}}",
          promptTpl: "Write Bubble Sort's outer for header running {{i}} from 0 while {{i}} < {{n}} - 1.",
          chunkTpls: ["for (int {{i}} = 0; ", "{{i}} < {{n}} - 1; ", "{{i}}++)"],
          chunkAltsTpls: [null, null, ["++{{i}})"]]
        },
        {
          id: "bub-if-block",
          subtopicId: "sort-bubble",
          tier: 3,
          pool: { a: ["a", "nums", "arr"], flag: ["swapped", "changed"] },
          givenTpl: "vector<int> {{a}}, int j, bool {{flag}}",
          promptTpl: "If {{a}}[j] > {{a}}[j + 1], swap them and set {{flag}} = true inside braces (single line).",
          chunkTpls: ["if ({{a}}[j] > {{a}}[j + 1]) ", "{ swap({{a}}[j], {{a}}[j + 1]); ", "{{flag}} = true; }"]
        },
        {
          id: "bub-desc-if",
          subtopicId: "sort-bubble",
          tier: 3,
          pool: { a: ["a", "nums"], flag: ["swapped", "moved"] },
          givenTpl: "vector<int> {{a}}, int j, bool {{flag}}",
          promptTpl: "For descending Bubble Sort, if {{a}}[j] < {{a}}[j + 1], swap them and set {{flag}} = true inside braces.",
          chunkTpls: ["if ({{a}}[j] < {{a}}[j + 1]) ", "{ swap({{a}}[j], {{a}}[j + 1]); ", "{{flag}} = true; }"]
        },
        {
          id: "bub-inv-count",
          subtopicId: "sort-bubble",
          tier: 3,
          pool: { a: ["a", "nums"], cnt: ["swaps", "inv"] },
          givenTpl: "vector<int> {{a}}, int j, int {{cnt}}",
          promptTpl: "If {{a}}[j] > {{a}}[j + 1], swap them and increment {{cnt}} inside braces (single line).",
          chunkTpls: ["if ({{a}}[j] > {{a}}[j + 1]) ", "{ swap({{a}}[j], {{a}}[j + 1]); ", "{{cnt}}++; }"]
        }
      ]
    },
    {
      id: "sort-insertion",
      topicId: "02_sorting",
      title: "Insertion Sort",
      flashcards: [
        {
          title: "Pick Key",
          blueprintIds: ["ins-key-init", "ins-outer-header"],
          rows: [
            { code: "for (int i = 1; i < n; i++)", note: "start at 1" },
            { code: "int key = a[i], j = i - 1;", note: "save key" }
          ],
          gotchas: ["Prefix [0..i-1] is already sorted"]
        },
        {
          title: "Insert Key",
          blueprintIds: ["ins-place-key"],
          rows: [{ code: "a[j + 1] = key;", note: "place key" }],
          gotchas: ["j stops one slot left of the open position"]
        },
        {
          title: "Shift Loop Header",
          blueprintIds: ["ins-while-hdr", "ins-shift-step"],
          rows: [{ code: "while (j >= 0 && a[j] > key)", note: "open slot" }],
          gotchas: ["Check j >= 0 BEFORE indexing a[j]"]
        },
        {
          title: "Shift Right & Place",
          blueprintIds: ["ins-while-shift", "ins-while-desc", "ins-shift-and-place", "ins-shift-compact"],
          rows: [{ code: "while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }", note: "flip < for desc" }],
          gotchas: ["O(n) on nearly-sorted input, stable, in place"]
        }
      ],
      blueprints: [
        {
          id: "ins-key-init",
          subtopicId: "sort-insertion",
          tier: 1,
          pool: { a: ["a", "nums", "arr"], k: ["key", "cur", "val"] },
          givenTpl: "vector<int> {{a}}, int i",
          promptTpl: "Declare int {{k}} = {{a}}[i] and int j = i - 1 on one declaration line.",
          chunkTpls: ["int {{k}} = {{a}}[i], ", "j = i - 1;"]
        },
        {
          id: "ins-place-key",
          subtopicId: "sort-insertion",
          tier: 1,
          pool: { a: ["a", "nums", "arr"], k: ["key", "cur", "val"] },
          givenTpl: "vector<int> {{a}}, int j, int {{k}}",
          promptTpl: "Insert saved {{k}} into {{a}}[j + 1].",
          chunkTpls: ["{{a}}[j + 1] = ", "{{k}};"]
        },
        {
          id: "ins-outer-header",
          subtopicId: "sort-insertion",
          tier: 1,
          pool: { n: ["n", "sz", "len"] },
          givenTpl: "int {{n}}",
          promptTpl: "Write Insertion Sort's outer for header running i from 1 while i < {{n}}.",
          chunkTpls: ["for (int i = 1; ", "i < {{n}}; i++)"],
          chunkAltsTpls: [null, ["i < {{n}}; ++i)"]]
        },
        {
          id: "ins-while-hdr",
          subtopicId: "sort-insertion",
          tier: 2,
          pool: { a: ["a", "nums", "arr"], k: ["key", "cur"] },
          givenTpl: "vector<int> {{a}}, int j, int {{k}}",
          promptTpl: "Write the Insertion Sort while header continuing while j >= 0 and {{a}}[j] > {{k}}.",
          chunkTpls: ["while (j >= 0 && ", "{{a}}[j] > {{k}})"]
        },
        {
          id: "ins-shift-step",
          subtopicId: "sort-insertion",
          tier: 2,
          pool: { a: ["a", "nums", "arr"] },
          givenTpl: "vector<int> {{a}}, int j",
          promptTpl: "Shift {{a}}[j] one position right into {{a}}[j + 1] and decrement j (use j-- on one line).",
          chunkTpls: ["{{a}}[j + 1] = {{a}}[j]; ", "j--;"]
        },
        {
          id: "ins-while-shift",
          subtopicId: "sort-insertion",
          tier: 2,
          pool: { a: ["a", "nums", "arr"], k: ["key", "cur"] },
          givenTpl: "vector<int> {{a}}, int j, int {{k}}",
          promptTpl: "Write the while loop shifting {{a}}[j] to {{a}}[j + 1] and decrementing j while j >= 0 and {{a}}[j] > {{k}}.",
          chunkTpls: ["while (j >= 0 && {{a}}[j] > {{k}}) ", "{ {{a}}[j + 1] = {{a}}[j]; ", "j--; }"]
        },
        {
          id: "ins-while-desc",
          subtopicId: "sort-insertion",
          tier: 3,
          pool: { a: ["a", "nums"], k: ["key", "cur"] },
          givenTpl: "vector<int> {{a}}, int j, int {{k}}",
          promptTpl: "For descending Insertion Sort, shift {{a}}[j] right and decrement j while j >= 0 and {{a}}[j] < {{k}}.",
          chunkTpls: ["while (j >= 0 && {{a}}[j] < {{k}}) ", "{ {{a}}[j + 1] = {{a}}[j]; ", "j--; }"]
        },
        {
          id: "ins-shift-and-place",
          subtopicId: "sort-insertion",
          tier: 3,
          pool: { a: ["a", "nums"], k: ["key", "cur"] },
          givenTpl: "vector<int> {{a}}, int j, int {{k}}",
          promptTpl: "Run the shift loop while j >= 0 and {{a}}[j] > {{k}}, then store {{k}} at {{a}}[j + 1] (single line).",
          chunkTpls: ["while (j >= 0 && {{a}}[j] > {{k}}) { {{a}}[j + 1] = {{a}}[j]; j--; } ", "{{a}}[j + 1] = {{k}};"]
        },
        {
          id: "ins-shift-compact",
          subtopicId: "sort-insertion",
          tier: 3,
          pool: { a: ["a", "nums"], k: ["key", "cur"] },
          givenTpl: "vector<int> {{a}}, int i",
          promptTpl: "Declare int {{k}} = {{a}}[i], j = i - 1; then loop while j >= 0 && {{a}}[j] > {{k}} shifting right.",
          chunkTpls: ["int {{k}} = {{a}}[i], j = i - 1; ", "while (j >= 0 && {{a}}[j] > {{k}}) { {{a}}[j + 1] = {{a}}[j]; j--; }"]
        }
      ]
    },
    {
      id: "sort-merge",
      topicId: "02_sorting",
      title: "Merge Sort",
      flashcards: [
        {
          title: "Base & Midpoint",
          blueprintIds: ["ms-base-case", "ms-mid"],
          rows: [
            { code: "if (l >= r) return;", note: "base case" },
            { code: "int mid = l + (r - l) / 2;", note: "safe midpoint" }
          ],
          gotchas: ["Avoids int overflow vs (l + r) / 2"]
        },
        {
          title: "Merge Pointers",
          blueprintIds: ["ms-ptr-init"],
          rows: [{ code: "int i = l, j = mid + 1;", note: "two halves" }],
          gotchas: ["Left half is [l..mid], right is [mid+1..r]"]
        },
        {
          title: "Pick Smaller",
          blueprintIds: ["ms-cmp-push", "ms-inv-count-else"],
          rows: [{ code: "if (a[i] <= a[j]) tmp.push_back(a[i++]); else tmp.push_back(a[j++]);", note: "<= keeps stability" }],
          gotchas: ["Right-pick adds (mid - i + 1) inversions"]
        },
        {
          title: "Drain Tails",
          blueprintIds: ["ms-drain-left", "ms-drain-right"],
          rows: [
            { code: "while (i <= mid) tmp.push_back(a[i++]);", note: "left tail" },
            { code: "while (j <= r) tmp.push_back(a[j++]);", note: "right tail" }
          ],
          gotchas: ["Always drain both leftover halves"]
        },
        {
          title: "Recurse Halves",
          blueprintIds: ["ms-split-calls"],
          rows: [{ code: "mergeSort(a, l, mid); mergeSort(a, mid + 1, r);", note: "O(n log n)" }],
          gotchas: ["Stable sort using O(n) extra buffer space"]
        },
        {
          title: "Copy Back",
          blueprintIds: ["ms-copy-back"],
          rows: [{ code: "for (int k = 0; k < (int)tmp.size(); k++) a[l + k] = tmp[k];", note: "offset by l" }],
          gotchas: ["Write starting at a[l + k], not a[k]"]
        }
      ],
      blueprints: [
        {
          id: "ms-base-case",
          subtopicId: "sort-merge",
          tier: 1,
          pool: [
            { key: "lr", l: "l",   r: "r" },
            { key: "lh", l: "low", r: "high" },
            { key: "lo", l: "lo",  r: "hi" }
          ],
          givenTpl: "int {{l}}, int {{r}}",
          promptTpl: "Write the Merge Sort base case returning early when {{l}} >= {{r}}.",
          chunkTpls: ["if ({{l}} >= {{r}}) ", "return;"]
        },
        {
          id: "ms-mid",
          subtopicId: "sort-merge",
          tier: 1,
          pool: [
            { key: "lr", l: "l",   r: "r",    m: "mid" },
            { key: "lh", l: "low", r: "high", m: "mid" },
            { key: "lo", l: "lo",  r: "hi",   m: "m" }
          ],
          givenTpl: "int {{l}}, int {{r}}",
          promptTpl: "Declare int {{m}} as the midpoint between {{l}} and {{r}} (use {{l}} + ({{r}} - {{l}}) / 2).",
          chunkTpls: ["int {{m}} = ", "{{l}} + ({{r}} - {{l}}) / 2;"]
        },
        {
          id: "ms-ptr-init",
          subtopicId: "sort-merge",
          tier: 1,
          pool: [
            { key: "l_mid", l: "l",   m: "mid" },
            { key: "lo_m",  l: "lo",  m: "mid" }
          ],
          givenTpl: "int {{l}}, int {{m}}",
          promptTpl: "Declare merge pointers int i = {{l}} and j = {{m}} + 1 on one declaration line.",
          chunkTpls: ["int i = {{l}}, ", "j = {{m}} + 1;"]
        },
        {
          id: "ms-cmp-push",
          subtopicId: "sort-merge",
          tier: 2,
          pool: { a: ["a", "nums"], tmp: ["tmp", "buf"] },
          givenTpl: "vector<int> {{a}}, vector<int> {{tmp}}, int i, int j",
          promptTpl: "Push {{a}}[i++] if {{a}}[i] <= {{a}}[j], else push {{a}}[j++], into {{tmp}} (use if/else and push_back).",
          chunkTpls: ["if ({{a}}[i] <= {{a}}[j]) {{tmp}}.push_back({{a}}[i++]); ", "else {{tmp}}.push_back({{a}}[j++]);"]
        },
        {
          id: "ms-drain-left",
          subtopicId: "sort-merge",
          tier: 2,
          pool: { a: ["a", "nums"], tmp: ["tmp", "buf"] },
          givenTpl: "vector<int> {{a}}, vector<int> {{tmp}}, int i, int mid",
          promptTpl: "Write the while loop draining leftover left-half elements while i <= mid into {{tmp}} (use push_back).",
          chunkTpls: ["while (i <= mid) ", "{{tmp}}.push_back({{a}}[i++]);"]
        },
        {
          id: "ms-drain-right",
          subtopicId: "sort-merge",
          tier: 2,
          pool: { a: ["a", "nums"], tmp: ["tmp", "buf"] },
          givenTpl: "vector<int> {{a}}, vector<int> {{tmp}}, int j, int r",
          promptTpl: "Write the while loop draining leftover right-half elements while j <= r into {{tmp}} (use push_back).",
          chunkTpls: ["while (j <= r) ", "{{tmp}}.push_back({{a}}[j++]);"]
        },
        {
          id: "ms-split-calls",
          subtopicId: "sort-merge",
          tier: 3,
          pool: { fn: ["mergeSort", "ms"], a: ["a", "nums"] },
          givenTpl: "vector<int> {{a}}, int l, int mid, int r",
          promptTpl: "Call {{fn}} recursively on left half [l, mid] and then right half [mid + 1, r] (on one line).",
          chunkTpls: ["{{fn}}({{a}}, l, mid); ", "{{fn}}({{a}}, mid + 1, r);"]
        },
        {
          id: "ms-copy-back",
          subtopicId: "sort-merge",
          tier: 3,
          pool: { a: ["a", "nums"], tmp: ["tmp", "buf"] },
          givenTpl: "vector<int> {{a}}, vector<int> {{tmp}}, int l",
          promptTpl: "Copy every element from {{tmp}} back into {{a}} starting at index l using int k from 0 to (int){{tmp}}.size() - 1.",
          chunkTpls: ["for (int k = 0; k < (int){{tmp}}.size(); k++) ", "{{a}}[l + k] = {{tmp}}[k];"]
        },
        {
          id: "ms-inv-count-else",
          subtopicId: "sort-merge",
          tier: 3,
          pool: { a: ["a", "nums"], tmp: ["tmp", "buf"], cnt: ["inv", "cnt"] },
          givenTpl: "vector<int> {{a}}, vector<int> {{tmp}}, int i, int j, int mid, int {{cnt}}",
          promptTpl: "When {{a}}[i] > {{a}}[j], push {{a}}[j++] to {{tmp}} and add remaining left count (mid - i + 1) to {{cnt}}.",
          chunkTpls: ["else { {{tmp}}.push_back({{a}}[j++]); ", "{{cnt}} += mid - i + 1; }"]
        }
      ]
    },
    {
      id: "sort-quick-stl",
      topicId: "02_sorting",
      title: "Quick Sort & STL sort",
      flashcards: [
        {
          title: "STL Sort Ascending",
          blueprintIds: ["stl-sort-asc", "stl-sort-range"],
          rows: [
            { code: "sort(v.begin(), v.end());", note: "asc · O(n log n)" },
            { code: "sort(v.begin(), v.begin() + k);", note: "first k items" }
          ],
          gotchas: ["Second iterator is exclusive: [begin, end)"]
        },
        {
          title: "Lomuto Pivot",
          blueprintIds: ["qs-pivot-pick", "qs-lomuto-swap"],
          rows: [
            { code: "int p = a[r];", note: "pick pivot" },
            { code: "if (a[j] <= p) swap(a[i++], a[j]);", note: "partition <= p" }
          ],
          gotchas: ["Place pivot at a[i] after the loop ends"]
        },
        {
          title: "Desc & is_sorted",
          blueprintIds: ["stl-sort-desc", "stl-is-sorted"],
          rows: [
            { code: "sort(v.begin(), v.end(), greater<int>());", note: "descending" },
            { code: "bool ok = is_sorted(v.begin(), v.end());", note: "check order" }
          ],
          gotchas: ["Use stable_sort if equal order matters"]
        },
        {
          title: "Custom Lambda Sort",
          blueprintIds: ["stl-sort-lambda", "stl-sort-abs-lambda", "stl-sort-len-lambda"],
          rows: [
            { code: "sort(v.begin(), v.end(),", note: "custom lambda" },
            { code: "  [](const auto& a, const auto& b) { return a < b; });", note: "strict weak" }
          ],
          gotchas: ["Comparators must use < or >, never <= or >="]
        }
      ],
      blueprints: [
        {
          id: "stl-sort-asc",
          subtopicId: "sort-quick-stl",
          tier: 1,
          pool: { v: ["v", "nums", "a", "arr"] },
          givenTpl: "vector<int> {{v}}",
          promptTpl: "Sort vector {{v}} in place in ascending order (use sort).",
          chunkTpls: ["sort(", "{{v}}.begin(), ", "{{v}}.end());"]
        },
        {
          id: "stl-sort-range",
          subtopicId: "sort-quick-stl",
          tier: 1,
          pool: { v: ["v", "nums", "a"], k: ["k", "m"] },
          givenTpl: "vector<int> {{v}}, int {{k}}",
          promptTpl: "Sort only the first {{k}} elements of vector {{v}} ascending (use {{v}}.begin() + {{k}}).",
          chunkTpls: ["sort({{v}}.begin(), ", "{{v}}.begin() + {{k}});"]
        },
        {
          id: "qs-pivot-pick",
          subtopicId: "sort-quick-stl",
          tier: 1,
          pool: { a: ["a", "nums", "arr"], p: ["pivot", "p"] },
          givenTpl: "vector<int> {{a}}, int r",
          promptTpl: "Declare int {{p}} initialized to the rightmost element {{a}}[r] for Lomuto partition.",
          chunkTpls: ["int {{p}} = ", "{{a}}[r];"]
        },
        {
          id: "stl-sort-desc",
          subtopicId: "sort-quick-stl",
          tier: 2,
          pool: { v: ["v", "nums", "a"] },
          givenTpl: "vector<int> {{v}}",
          promptTpl: "Sort vector<int> {{v}} in place in descending order (use greater<int>()).",
          chunkTpls: ["sort({{v}}.begin(), ", "{{v}}.end(), ", "greater<int>());"],
          chunkAltsTpls: [null, null, ["greater<>());"]]
        },
        {
          id: "qs-lomuto-swap",
          subtopicId: "sort-quick-stl",
          tier: 2,
          pool: { a: ["a", "nums"], p: ["pivot", "p"] },
          givenTpl: "vector<int> {{a}}, int i, int j, int {{p}}",
          promptTpl: "In Lomuto partition, if {{a}}[j] <= {{p}}, swap {{a}}[i++] with {{a}}[j] (single line).",
          chunkTpls: ["if ({{a}}[j] <= {{p}}) ", "swap({{a}}[i++], ", "{{a}}[j]);"]
        },
        {
          id: "stl-is-sorted",
          subtopicId: "sort-quick-stl",
          tier: 2,
          pool: { v: ["v", "nums", "a"], ok: ["ok", "sorted"] },
          givenTpl: "vector<int> {{v}}",
          promptTpl: "Declare bool {{ok}} storing whether vector {{v}} is sorted ascending (use is_sorted).",
          chunkTpls: ["bool {{ok}} = ", "is_sorted({{v}}.begin(), ", "{{v}}.end());"]
        },
        {
          id: "stl-sort-lambda",
          subtopicId: "sort-quick-stl",
          tier: 3,
          pool: { vp: ["vp", "intervals", "edges"], field: ["first", "second"] },
          flipPool: "ORDER_FLIPS",
          givenTpl: "vector<pair<int, int>> {{vp}}",
          promptTpl: "Sort {{vp}} in place by .{{field}} {{dirWord}} (use a lambda with const auto& a, const auto& b).",
          chunkTpls: [
            "sort({{vp}}.begin(), {{vp}}.end(), ",
            "[](const auto& a, const auto& b){ ",
            "return a.{{field}} {{op}} b.{{field}}; });"
          ]
        },
        {
          id: "stl-sort-abs-lambda",
          subtopicId: "sort-quick-stl",
          tier: 3,
          pool: { v: ["nums", "a", "v"] },
          givenTpl: "vector<int> {{v}}",
          promptTpl: "Sort {{v}} in place by ascending absolute value (use a lambda with int a, int b and abs).",
          chunkTpls: [
            "sort({{v}}.begin(), {{v}}.end(), ",
            "[](int a, int b){ ",
            "return abs(a) < abs(b); });"
          ]
        },
        {
          id: "stl-sort-len-lambda",
          subtopicId: "sort-quick-stl",
          tier: 3,
          pool: { v: ["words", "strs", "v"] },
          givenTpl: "vector<string> {{v}}",
          promptTpl: "Sort string vector {{v}} in place by ascending length (use a lambda with const string& a, const string& b).",
          chunkTpls: [
            "sort({{v}}.begin(), {{v}}.end(), ",
            "[](const string& a, const string& b){ ",
            "return a.size() < b.size(); });"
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
        givenTpl: "vector<int> a, int i",
        promptTpl: "Declare int key = a[i], j = i - 1; shift elements right while j >= 0 && a[j] > key, then place key at a[j + 1].",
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
        givenTpl: "vector<int> nums (non-empty)",
        promptTpl: "Sort nums in place descending (use greater<int>()), then declare int mx = nums[0].",
        chunkTpls: [
          "sort(nums.begin(), nums.end(), greater<int>());\n",
          "int mx = nums[0];"
        ]
      },
      {
        id: "boss-sort-light-3",
        topicId: "02_sorting",
        subtopicId: "sort-merge",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> a, int l, int r",
        promptTpl: "Return early if l >= r, declare int mid using l + (r - l) / 2, then call mergeSort on both halves.",
        chunkTpls: [
          "if (l >= r) return;\n",
          "int mid = l + (r - l) / 2;\n",
          "mergeSort(a, l, mid); mergeSort(a, mid + 1, r);"
        ]
      },
      {
        id: "boss-sort-light-4",
        topicId: "02_sorting",
        subtopicId: "sort-selection",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> a, int i, int n",
        promptTpl: "Initialize int minIdx = i, scan j from i + 1 to n - 1 updating minIdx when a[j] < a[minIdx], then swap a[i] and a[minIdx].",
        chunkTpls: [
          "int minIdx = i;\n",
          "for (int j = i + 1; j < n; j++) if (a[j] < a[minIdx]) minIdx = j;\n",
          "swap(a[i], a[minIdx]);"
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
        givenTpl: "vector<int> a, int n",
        promptTpl: "Write full Selection Sort: outer loop i from 0 to n - 2, init int minIdx = i, inner loop j from i + 1 to n - 1 updating minIdx if a[j] < a[minIdx], then swap(a[i], a[minIdx]).",
        chunkTpls: [
          "for (int i = 0; i < n - 1; i++) {\n",
          "  int minIdx = i;\n",
          "  for (int j = i + 1; j < n; j++)\n",
          "    if (a[j] < a[minIdx]) minIdx = j;\n",
          "  swap(a[i], a[minIdx]);\n",
          "}"
        ]
      },
      {
        id: "boss-sort-hard-2",
        topicId: "02_sorting",
        subtopicId: "sort-bubble",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> a, int n",
        promptTpl: "Write Bubble Sort with early exit: outer loop i < n - 1, bool swapped = false, inner loop j < n - i - 1 swapping adjacent inversions and setting swapped = true, then break if !swapped.",
        chunkTpls: [
          "for (int i = 0; i < n - 1; i++) {\n",
          "  bool swapped = false;\n",
          "  for (int j = 0; j < n - i - 1; j++)\n",
          "    if (a[j] > a[j + 1]) { swap(a[j], a[j + 1]); swapped = true; }\n",
          "  if (!swapped) break;\n",
          "}"
        ]
      },
      {
        id: "boss-sort-hard-3",
        topicId: "02_sorting",
        subtopicId: "sort-quick-stl",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> a, int l, int r",
        promptTpl: "Write Lomuto partition: pivot = a[r], i = l, loop j from l to r - 1 swapping a[i++] and a[j] if a[j] <= pivot, then swap a[i] and a[r] and return i.",
        chunkTpls: [
          "int pivot = a[r], i = l;\n",
          "for (int j = l; j < r; j++)\n",
          "  if (a[j] <= pivot) swap(a[i++], a[j]);\n",
          "swap(a[i], a[r]);\n",
          "return i;"
        ]
      },
      {
        id: "boss-sort-hard-4",
        topicId: "02_sorting",
        subtopicId: "sort-merge",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> a, vector<int> tmp, int l, int mid, int r",
        promptTpl: "Merge sorted halves [l, mid] and [mid + 1, r] into tmp using i = l, j = mid + 1, and drain both remaining halves.",
        chunkTpls: [
          "int i = l, j = mid + 1;\n",
          "while (i <= mid && j <= r) {\n",
          "  if (a[i] <= a[j]) tmp.push_back(a[i++]);\n",
          "  else tmp.push_back(a[j++]);\n",
          "}\n",
          "while (i <= mid) tmp.push_back(a[i++]);\n",
          "while (j <= r) tmp.push_back(a[j++]);"
        ]
      }
    ]
  }
};
