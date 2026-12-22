// Topic 4: Two Pointers (Band 2 — Patterns & Structures)
// 4 subtopics x 9 blueprints (3 T1 / 3 T2 / 3 T3), 4 Light Bosses (2-3 lines), 4 Hard Bosses (5-7 lines)

export const TOPIC_04_TWO_POINTERS = {
  id: "04_two_pointers",
  codeId: "cpp-two-pointers",
  title: "Two Pointers",
  shortTitle: "Two Pointers",
  band: 2,
  order: 6,
  subtopics: [
    {
      id: "tp-read-write",
      topicId: "04_two_pointers",
      title: "Read / Write Pointers",
      flashcard: {
        syntax: "if (a[i] != a[k - 1]) a[k++] = a[i]; | if (a[i] != 0) swap(a[j++], a[i]);",
        gotcha: "Write pointer k advances only when keeping an element; return k as the compacted length.",
        useCase: "Remove duplicates from sorted array, remove element, and move zeroes in place."
      },
      blueprints: [
        {
          id: "rw-init",
          subtopicId: "tp-read-write",
          tier: 1,
          pool: { w: ["k", "w", "j"], init: ["0", "1"] },
          givenTpl: "",
          promptTpl: "Declare int write pointer {{w}} initialized to {{init}}.",
          chunkTpls: ["int {{w}} = ", "{{init}};"]
        },
        {
          id: "rw-keep-val",
          subtopicId: "tp-read-write",
          tier: 1,
          pool: { a: ["a", "nums"], w: ["k", "w"], val: ["val", "target"] },
          givenTpl: "vector<int> {{a}}, int i, int {{w}}, int {{val}}",
          promptTpl: "If {{a}}[i] != {{val}}, copy {{a}}[i] into {{a}}[{{w}}++] (single line).",
          chunkTpls: ["if ({{a}}[i] != {{val}}) ", "{{a}}[{{w}}++] = {{a}}[i];"]
        },
        {
          id: "rw-ret-len",
          subtopicId: "tp-read-write",
          tier: 1,
          pool: { w: ["k", "w", "pos"] },
          givenTpl: "int {{w}}",
          promptTpl: "Return the new compacted length stored in {{w}}.",
          chunkTpls: ["return ", "{{w}};"]
        },
        {
          id: "rw-dedup-sorted",
          subtopicId: "tp-read-write",
          tier: 2,
          pool: { a: ["a", "nums"], w: ["k", "w"] },
          givenTpl: "vector<int> {{a}} (sorted), int i, int {{w}} (>= 1)",
          promptTpl: "Copy {{a}}[i] to {{a}}[{{w}}++] only if {{a}}[i] differs from {{a}}[{{w}} - 1] (single line).",
          chunkTpls: ["if ({{a}}[i] != {{a}}[{{w}} - 1]) ", "{{a}}[{{w}}++] = {{a}}[i];"]
        },
        {
          id: "rw-move-nonzero-swap",
          subtopicId: "tp-read-write",
          tier: 2,
          pool: { a: ["a", "nums"], w: ["j", "w"] },
          givenTpl: "vector<int> {{a}}, int i, int {{w}}",
          promptTpl: "If {{a}}[i] != 0, swap {{a}}[{{w}}++] and {{a}}[i] (use swap on one line).",
          chunkTpls: ["if ({{a}}[i] != 0) ", "swap({{a}}[{{w}}++], {{a}}[i]);"]
        },
        {
          id: "rw-fill-tail-zero",
          subtopicId: "tp-read-write",
          tier: 2,
          pool: { a: ["a", "nums"], w: ["j", "k"], n: ["n", "sz"] },
          givenTpl: "vector<int> {{a}}, int {{w}}, int {{n}}",
          promptTpl: "Write the while loop filling remaining indices {{w}} < {{n}} with 0 using {{a}}[{{w}}++] = 0;.",
          chunkTpls: ["while ({{w}} < {{n}}) ", "{{a}}[{{w}}++] = 0;"]
        },
        {
          id: "rw-dedup-2",
          subtopicId: "tp-read-write",
          tier: 3,
          pool: { a: ["a", "nums"], w: ["k", "w"] },
          givenTpl: "vector<int> {{a}} (sorted), int i, int {{w}}",
          promptTpl: "Allow at most 2 duplicates: copy {{a}}[i] to {{a}}[{{w}}++] if {{w}} < 2 or {{a}}[i] != {{a}}[{{w}} - 2].",
          chunkTpls: ["if ({{w}} < 2 || {{a}}[i] != {{a}}[{{w}} - 2]) ", "{{a}}[{{w}}++] = {{a}}[i];"]
        },
        {
          id: "rw-dedup-for",
          subtopicId: "tp-read-write",
          tier: 3,
          pool: { a: ["nums", "a"], w: ["k", "w"] },
          givenTpl: "vector<int> {{a}} (sorted), int n, int {{w}} (= 1)",
          promptTpl: "Loop int i from 1 to n - 1 keeping unique elements via {{a}}[i] != {{a}}[{{w}} - 1] (single line).",
          chunkTpls: ["for (int i = 1; i < n; i++) ", "if ({{a}}[i] != {{a}}[{{w}} - 1]) ", "{{a}}[{{w}}++] = {{a}}[i];"]
        },
        {
          id: "rw-remove-for",
          subtopicId: "tp-read-write",
          tier: 3,
          pool: { a: ["nums", "a"], w: ["k", "w"], val: ["val", "target"] },
          givenTpl: "vector<int> {{a}}, int n, int {{w}} (= 0), int {{val}}",
          promptTpl: "Loop int i from 0 to n - 1 copying every element != {{val}} into {{a}}[{{w}}++] (single line).",
          chunkTpls: ["for (int i = 0; i < n; i++) ", "if ({{a}}[i] != {{val}}) ", "{{a}}[{{w}}++] = {{a}}[i];"]
        }
      ]
    },
    {
      id: "tp-opposite-ends",
      topicId: "04_two_pointers",
      title: "Opposite-Ends Pointers",
      flashcard: {
        syntax: "while (l < r) { int s = a[l] + a[r]; if (s == t) return {l, r}; if (s < t) l++; else r--; }",
        gotcha: "Sorted input is required for 2Sum/3Sum; always move the pointer that improves the current answer.",
        useCase: "Two Sum II (sorted), Container With Most Water, and 3Sum."
      },
      blueprints: [
        {
          id: "oe-while",
          subtopicId: "tp-opposite-ends",
          tier: 1,
          pool: [
            { key: "lr", l: "l",    r: "r" },
            { key: "LR", l: "left", r: "right" },
            { key: "ij", l: "i",    r: "j" }
          ],
          givenTpl: "int {{l}}, int {{r}}",
          promptTpl: "Write the opposite-ends while header checking {{l}} < {{r}}.",
          chunkTpls: ["while ({{l}} < {{r}})"]
        },
        {
          id: "oe-init",
          subtopicId: "tp-opposite-ends",
          tier: 1,
          pool: [
            { key: "lr_n", l: "l",    r: "r",     n: "n" },
            { key: "LR_n", l: "left", r: "right", n: "n" }
          ],
          givenTpl: "int {{n}}",
          promptTpl: "Declare int {{l}} = 0 and {{r}} = {{n}} - 1 on one declaration line.",
          chunkTpls: ["int {{l}} = 0, ", "{{r}} = {{n}} - 1;"]
        },
        {
          id: "oe-move-sum",
          subtopicId: "tp-opposite-ends",
          tier: 1,
          pool: { s: ["sum", "s"], t: ["target", "k"] },
          givenTpl: "int {{s}}, int {{t}}, int l, int r",
          promptTpl: "If {{s}} < {{t}}, increment l; else decrement r (use l++ / r-- on one line).",
          chunkTpls: ["if ({{s}} < {{t}}) l++; ", "else r--;"]
        },
        {
          id: "oe-sum-step",
          subtopicId: "tp-opposite-ends",
          tier: 2,
          pool: { a: ["a", "nums"], t: ["target", "k"] },
          givenTpl: "vector<int> {{a}}, int l, int r, int {{t}}",
          promptTpl: "Compare {{a}}[l] + {{a}}[r] against {{t}}: increment l if smaller, else decrement r (one line).",
          chunkTpls: ["if ({{a}}[l] + {{a}}[r] < {{t}}) l++; ", "else r--;"]
        },
        {
          id: "oe-water-area",
          subtopicId: "tp-opposite-ends",
          tier: 2,
          pool: { h: ["h", "height"], ans: ["ans", "best"] },
          givenTpl: "vector<int> {{h}}, int l, int r, int {{ans}}",
          promptTpl: "Update {{ans}} to the maximum of {{ans}} and min({{h}}[l], {{h}}[r]) * (r - l).",
          chunkTpls: ["{{ans}} = max({{ans}}, ", "min({{h}}[l], {{h}}[r]) * (r - l));"]
        },
        {
          id: "oe-water-step",
          subtopicId: "tp-opposite-ends",
          tier: 2,
          pool: { h: ["h", "height"] },
          givenTpl: "vector<int> {{h}}, int l, int r",
          promptTpl: "Advance the shorter wall: if {{h}}[l] < {{h}}[r], increment l; else decrement r.",
          chunkTpls: ["if ({{h}}[l] < {{h}}[r]) l++; ", "else r--;"]
        },
        {
          id: "oe-skip-dup-left",
          subtopicId: "tp-opposite-ends",
          tier: 3,
          pool: [
            { key: "a_lr",    a: "a",    l: "l",    r: "r" },
            { key: "nums_lr", a: "nums", l: "l",    r: "r" },
            { key: "a_LR",    a: "a",    l: "left", r: "right" }
          ],
          givenTpl: "vector<int> {{a}} (sorted), int {{l}}, int {{r}}",
          promptTpl: "Write the while loop skipping duplicate values on the left while {{l}} < {{r}} and {{a}}[{{l}}] == {{a}}[{{l}} + 1].",
          chunkTpls: ["while ({{l}} < {{r}} && ", "{{a}}[{{l}}] == {{a}}[{{l}} + 1]) ", "{{l}}++;"]
        },
        {
          id: "oe-skip-dup-right",
          subtopicId: "tp-opposite-ends",
          tier: 3,
          pool: [
            { key: "a_lr",    a: "a",    l: "l",    r: "r" },
            { key: "nums_lr", a: "nums", l: "l",    r: "r" }
          ],
          givenTpl: "vector<int> {{a}} (sorted), int {{l}}, int {{r}}",
          promptTpl: "Write the while loop skipping duplicate values on the right while {{l}} < {{r}} and {{a}}[{{r}}] == {{a}}[{{r}} - 1].",
          chunkTpls: ["while ({{l}} < {{r}} && ", "{{a}}[{{r}}] == {{a}}[{{r}} - 1]) ", "{{r}}--;"]
        },
        {
          id: "oe-twosum-hit",
          subtopicId: "tp-opposite-ends",
          tier: 3,
          pool: { a: ["nums", "a"], t: ["target", "k"] },
          givenTpl: "vector<int> {{a}}, int l, int r, int {{t}}",
          promptTpl: "Declare int s = {{a}}[l] + {{a}}[r]; return {l, r} if s == {{t}} (single line).",
          chunkTpls: ["int s = {{a}}[l] + {{a}}[r]; ", "if (s == {{t}}) ", "return {l, r};"]
        }
      ]
    },
    {
      id: "tp-two-array-merge",
      topicId: "04_two_pointers",
      title: "Two-Array Merge",
      flashcard: {
        syntax: "while (i < n && j < m) { if (a[i] <= b[j]) res.push_back(a[i++]); else res.push_back(b[j++]); }",
        gotcha: "Always drain both remaining tails after the main while loop finishes!",
        useCase: "Merge two sorted arrays, sorted intersection/union, and in-place back merge."
      },
      blueprints: [
        {
          id: "tam-while",
          subtopicId: "tp-two-array-merge",
          tier: 1,
          pool: [
            { key: "ij_nm", i: "i", j: "j", n: "n", m: "m" },
            { key: "pq_nm", i: "p", j: "q", n: "n", m: "m" }
          ],
          givenTpl: "int {{i}}, int {{j}}, int {{n}}, int {{m}}",
          promptTpl: "Write the merge while header continuing while {{i}} < {{n}} and {{j}} < {{m}}.",
          chunkTpls: ["while ({{i}} < {{n}} && ", "{{j}} < {{m}})"]
        },
        {
          id: "tam-init",
          subtopicId: "tp-two-array-merge",
          tier: 1,
          pool: [
            { key: "ij", i: "i", j: "j" },
            { key: "pq", i: "p", j: "q" }
          ],
          givenTpl: "",
          promptTpl: "Declare merge indices int {{i}} = 0 and {{j}} = 0 on one declaration line.",
          chunkTpls: ["int {{i}} = 0, ", "{{j}} = 0;"]
        },
        {
          id: "tam-back-init",
          subtopicId: "tp-two-array-merge",
          tier: 1,
          pool: { m: ["m", "len1"], n: ["n", "len2"] },
          givenTpl: "int {{m}}, int {{n}}",
          promptTpl: "Declare backward merge indices int i = {{m}} - 1, j = {{n}} - 1, k = {{m}} + {{n}} - 1.",
          chunkTpls: ["int i = {{m}} - 1, j = {{n}} - 1, ", "k = {{m}} + {{n}} - 1;"]
        },
        {
          id: "tam-push-min",
          subtopicId: "tp-two-array-merge",
          tier: 2,
          pool: { a: ["a", "nums1"], b: ["b", "nums2"], res: ["res", "ans"] },
          givenTpl: "vector<int> {{a}}, vector<int> {{b}}, vector<int> {{res}}, int i, int j",
          promptTpl: "Push {{a}}[i++] if {{a}}[i] <= {{b}}[j], else push {{b}}[j++], into {{res}} (use push_back).",
          chunkTpls: ["if ({{a}}[i] <= {{b}}[j]) {{res}}.push_back({{a}}[i++]); ", "else {{res}}.push_back({{b}}[j++]);"]
        },
        {
          id: "tam-drain",
          subtopicId: "tp-two-array-merge",
          tier: 2,
          pool: [
            { key: "a_i_n", a: "a",     i: "i", n: "n", res: "res" },
            { key: "b_j_m", a: "b",     i: "j", n: "m", res: "res" },
            { key: "n1_i",  a: "nums1", i: "i", n: "n", res: "ans" }
          ],
          givenTpl: "vector<int> {{a}}, vector<int> {{res}}, int {{i}}, int {{n}}",
          promptTpl: "Drain remaining elements of {{a}} while {{i}} < {{n}} into {{res}} (use push_back).",
          chunkTpls: ["while ({{i}} < {{n}}) ", "{{res}}.push_back({{a}}[{{i}}++]);"]
        },
        {
          id: "tam-intersect-adv",
          subtopicId: "tp-two-array-merge",
          tier: 2,
          pool: { a: ["a", "nums1"], b: ["b", "nums2"] },
          givenTpl: "vector<int> {{a}}, vector<int> {{b}}, int i, int j",
          promptTpl: "For sorted intersection mismatch, increment i if {{a}}[i] < {{b}}[j], else increment j.",
          chunkTpls: ["else if ({{a}}[i] < {{b}}[j]) i++; ", "else j++;"]
        },
        {
          id: "tam-back-merge",
          subtopicId: "tp-two-array-merge",
          tier: 3,
          pool: [
            { key: "ab", a: "a",     b: "b" },
            { key: "n1", a: "nums1", b: "nums2" }
          ],
          givenTpl: "vector<int> {{a}}, vector<int> {{b}}, int i, int j, int k",
          promptTpl: "Assign {{a}}[k--] to the larger of {{a}}[i] and {{b}}[j], decrementing the chosen pointer (use ternary).",
          chunkTpls: ["{{a}}[k--] = {{a}}[i] > {{b}}[j] ? ", "{{a}}[i--] : ", "{{b}}[j--];"]
        },
        {
          id: "tam-back-drain",
          subtopicId: "tp-two-array-merge",
          tier: 3,
          pool: [
            { key: "ab", a: "a",     b: "b" },
            { key: "n1", a: "nums1", b: "nums2" }
          ],
          givenTpl: "vector<int> {{a}}, vector<int> {{b}}, int j, int k",
          promptTpl: "Drain remaining elements of {{b}} backwards while j >= 0 into {{a}}[k--] = {{b}}[j--];.",
          chunkTpls: ["while (j >= 0) ", "{{a}}[k--] = {{b}}[j--];"]
        },
        {
          id: "tam-intersect-hit",
          subtopicId: "tp-two-array-merge",
          tier: 3,
          pool: { a: ["a", "nums1"], b: ["b", "nums2"], res: ["res", "ans"] },
          givenTpl: "vector<int> {{a}}, vector<int> {{b}}, vector<int> {{res}}, int i, int j",
          promptTpl: "If {{a}}[i] == {{b}}[j], push {{a}}[i] into {{res}} and increment both i and j inside braces (single line).",
          chunkTpls: ["if ({{a}}[i] == {{b}}[j]) ", "{ {{res}}.push_back({{a}}[i]); ", "i++; j++; }"]
        }
      ]
    },
    {
      id: "tp-partition",
      topicId: "04_two_pointers",
      title: "Partition Pointers",
      flashcard: {
        syntax: "if (a[mid] == 0) swap(a[low++], a[mid++]); else if (a[mid] == 1) mid++; else swap(a[mid], a[high--]);",
        gotcha: "On a[mid] == 2, do NOT increment mid because the element swapped in from high has not been inspected!",
        useCase: "Dutch National Flag (0/1/2 sort), QuickSort Lomuto/Hoare partition, even/odd split."
      },
      blueprints: [
        {
          id: "part-init",
          subtopicId: "tp-partition",
          tier: 1,
          pool: { n: ["n", "sz"] },
          givenTpl: "int {{n}}",
          promptTpl: "Declare Dutch National Flag pointers int low = 0, mid = 0, high = {{n}} - 1.",
          chunkTpls: ["int low = 0, mid = 0, ", "high = {{n}} - 1;"]
        },
        {
          id: "part-while",
          subtopicId: "tp-partition",
          tier: 1,
          pool: [
            { key: "mh", m: "mid", h: "high" },
            { key: "lr", m: "l",   h: "r" }
          ],
          givenTpl: "int {{m}}, int {{h}}",
          promptTpl: "Write the Dutch National Flag while header continuing while {{m}} <= {{h}}.",
          chunkTpls: ["while ({{m}} <= {{h}})"]
        },
        {
          id: "part-mid-one",
          subtopicId: "tp-partition",
          tier: 1,
          pool: { a: ["a", "nums"] },
          givenTpl: "vector<int> {{a}}, int mid",
          promptTpl: "Write the else-if branch incrementing mid when {{a}}[mid] == 1.",
          chunkTpls: ["else if ({{a}}[mid] == 1) ", "mid++;"]
        },
        {
          id: "part-zero",
          subtopicId: "tp-partition",
          tier: 2,
          pool: { a: ["a", "nums"] },
          givenTpl: "vector<int> {{a}}, int low, int mid",
          promptTpl: "If {{a}}[mid] == 0, swap {{a}}[low++] with {{a}}[mid++] (use swap).",
          chunkTpls: ["if ({{a}}[mid] == 0) ", "swap({{a}}[low++], ", "{{a}}[mid++]);"]
        },
        {
          id: "part-two",
          subtopicId: "tp-partition",
          tier: 2,
          pool: { a: ["a", "nums"] },
          givenTpl: "vector<int> {{a}}, int mid, int high",
          promptTpl: "Write the else-if branch for {{a}}[mid] == 2 swapping {{a}}[mid] and {{a}}[high--] (do not increment mid).",
          chunkTpls: ["else if ({{a}}[mid] == 2) ", "swap({{a}}[mid], ", "{{a}}[high--]);"]
        },
        {
          id: "part-even-odd",
          subtopicId: "tp-partition",
          tier: 2,
          pool: { a: ["a", "nums"] },
          givenTpl: "vector<int> {{a}}, int l, int r",
          promptTpl: "If {{a}}[l] is even (% 2 == 0), increment l; else swap {{a}}[l] and {{a}}[r--].",
          chunkTpls: ["if ({{a}}[l] % 2 == 0) l++; ", "else swap({{a}}[l], {{a}}[r--]);"]
        },
        {
          id: "part-dnf-full",
          subtopicId: "tp-partition",
          tier: 3,
          pool: { a: ["a", "nums"] },
          givenTpl: "vector<int> {{a}}, int low, int mid, int high",
          promptTpl: "Write the 3-way Dutch National Flag if / else-if / else handling {{a}}[mid] == 0, == 1, and 2 (single line).",
          chunkTpls: [
            "if ({{a}}[mid] == 0) swap({{a}}[low++], {{a}}[mid++]); ",
            "else if ({{a}}[mid] == 1) mid++; ",
            "else swap({{a}}[mid], {{a}}[high--]);"
          ]
        },
        {
          id: "part-neg-pos",
          subtopicId: "tp-partition",
          tier: 3,
          pool: { a: ["a", "nums"], w: ["j", "p"] },
          givenTpl: "vector<int> {{a}}, int n, int {{w}} (= 0)",
          promptTpl: "Loop int i from 0 to n - 1 and swap {{a}}[{{w}}++] with {{a}}[i] whenever {{a}}[i] < 0 (single line).",
          chunkTpls: ["for (int i = 0; i < n; i++) ", "if ({{a}}[i] < 0) ", "swap({{a}}[{{w}}++], {{a}}[i]);"]
        },
        {
          id: "part-swap-pivot",
          subtopicId: "tp-partition",
          tier: 3,
          pool: { a: ["a", "nums"], p: ["pivot", "p"] },
          givenTpl: "vector<int> {{a}}, int l, int r, int {{p}}",
          promptTpl: "Advance l while {{a}}[l] < {{p}} and decrement r while {{a}}[r] > {{p}} (two while loops on one line).",
          chunkTpls: ["while ({{a}}[l] < {{p}}) l++; ", "while ({{a}}[r] > {{p}}) r--;"]
        }
      ]
    }
  ],
  bossTasks: {
    light: [
      {
        id: "boss-tp-light-1",
        topicId: "04_two_pointers",
        subtopicId: "tp-opposite-ends",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> a (sorted), int l (= 0), int r (= n - 1), int target",
        promptTpl: "Loop while l < r: compute int s = a[l] + a[r], return {l, r} if s == target, else l++ if s < target else r--.",
        chunkTpls: [
          "while (l < r) { int s = a[l] + a[r];\n",
          "  if (s == target) return {l, r};\n",
          "  if (s < target) l++; else r--; }"
        ]
      },
      {
        id: "boss-tp-light-2",
        topicId: "04_two_pointers",
        subtopicId: "tp-read-write",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> nums (non-empty, sorted), int n",
        promptTpl: "Declare int k = 1, loop i from 1 to n - 1 copying nums[i] to nums[k++] if nums[i] != nums[k - 1], and return k.",
        chunkTpls: [
          "int k = 1;\n",
          "for (int i = 1; i < n; i++) if (nums[i] != nums[k - 1]) nums[k++] = nums[i];\n",
          "return k;"
        ]
      },
      {
        id: "boss-tp-light-3",
        topicId: "04_two_pointers",
        subtopicId: "tp-partition",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> nums, int l (= 0), int r (= n - 1)",
        promptTpl: "Partition evens left in place: while l < r, increment l if nums[l] % 2 == 0, else swap nums[l] with nums[r--].",
        chunkTpls: [
          "while (l < r) {\n",
          "  if (nums[l] % 2 == 0) l++; else swap(nums[l], nums[r--]);\n",
          "}"
        ]
      },
      {
        id: "boss-tp-light-4",
        topicId: "04_two_pointers",
        subtopicId: "tp-read-write",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> nums, int n, int val",
        promptTpl: "Remove all occurrences of val in place: declare int k = 0, copy nums[i] != val to nums[k++] for i in [0, n), and return k.",
        chunkTpls: [
          "int k = 0;\n",
          "for (int i = 0; i < n; i++) if (nums[i] != val) nums[k++] = nums[i];\n",
          "return k;"
        ]
      }
    ],
    hard: [
      {
        id: "boss-tp-hard-1",
        topicId: "04_two_pointers",
        subtopicId: "tp-partition",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums (values in {0, 1, 2}), int n",
        promptTpl: "Sort 0/1/2 with Dutch National Flag: init low = 0, mid = 0, high = n - 1, loop while mid <= high handling 0, 1, and 2.",
        chunkTpls: [
          "int low = 0, mid = 0, high = n - 1;\n",
          "while (mid <= high) {\n",
          "  if (nums[mid] == 0) swap(nums[low++], nums[mid++]);\n",
          "  else if (nums[mid] == 1) mid++;\n",
          "  else swap(nums[mid], nums[high--]);\n",
          "}"
        ]
      },
      {
        id: "boss-tp-hard-2",
        topicId: "04_two_pointers",
        subtopicId: "tp-two-array-merge",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> a (size n), vector<int> b (size m), vector<int> res, int n, int m",
        promptTpl: "Merge sorted a and b into res: init i = 0, j = 0, merge while i < n && j < m (use <=), then drain both tails.",
        chunkTpls: [
          "int i = 0, j = 0;\n",
          "while (i < n && j < m) {\n",
          "  if (a[i] <= b[j]) res.push_back(a[i++]);\n",
          "  else res.push_back(b[j++]);\n",
          "}\n",
          "while (i < n) res.push_back(a[i++]);\n",
          "while (j < m) res.push_back(b[j++]);"
        ]
      },
      {
        id: "boss-tp-hard-3",
        topicId: "04_two_pointers",
        subtopicId: "tp-opposite-ends",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> height, int n",
        promptTpl: "Container With Most Water: init l = 0, r = n - 1, ans = 0; while l < r update ans with max(ans, min(height[l], height[r]) * (r - l)), advance shorter wall, return ans.",
        chunkTpls: [
          "int l = 0, r = n - 1, ans = 0;\n",
          "while (l < r) {\n",
          "  ans = max(ans, min(height[l], height[r]) * (r - l));\n",
          "  if (height[l] < height[r]) l++; else r--;\n",
          "}\n",
          "return ans;"
        ]
      },
      {
        id: "boss-tp-hard-4",
        topicId: "04_two_pointers",
        subtopicId: "tp-two-array-merge",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums1 (size m + n), vector<int> nums2 (size n), int m, int n",
        promptTpl: "In-place backward merge: init i = m - 1, j = n - 1, k = m + n - 1; while i >= 0 && j >= 0 place larger at nums1[k--] (use ternary), then drain while j >= 0.",
        chunkTpls: [
          "int i = m - 1, j = n - 1, k = m + n - 1;\n",
          "while (i >= 0 && j >= 0)\n",
          "  nums1[k--] = nums1[i] > nums2[j] ? nums1[i--] : nums2[j--];\n",
          "while (j >= 0)\n",
          "  nums1[k--] = nums2[j--];"
        ]
      }
    ]
  }
};
