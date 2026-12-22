// Topic 8: Binary Search (Band 2 — Patterns & Structures)
// 4 subtopics x 9 blueprints (3 T1 / 3 T2 / 3 T3), 4 Light Bosses (2-3 lines), 4 Hard Bosses (5-7 lines)

export const TOPIC_08_BINARY_SEARCH = {
  id: "08_binary_search",
  codeId: "cpp-binary-search",
  title: "Binary Search",
  shortTitle: "Binary Search",
  band: 2,
  order: 8,
  subtopics: [
    {
      id: "bs-classic",
      topicId: "08_binary_search",
      title: "Classic [l, r] Search",
      flashcards: [
        {
          title: "Closed Bounds & Loop",
          blueprintIds: ["bs-init-lr", "bs-while-le"],
          rows: [
            { code: "int l = 0, r = (int)a.size() - 1;", note: "closed [l, r]" },
            { code: "while (l <= r)", note: "inclusive" }
          ],
          gotchas: ["Cast a.size() to (int) before subtracting 1"]
        },
        {
          title: "Safe Midpoint",
          blueprintIds: ["bs-mid"],
          rows: [{ code: "int mid = l + (r - l) / 2;", note: "no overflow" }],
          gotchas: ["Never use (l + r) / 2 on large ints"]
        },
        {
          title: "Hit & Narrow",
          blueprintIds: ["bs-hit-ret", "bs-narrow-branch", "bs-body-step"],
          rows: [{ code: "if (a[mid] < t) l = mid + 1; else r = mid - 1;", note: "halve · O(log n)" }],
          gotchas: ["Return mid immediately if a[mid] == t"]
        },
        {
          title: "Insert Position",
          blueprintIds: ["bs-insert-pos"],
          rows: [{ code: "return l;", note: "after loop ends" }],
          gotchas: ["When l > r, l points to the insertion slot"]
        },
        {
          title: "Half-Open [l, r)",
          blueprintIds: ["bs-half-open-hdr", "bs-half-open-step"],
          rows: [
            { code: "int l = 0, r = (int)a.size(); while (l < r)", note: "half-open" },
            { code: "if (a[m] < t) l = m + 1; else r = m;", note: "lower bound" }
          ],
          gotchas: ["Keep r = m (not m - 1) in half-open search"]
        }
      ],
      blueprints: [
        {
          id: "bs-mid",
          subtopicId: "bs-classic",
          tier: 1,
          bundlePool: "BS_BUNDLES",
          givenTpl: "int {{l}}, int {{r}}",
          promptTpl: "Declare int {{m}} as the midpoint between {{l}} and {{r}} (use {{l}} + ({{r}} - {{l}}) / 2).",
          chunkTpls: ["int {{m}} = ", "{{l}} + ({{r}} - {{l}}) / 2;"],
          chunkAltsTpls: [null, ["{{l}} + (({{r}} - {{l}}) >> 1);"]]
        },
        {
          id: "bs-init-lr",
          subtopicId: "bs-classic",
          tier: 1,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}",
          promptTpl: "Declare closed search bounds int {{l}} = 0 and {{r}} = (int){{a}}.size() - 1 on one line.",
          chunkTpls: ["int {{l}} = 0, ", "{{r}} = (int){{a}}.size() - 1;"],
          chunkAltsTpls: [null, ["{{r}} = static_cast<int>({{a}}.size()) - 1;"]]
        },
        {
          id: "bs-while-le",
          subtopicId: "bs-classic",
          tier: 1,
          bundlePool: "BS_BUNDLES",
          givenTpl: "int {{l}}, int {{r}}",
          promptTpl: "Write the closed-interval binary search while header checking {{l}} <= {{r}}.",
          chunkTpls: ["while ({{l}} <= {{r}})"]
        },
        {
          id: "bs-hit-ret",
          subtopicId: "bs-classic",
          tier: 2,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{m}}, int {{t}}",
          promptTpl: "Return {{m}} if {{a}}[{{m}}] equals {{t}} (single line).",
          chunkTpls: ["if ({{a}}[{{m}}] == {{t}}) ", "return {{m}};"]
        },
        {
          id: "bs-narrow-branch",
          subtopicId: "bs-classic",
          tier: 2,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{l}}, int {{r}}, int {{m}}, int {{t}}",
          promptTpl: "If {{a}}[{{m}}] < {{t}}, move {{l}} = {{m}} + 1; else move {{r}} = {{m}} - 1 (one line).",
          chunkTpls: ["if ({{a}}[{{m}}] < {{t}}) {{l}} = {{m}} + 1; ", "else {{r}} = {{m}} - 1;"]
        },
        {
          id: "bs-insert-pos",
          subtopicId: "bs-classic",
          tier: 2,
          bundlePool: "BS_BUNDLES",
          givenTpl: "int {{l}}",
          promptTpl: "After a missed closed-interval [{{l}}, {{r}}] search loop ends, return the sorted insertion index.",
          chunkTpls: ["return ", "{{l}};"]
        },
        {
          id: "bs-body-step",
          subtopicId: "bs-classic",
          tier: 3,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{l}}, int {{r}}, int {{t}}",
          promptTpl: "Compute int {{m}} = {{l}} + ({{r}} - {{l}}) / 2, return {{m}} if {{a}}[{{m}}] == {{t}}, else narrow {{l}} or {{r}}.",
          chunkTpls: [
            "int {{m}} = {{l}} + ({{r}} - {{l}}) / 2; ",
            "if ({{a}}[{{m}}] == {{t}}) return {{m}}; ",
            "if ({{a}}[{{m}}] < {{t}}) {{l}} = {{m}} + 1; else {{r}} = {{m}} - 1;"
          ]
        },
        {
          id: "bs-half-open-hdr",
          subtopicId: "bs-classic",
          tier: 3,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}",
          promptTpl: "Initialize half-open bounds int {{l}} = 0, {{r}} = (int){{a}}.size(); and write while ({{l}} < {{r}}) (one line).",
          chunkTpls: ["int {{l}} = 0, {{r}} = (int){{a}}.size(); ", "while ({{l}} < {{r}})"]
        },
        {
          id: "bs-half-open-step",
          subtopicId: "bs-classic",
          tier: 3,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{l}}, int {{r}}, int {{m}}, int {{t}}",
          promptTpl: "In half-open [{{l}}, {{r}}) lower-bound search, move {{l}} = {{m}} + 1 if {{a}}[{{m}}] < {{t}}, else {{r}} = {{m}}.",
          chunkTpls: ["if ({{a}}[{{m}}] < {{t}}) {{l}} = {{m}} + 1; ", "else {{r}} = {{m}};"]
        }
      ]
    },
    {
      id: "bs-first-last",
      topicId: "08_binary_search",
      title: "First & Last Occurrence",
      flashcards: [
        {
          title: "Sentinel Init",
          blueprintIds: ["bsfl-init-ans"],
          rows: [{ code: "int ans = -1;", note: "not-found flag" }],
          gotchas: ["Stays -1 if no matching element exists"]
        },
        {
          title: "Save & Push Left/Right",
          blueprintIds: ["bsfl-save-left", "bsfl-save-right"],
          rows: [
            { code: "ans = m; r = m - 1;", note: "first match" },
            { code: "ans = m; l = m + 1;", note: "last match" }
          ],
          gotchas: ["Save ans before narrowing to keep searching"]
        },
        {
          title: "First / Last Branch",
          blueprintIds: ["bsfl-first-branch", "bsfl-last-branch", "bsfl-first-eq", "bsfl-last-eq"],
          rows: [{ code: "if (a[m] >= t) { ans = m; r = m - 1; } else l = m + 1;", note: "flip for last" }],
          gotchas: ["Use <= and l = m + 1 for LAST index"]
        },
        {
          title: "Verify Exact Match",
          blueprintIds: ["bsfl-verify-exact"],
          rows: [{ code: "return (ans != -1 && a[ans] == t) ? ans : -1;", note: "guard miss" }],
          gotchas: ["Check ans != -1 before indexing a[ans]"]
        },
        {
          title: "Duplicate Count",
          blueprintIds: ["bsfl-count-from-pair"],
          rows: [{ code: "int cnt = (first == -1) ? 0 : last - first + 1;", note: "O(log n)" }],
          gotchas: ["Return 0 if first == -1"]
        }
      ],
      blueprints: [
        {
          id: "bsfl-init-ans",
          subtopicId: "bs-first-last",
          tier: 1,
          bundlePool: "BS_BUNDLES",
          givenTpl: "",
          promptTpl: "Declare int {{ans}} initialized to -1 (not found sentinel).",
          chunkTpls: ["int {{ans}} = ", "-1;"]
        },
        {
          id: "bsfl-save-left",
          subtopicId: "bs-first-last",
          tier: 1,
          bundlePool: "BS_BUNDLES",
          givenTpl: "int {{ans}}, int {{m}}, int {{r}}",
          promptTpl: "Record candidate {{ans}} = {{m}} and keep searching left via {{r}} = {{m}} - 1 (one line).",
          chunkTpls: ["{{ans}} = {{m}}; ", "{{r}} = {{m}} - 1;"]
        },
        {
          id: "bsfl-save-right",
          subtopicId: "bs-first-last",
          tier: 1,
          bundlePool: "BS_BUNDLES",
          givenTpl: "int {{ans}}, int {{m}}, int {{l}}",
          promptTpl: "Record candidate {{ans}} = {{m}} and keep searching right via {{l}} = {{m}} + 1 (one line).",
          chunkTpls: ["{{ans}} = {{m}}; ", "{{l}} = {{m}} + 1;"]
        },
        {
          id: "bsfl-first-branch",
          subtopicId: "bs-first-last",
          tier: 2,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{l}}, int {{r}}, int {{m}}, int {{ans}}, int {{t}}",
          promptTpl: "For first occurrence of {{t}}, if {{a}}[{{m}}] >= {{t}} set {{ans}} = {{m}} and {{r}} = {{m}} - 1; else {{l}} = {{m}} + 1.",
          chunkTpls: ["if ({{a}}[{{m}}] >= {{t}}) { {{ans}} = {{m}}; {{r}} = {{m}} - 1; } ", "else {{l}} = {{m}} + 1;"]
        },
        {
          id: "bsfl-last-branch",
          subtopicId: "bs-first-last",
          tier: 2,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{l}}, int {{r}}, int {{m}}, int {{ans}}, int {{t}}",
          promptTpl: "For last occurrence of {{t}}, if {{a}}[{{m}}] <= {{t}} set {{ans}} = {{m}} and {{l}} = {{m}} + 1; else {{r}} = {{m}} - 1.",
          chunkTpls: ["if ({{a}}[{{m}}] <= {{t}}) { {{ans}} = {{m}}; {{l}} = {{m}} + 1; } ", "else {{r}} = {{m}} - 1;"]
        },
        {
          id: "bsfl-verify-exact",
          subtopicId: "bs-first-last",
          tier: 2,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{ans}}, int {{t}}",
          promptTpl: "Verify {{ans}} holds exact {{t}}: return {{ans}} if {{ans}} != -1 && {{a}}[{{ans}}] == {{t}}, else -1 (use ternary).",
          chunkTpls: ["return ({{ans}} != -1 && {{a}}[{{ans}}] == {{t}}) ", "? {{ans}} : -1;"]
        },
        {
          id: "bsfl-first-eq",
          subtopicId: "bs-first-last",
          tier: 3,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{l}}, int {{r}}, int {{m}}, int {{ans}}, int {{t}}",
          promptTpl: "Write 3-way branch for FIRST occurrence: record {{ans}} and go left on ==, go right on <, else go left (one line).",
          chunkTpls: [
            "if ({{a}}[{{m}}] == {{t}}) { {{ans}} = {{m}}; {{r}} = {{m}} - 1; } ",
            "else if ({{a}}[{{m}}] < {{t}}) {{l}} = {{m}} + 1; ",
            "else {{r}} = {{m}} - 1;"
          ]
        },
        {
          id: "bsfl-last-eq",
          subtopicId: "bs-first-last",
          tier: 3,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{l}}, int {{r}}, int {{m}}, int {{ans}}, int {{t}}",
          promptTpl: "Write 3-way branch for LAST occurrence: record {{ans}} and go right on ==, go right on <, else go left (one line).",
          chunkTpls: [
            "if ({{a}}[{{m}}] == {{t}}) { {{ans}} = {{m}}; {{l}} = {{m}} + 1; } ",
            "else if ({{a}}[{{m}}] < {{t}}) {{l}} = {{m}} + 1; ",
            "else {{r}} = {{m}} - 1;"
          ]
        },
        {
          id: "bsfl-count-from-pair",
          subtopicId: "bs-first-last",
          tier: 3,
          pool: { first: ["first", "lo"], last: ["last", "hi"], cnt: ["cnt", "freq"] },
          givenTpl: "int {{first}}, int {{last}}",
          promptTpl: "Declare int {{cnt}} equal to 0 if {{first}} == -1, else {{last}} - {{first}} + 1 (use ternary).",
          chunkTpls: ["int {{cnt}} = ({{first}} == -1) ? 0 : ", "{{last}} - {{first}} + 1;"]
        }
      ]
    },
    {
      id: "bs-stl-bounds",
      topicId: "08_binary_search",
      title: "STL lower_bound & upper_bound",
      flashcards: [
        {
          title: "STL Binary Search",
          blueprintIds: ["bsstl-bsearch"],
          rows: [{ code: "bool found = binary_search(a.begin(), a.end(), t);", note: "bool · O(log n)" }],
          gotchas: ["Returns true/false only — not the index"]
        },
        {
          title: "lower_bound / upper_bound",
          blueprintIds: ["bsstl-it-decl", "bsstl-it-to-idx", "bsstl-idx-oneline"],
          rows: [
            { code: "lower_bound(a.begin(), a.end(), x) - a.begin()", note: "first >= x" },
            { code: "upper_bound(a.begin(), a.end(), x) - a.begin()", note: "first > x" }
          ],
          gotchas: ["Subtract a.begin() to get the integer index"]
        },
        {
          title: "Verify Iterator Hit",
          blueprintIds: ["bsstl-not-found"],
          rows: [{ code: "if (it == a.end() || *it != t) return -1;", note: "check end() first" }],
          gotchas: ["Never dereference *it when it == a.end()"]
        },
        {
          title: "Frequency & Last <=",
          blueprintIds: ["bsstl-freq-count", "bsstl-last-le"],
          rows: [
            { code: "upper_bound(...) - lower_bound(...)", note: "count of t" },
            { code: "upper_bound(...) - a.begin() - 1", note: "last <= t" }
          ],
          gotchas: ["Returns -1 if every element is > t"]
        },
        {
          title: "LIS Patience Step",
          blueprintIds: ["bsstl-lis-step"],
          rows: [{ code: "auto it = lower_bound(tails.begin(), tails.end(), x);", note: "replace or push" }],
          gotchas: ["If it == tails.end() push x, else *it = x"]
        },
        {
          title: "equal_range Pair",
          blueprintIds: ["bsstl-pair-range"],
          rows: [{ code: "auto [loIt, hiIt] = equal_range(a.begin(), a.end(), t);", note: "both bounds" }],
          gotchas: ["Gives [lower_bound, upper_bound) in one call"]
        }
      ],
      blueprints: [
        {
          id: "bsstl-it-decl",
          subtopicId: "bs-stl-bounds",
          tier: 1,
          bundlePool: "BS_BUNDLES",
          flipPool: "BOUND_FLIPS",
          givenTpl: "vector<int> {{a}} (sorted), int {{t}}",
          promptTpl: "Declare auto it pointing to the {{cmpWord}}{{t}} in {{a}} (use {{fn}}).",
          chunkTpls: ["auto it = ", "{{fn}}({{a}}.begin(), ", "{{a}}.end(), {{t}});"]
        },
        {
          id: "bsstl-bsearch",
          subtopicId: "bs-stl-bounds",
          tier: 1,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}} (sorted), int {{t}}",
          promptTpl: "Declare bool found checking if {{t}} exists in sorted {{a}} (use binary_search).",
          chunkTpls: ["bool found = ", "binary_search({{a}}.begin(), ", "{{a}}.end(), {{t}});"]
        },
        {
          id: "bsstl-it-to-idx",
          subtopicId: "bs-stl-bounds",
          tier: 1,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, vector<int>::iterator it",
          promptTpl: "Declare int {{ans}} converting iterator it to a 0-based index in {{a}} (subtract {{a}}.begin()).",
          chunkTpls: ["int {{ans}} = ", "it - {{a}}.begin();"]
        },
        {
          id: "bsstl-idx-oneline",
          subtopicId: "bs-stl-bounds",
          tier: 2,
          bundlePool: "BS_BUNDLES",
          flipPool: "BOUND_FLIPS",
          givenTpl: "vector<int> {{a}} (sorted), int {{t}}",
          promptTpl: "Declare int {{ans}} as the 0-based index of the {{cmpWord}}{{t}} in {{a}} (use {{fn}} - {{a}}.begin()).",
          chunkTpls: ["int {{ans}} = {{fn}}({{a}}.begin(), ", "{{a}}.end(), {{t}}) ", "- {{a}}.begin();"]
        },
        {
          id: "bsstl-not-found",
          subtopicId: "bs-stl-bounds",
          tier: 2,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}} (sorted), int {{t}}",
          promptTpl: "Declare auto it = lower_bound({{a}}.begin(), {{a}}.end(), {{t}}); then return -1 if it == {{a}}.end() || *it != {{t}}.",
          chunkTpls: ["auto it = lower_bound({{a}}.begin(), {{a}}.end(), {{t}}); ", "if (it == {{a}}.end() || *it != {{t}}) ", "return -1;"]
        },
        {
          id: "bsstl-freq-count",
          subtopicId: "bs-stl-bounds",
          tier: 2,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}} (sorted), int {{t}}",
          promptTpl: "Declare int cnt as how many times {{t}} appears in sorted {{a}} (use upper_bound - lower_bound).",
          chunkTpls: [
            "int cnt = upper_bound({{a}}.begin(), {{a}}.end(), {{t}}) ",
            "- lower_bound({{a}}.begin(), {{a}}.end(), {{t}});"
          ]
        },
        {
          id: "bsstl-lis-step",
          subtopicId: "bs-stl-bounds",
          tier: 3,
          pool: { tails: ["tails", "dp"], x: ["x", "num"] },
          givenTpl: "vector<int> {{tails}}, int {{x}}",
          promptTpl: "LIS patience step: find auto it = lower_bound({{tails}}.begin(), {{tails}}.end(), {{x}}); push {{x}} if end, else assign *it = {{x}}.",
          chunkTpls: [
            "auto it = lower_bound({{tails}}.begin(), {{tails}}.end(), {{x}}); ",
            "if (it == {{tails}}.end()) {{tails}}.push_back({{x}}); ",
            "else *it = {{x}};"
          ]
        },
        {
          id: "bsstl-last-le",
          subtopicId: "bs-stl-bounds",
          tier: 3,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}} (sorted), int {{t}}",
          promptTpl: "Declare int {{ans}} as the last index with value <= {{t}} (or -1 if none) using upper_bound(...) - {{a}}.begin() - 1.",
          chunkTpls: ["int {{ans}} = upper_bound({{a}}.begin(), ", "{{a}}.end(), {{t}}) ", "- {{a}}.begin() - 1;"]
        },
        {
          id: "bsstl-pair-range",
          subtopicId: "bs-stl-bounds",
          tier: 3,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}} (sorted), int {{t}}",
          promptTpl: "Declare auto [loIt, hiIt] = equal_range({{a}}.begin(), {{a}}.end(), {{t}}); (use structured binding).",
          chunkTpls: ["auto [loIt, hiIt] = ", "equal_range({{a}}.begin(), ", "{{a}}.end(), {{t}});"]
        }
      ]
    },
    {
      id: "bs-answer-rotated",
      topicId: "08_binary_search",
      title: "BS on Answer & Rotated Arrays",
      flashcards: [
        {
          title: "BS on Answer",
          blueprintIds: ["bsar-min-ans", "bsar-max-ans"],
          rows: [
            { code: "if (ok(m)) { ans = m; r = m - 1; }", note: "minimize" },
            { code: "if (ok(m)) { ans = m; l = m + 1; }", note: "maximize" }
          ],
          gotchas: ["Shrink toward better feasible answers"]
        },
        {
          title: "Rotated Sorted Half",
          blueprintIds: ["bsar-left-sorted", "bsar-in-left-half", "bsar-in-right-half"],
          rows: [{ code: "if (a[l] <= a[m])", note: "left half sorted" }],
          gotchas: ["Find the sorted half first, then check target range"]
        },
        {
          title: "Peak & Rotated Min",
          blueprintIds: ["bsar-peak-step", "bsar-rot-min"],
          rows: [
            { code: "if (a[m] < a[m + 1]) l = m + 1; else r = m;", note: "climb peak" },
            { code: "if (a[m] > a[r]) l = m + 1; else r = m;", note: "rotated min" }
          ],
          gotchas: ["Use while (l < r) when assigning r = m"]
        },
        {
          title: "Overflow-Safe Sqrt",
          blueprintIds: ["bsar-sqrt-cmp"],
          rows: [{ code: "if (m <= x / m)", note: "avoids m * m" }],
          gotchas: ["Requires m > 0 to avoid division by zero"]
        },
        {
          title: "Integer Ceiling Div",
          blueprintIds: ["bsar-ceil-div"],
          rows: [{ code: "hrs += (pile + k - 1) / k;", note: "ceil(pile / k)" }],
          gotchas: ["Avoids floating-point ceil() rounding bugs"]
        }
      ],
      blueprints: [
        {
          id: "bsar-min-ans",
          subtopicId: "bs-answer-rotated",
          tier: 1,
          bundlePool: "BS_BUNDLES",
          givenTpl: "int {{l}}, int {{r}}, int {{m}}, int {{ans}}",
          promptTpl: "When predicate ok({{m}}) holds in a minimize-answer search, save {{ans}} = {{m}} and shrink {{r}} = {{m}} - 1; else {{l}} = {{m}} + 1.",
          chunkTpls: ["if (ok({{m}})) { {{ans}} = {{m}}; {{r}} = {{m}} - 1; } ", "else {{l}} = {{m}} + 1;"]
        },
        {
          id: "bsar-max-ans",
          subtopicId: "bs-answer-rotated",
          tier: 1,
          bundlePool: "BS_BUNDLES",
          givenTpl: "int {{l}}, int {{r}}, int {{m}}, int {{ans}}",
          promptTpl: "When predicate ok({{m}}) holds in a maximize-answer search, save {{ans}} = {{m}} and grow {{l}} = {{m}} + 1; else {{r}} = {{m}} - 1.",
          chunkTpls: ["if (ok({{m}})) { {{ans}} = {{m}}; {{l}} = {{m}} + 1; } ", "else {{r}} = {{m}} - 1;"]
        },
        {
          id: "bsar-left-sorted",
          subtopicId: "bs-answer-rotated",
          tier: 1,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{l}}, int {{m}}",
          promptTpl: "Write the if header checking whether the left half [{{l}}, {{m}}] of rotated array {{a}} is sorted (use <=).",
          chunkTpls: ["if ({{a}}[{{l}}] <= ", "{{a}}[{{m}}])"]
        },
        {
          id: "bsar-peak-step",
          subtopicId: "bs-answer-rotated",
          tier: 2,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{l}}, int {{r}}, int {{m}}",
          promptTpl: "In Find Peak Element, move {{l}} = {{m}} + 1 if {{a}}[{{m}}] < {{a}}[{{m}} + 1], else {{r}} = {{m}}.",
          chunkTpls: ["if ({{a}}[{{m}}] < {{a}}[{{m}} + 1]) {{l}} = {{m}} + 1; ", "else {{r}} = {{m}};"]
        },
        {
          id: "bsar-rot-min",
          subtopicId: "bs-answer-rotated",
          tier: 2,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}} (rotated sorted, distinct), int {{l}}, int {{r}}, int {{m}}",
          promptTpl: "In Find Minimum in Rotated Sorted Array, move {{l}} = {{m}} + 1 if {{a}}[{{m}}] > {{a}}[{{r}}], else {{r}} = {{m}}.",
          chunkTpls: ["if ({{a}}[{{m}}] > {{a}}[{{r}}]) {{l}} = {{m}} + 1; ", "else {{r}} = {{m}};"]
        },
        {
          id: "bsar-sqrt-cmp",
          subtopicId: "bs-answer-rotated",
          tier: 2,
          bundlePool: "BS_BUNDLES",
          givenTpl: "int {{m}}, int x",
          promptTpl: "Write the overflow-safe if header checking whether {{m}} squared is <= x (use {{m}} <= x / {{m}}, assuming {{m}} > 0).",
          chunkTpls: ["if ({{m}} <= ", "x / {{m}})"]
        },
        {
          id: "bsar-in-left-half",
          subtopicId: "bs-answer-rotated",
          tier: 3,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{l}}, int {{r}}, int {{m}}, int {{t}}",
          promptTpl: "Inside the sorted left half of rotated {{a}}: if {{a}}[{{l}}] <= {{t}} && {{t}} < {{a}}[{{m}}] set {{r}} = {{m}} - 1, else {{l}} = {{m}} + 1.",
          chunkTpls: ["if ({{a}}[{{l}}] <= {{t}} && {{t}} < {{a}}[{{m}}]) ", "{{r}} = {{m}} - 1; ", "else {{l}} = {{m}} + 1;"]
        },
        {
          id: "bsar-in-right-half",
          subtopicId: "bs-answer-rotated",
          tier: 3,
          bundlePool: "BS_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{l}}, int {{r}}, int {{m}}, int {{t}}",
          promptTpl: "Inside the sorted right half of rotated {{a}}: if {{a}}[{{m}}] < {{t}} && {{t}} <= {{a}}[{{r}}] set {{l}} = {{m}} + 1, else {{r}} = {{m}} - 1.",
          chunkTpls: ["if ({{a}}[{{m}}] < {{t}} && {{t}} <= {{a}}[{{r}}]) ", "{{l}} = {{m}} + 1; ", "else {{r}} = {{m}} - 1;"]
        },
        {
          id: "bsar-ceil-div",
          subtopicId: "bs-answer-rotated",
          tier: 3,
          pool: { hrs: ["hours", "cnt"], pile: ["p", "x"], k: ["mid", "k"] },
          givenTpl: "int {{hrs}}, int {{pile}}, int {{k}}",
          promptTpl: "Add ceiling({{pile}} / {{k}}) to {{hrs}} using integer arithmetic (use ({{pile}} + {{k}} - 1) / {{k}}).",
          chunkTpls: ["{{hrs}} += ", "({{pile}} + {{k}} - 1) ", "/ {{k}};"]
        }
      ]
    }
  ],
  bossTasks: {
    light: [
      {
        id: "boss-bs-light-1",
        topicId: "08_binary_search",
        subtopicId: "bs-stl-bounds",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> nums (sorted), int target",
        promptTpl: "Declare int first using lower_bound and int last using upper_bound minus nums.begin(), then return last - first.",
        chunkTpls: [
          "int first = lower_bound(nums.begin(), nums.end(), target) - nums.begin();\n",
          "int last = upper_bound(nums.begin(), nums.end(), target) - nums.begin();\n",
          "return last - first;"
        ]
      },
      {
        id: "boss-bs-light-2",
        topicId: "08_binary_search",
        subtopicId: "bs-answer-rotated",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> nums (rotated sorted, no dups), int n",
        promptTpl: "Find min in rotated sorted array: init l = 0, r = n - 1; while l < r compute mid and narrow via nums[mid] > nums[r]; return nums[l].",
        chunkTpls: [
          "int l = 0, r = n - 1;\n",
          "while (l < r) { int mid = l + (r - l) / 2; if (nums[mid] > nums[r]) l = mid + 1; else r = mid; }\n",
          "return nums[l];"
        ]
      },
      {
        id: "boss-bs-light-3",
        topicId: "08_binary_search",
        subtopicId: "bs-first-last",
        isBoss: true,
        tier: 2,
        givenTpl: "int lo (= 0), int hi (= n - 1), int ans (= -1), int target, vector<int> nums",
        promptTpl: "Run one first-occurrence check: compute mid = lo + (hi - lo) / 2; if nums[mid] >= target save ans = mid and hi = mid - 1, else lo = mid + 1.",
        chunkTpls: [
          "int mid = lo + (hi - lo) / 2;\n",
          "if (nums[mid] >= target) { ans = mid; hi = mid - 1; }\n",
          "else lo = mid + 1;"
        ]
      },
      {
        id: "boss-bs-light-4",
        topicId: "08_binary_search",
        subtopicId: "bs-stl-bounds",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> tails, int x",
        promptTpl: "Write one LIS patience step: auto it = lower_bound(tails.begin(), tails.end(), x); push x if end, else *it = x.",
        chunkTpls: [
          "auto it = lower_bound(tails.begin(), tails.end(), x);\n",
          "if (it == tails.end()) tails.push_back(x); else *it = x;"
        ]
      }
    ],
    hard: [
      {
        id: "boss-bs-hard-1",
        topicId: "08_binary_search",
        subtopicId: "bs-classic",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums (sorted), int target, int n",
        promptTpl: "Write classic binary search: init l = 0, r = n - 1; while l <= r compute mid = l + (r - l) / 2, return mid if equal, else narrow l or r; return -1.",
        chunkTpls: [
          "int l = 0, r = n - 1;\n",
          "while (l <= r) {\n",
          "  int mid = l + (r - l) / 2;\n",
          "  if (nums[mid] == target) return mid;\n",
          "  if (nums[mid] < target) l = mid + 1; else r = mid - 1;\n",
          "}\n",
          "return -1;"
        ]
      },
      {
        id: "boss-bs-hard-2",
        topicId: "08_binary_search",
        subtopicId: "bs-first-last",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums (sorted), int target, int n",
        promptTpl: "Find FIRST occurrence index: init l = 0, r = n - 1, ans = -1; while l <= r record ans = mid and go left when nums[mid] >= target, else go right; return ans if exact match else -1.",
        chunkTpls: [
          "int l = 0, r = n - 1, ans = -1;\n",
          "while (l <= r) {\n",
          "  int mid = l + (r - l) / 2;\n",
          "  if (nums[mid] >= target) { ans = mid; r = mid - 1; }\n",
          "  else l = mid + 1;\n",
          "}\n",
          "return (ans != -1 && nums[ans] == target) ? ans : -1;"
        ]
      },
      {
        id: "boss-bs-hard-3",
        topicId: "08_binary_search",
        subtopicId: "bs-answer-rotated",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums (rotated sorted), int target, int n",
        promptTpl: "Search in rotated sorted array: init l = 0, r = n - 1; loop while l <= r checking mid, then sorted left half nums[l] <= nums[mid] vs right half; return -1.",
        chunkTpls: [
          "int l = 0, r = n - 1;\n",
          "while (l <= r) {\n",
          "  int mid = l + (r - l) / 2;\n",
          "  if (nums[mid] == target) return mid;\n",
          "  if (nums[l] <= nums[mid]) { if (nums[l] <= target && target < nums[mid]) r = mid - 1; else l = mid + 1; }\n",
          "  else { if (nums[mid] < target && target <= nums[r]) l = mid + 1; else r = mid - 1; }\n",
          "} return -1;"
        ]
      },
      {
        id: "boss-bs-hard-4",
        topicId: "08_binary_search",
        subtopicId: "bs-answer-rotated",
        isBoss: true,
        tier: 3,
        givenTpl: "int lo (= 1), int hi (= maxPile)",
        promptTpl: "Binary search minimum feasible answer using helper ok(mid): init ans = hi; while lo <= hi compute mid, if ok(mid) save ans = mid and hi = mid - 1 else lo = mid + 1; return ans.",
        chunkTpls: [
          "int ans = hi;\n",
          "while (lo <= hi) {\n",
          "  int mid = lo + (hi - lo) / 2;\n",
          "  if (ok(mid)) { ans = mid; hi = mid - 1; }\n",
          "  else lo = mid + 1;\n",
          "}\n",
          "return ans;"
        ]
      }
    ]
  }
};
