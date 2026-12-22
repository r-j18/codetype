// Topic 4: Two Pointers (Band 2 — Patterns & Strings)
// 4 subtopics: Read/Write, Opposite-Ends, Two-Array Merge, Partition Pointers

export const TOPIC_04_TWO_POINTERS = {
  id: "04_two_pointers",
  codeId: "cpp-two-pointers",
  title: "Two Pointers",
  shortTitle: "Two Pointers",
  band: 2,
  order: 4,
  subtopics: [
    {
      id: "tp-read-write",
      topicId: "04_two_pointers",
      title: "Read / Write Pointers",
      flashcard: {
        syntax: "if (a[i] != a[k - 1]) a[k++] = a[i]; | if (a[i] != 0) swap(a[j++], a[i]);",
        gotcha: "Write pointer k only advances when a valid element is kept; return k as the new length.",
        useCase: "Remove duplicates from sorted array, remove element, move zeroes."
      },
      blueprints: [
        {
          id: "rw-init",
          subtopicId: "tp-read-write",
          tier: 1,
          pool: { w: ["k", "w", "j"], init: ["0", "1"] },
          promptTpl: "Declare int write pointer {{w}} initialized to {{init}}.",
          chunkTpls: ["int {{w}} = ", "{{init}};"]
        },
        {
          id: "rw-keep-val",
          subtopicId: "tp-read-write",
          tier: 1,
          pool: { a: ["a", "nums"], w: ["k", "w"], val: ["val", "target"] },
          promptTpl: "If {{a}}[i] != {{val}}, write {{a}}[i] to {{a}}[{{w}}++] in-place.",
          chunkTpls: ["if ({{a}}[i] != {{val}}) ", "{{a}}[{{w}}++] = {{a}}[i];"]
        },
        {
          id: "rw-dedup-sorted",
          subtopicId: "tp-read-write",
          tier: 2,
          pool: { a: ["a", "nums"], w: ["k", "w"] },
          promptTpl: "In sorted {{a}}, copy {{a}}[i] to {{a}}[{{w}}++] only if it differs from {{a}}[{{w}} - 1].",
          chunkTpls: ["if ({{a}}[i] != {{a}}[{{w}} - 1]) ", "{{a}}[{{w}}++] = {{a}}[i];"]
        },
        {
          id: "rw-dedup-2",
          subtopicId: "tp-read-write",
          tier: 3,
          pool: { a: ["a", "nums"], w: ["k", "w"] },
          promptTpl: "Allow at most 2 duplicates in sorted {{a}}: keep {{a}}[i] if {{w}} < 2 or {{a}}[i] != {{a}}[{{w}} - 2].",
          chunkTpls: ["if ({{w}} < 2 || {{a}}[i] != {{a}}[{{w}} - 2]) ", "{{a}}[{{w}}++] = {{a}}[i];"]
        }
      ]
    },
    {
      id: "tp-opposite-ends",
      topicId: "04_two_pointers",
      title: "Opposite-Ends Pointers",
      flashcard: {
        syntax: "while (l < r) { int s = a[l] + a[r]; if (s == t) return {l, r}; if (s < t) l++; else r--; }",
        gotcha: "Requires sorted array for 2-Sum/3-Sum; move the pointer that improves the sum.",
        useCase: "Two Sum II (sorted), Container With Most Water, 3Sum."
      },
      blueprints: [
        {
          id: "oe-while",
          subtopicId: "tp-opposite-ends",
          tier: 1,
          pool: [
            { key: "lr", l: "l",    r: "r" },
            { key: "LR", l: "left", r: "right" }
          ],
          promptTpl: "Write the opposite-ends while-header for pointers {{l}} and {{r}}.",
          chunkTpls: ["while ({{l}} < {{r}})"]
        },
        {
          id: "oe-sum-step",
          subtopicId: "tp-opposite-ends",
          tier: 2,
          pool: { a: ["a", "nums"], t: ["target", "k"] },
          promptTpl: "Compare {{a}}[l] + {{a}}[r] against {{t}}: increment l if smaller, else decrement r.",
          chunkTpls: ["if ({{a}}[l] + {{a}}[r] < {{t}}) l++; ", "else r--;"]
        },
        {
          id: "oe-water-area",
          subtopicId: "tp-opposite-ends",
          tier: 2,
          pool: { h: ["h", "height"], ans: ["ans", "best"] },
          promptTpl: "Update max container area {{ans}} using min({{h}}[l], {{h}}[r]) * (r - l).",
          chunkTpls: ["{{ans}} = max({{ans}}, ", "min({{h}}[l], {{h}}[r]) * (r - l));"]
        },
        {
          id: "oe-skip-dup",
          subtopicId: "tp-opposite-ends",
          tier: 3,
          pool: [
            { key: "a_lr",    a: "a",    l: "l",    r: "r" },
            { key: "nums_lr", a: "nums", l: "l",    r: "r" },
            { key: "a_LR",    a: "a",    l: "left", r: "right" }
          ],
          promptTpl: "Skip duplicate values at pointer {{l}} while {{l}} < {{r}} in sorted {{a}}.",
          chunkTpls: ["while ({{l}} < {{r}} && ", "{{a}}[{{l}}] == {{a}}[{{l}} + 1]) ", "{{l}}++;"]
        }
      ]
    },
    {
      id: "tp-two-array-merge",
      topicId: "04_two_pointers",
      title: "Two-Array Merge",
      flashcard: {
        syntax: "while (i < n && j < m) { if (a[i] <= b[j]) res.push_back(a[i++]); else res.push_back(b[j++]); }",
        gotcha: "Always drain the remaining elements of both arrays after the main while loop ends!",
        useCase: "Merge two sorted arrays, union/intersection of sorted arrays."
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
          promptTpl: "Write the main merge while-header for pointers {{i}} < {{n}} and {{j}} < {{m}}.",
          chunkTpls: ["while ({{i}} < {{n}} && ", "{{j}} < {{m}})"]
        },
        {
          id: "tam-push-min",
          subtopicId: "tp-two-array-merge",
          tier: 2,
          pool: { a: ["a", "nums1"], b: ["b", "nums2"], res: ["res", "ans"] },
          promptTpl: "Push the smaller of {{a}}[i] or {{b}}[j] into {{res}} and advance its pointer.",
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
          promptTpl: "Drain remaining elements of {{a}} (from {{i}} < {{n}}) into {{res}}.",
          chunkTpls: ["while ({{i}} < {{n}}) ", "{{res}}.push_back({{a}}[{{i}}++]);"]
        },
        {
          id: "tam-back-merge",
          subtopicId: "tp-two-array-merge",
          tier: 3,
          pool: [
            { key: "ab", a: "a",     b: "b" },
            { key: "n1", a: "nums1", b: "nums2" }
          ],
          promptTpl: "In-place merge from back: place the larger of {{a}}[i] or {{b}}[j] at {{a}}[k--].",
          chunkTpls: ["{{a}}[k--] = {{a}}[i] > {{b}}[j] ? ", "{{a}}[i--] : ", "{{b}}[j--];"]
        }
      ]
    },
    {
      id: "tp-partition",
      topicId: "04_two_pointers",
      title: "Partition Pointers",
      flashcard: {
        syntax: "if (a[mid] == 0) swap(a[low++], a[mid++]); else if (a[mid] == 1) mid++; else swap(a[mid], a[high--]);",
        gotcha: "On a[mid] == 2, do NOT increment mid because the swapped element from high is unexamined!",
        useCase: "Dutch National Flag (sort 0/1/2), QuickSort Lomuto/Hoare partition."
      },
      blueprints: [
        {
          id: "part-init",
          subtopicId: "tp-partition",
          tier: 1,
          pool: { n: ["n", "(int)a.size()"] },
          promptTpl: "Initialize Dutch National Flag pointers low = 0, mid = 0, high = {{n}} - 1.",
          chunkTpls: ["int low = 0, mid = 0, ", "high = {{n}} - 1;"]
        },
        {
          id: "part-zero",
          subtopicId: "tp-partition",
          tier: 2,
          pool: { a: ["a", "nums"] },
          promptTpl: "Handle {{a}}[mid] == 0 by swapping with low++ and advancing mid++.",
          chunkTpls: ["if ({{a}}[mid] == 0) ", "swap({{a}}[low++], ", "{{a}}[mid++]);"]
        },
        {
          id: "part-two",
          subtopicId: "tp-partition",
          tier: 2,
          pool: { a: ["a", "nums"] },
          promptTpl: "Handle {{a}}[mid] == 2 by swapping with high-- without incrementing mid.",
          chunkTpls: ["else if ({{a}}[mid] == 2) ", "swap({{a}}[mid], ", "{{a}}[high--]);"]
        },
        {
          id: "part-dnf-full",
          subtopicId: "tp-partition",
          tier: 3,
          pool: { a: ["a", "nums"] },
          promptTpl: "Write the 3-way Dutch National Flag branch for {{a}}[mid] (0, 1, or 2).",
          chunkTpls: [
            "if ({{a}}[mid] == 0) swap({{a}}[low++], {{a}}[mid++]); ",
            "else if ({{a}}[mid] == 1) mid++; ",
            "else swap({{a}}[mid], {{a}}[high--]);"
          ]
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
        promptTpl: "Write the Two Sum II loop over sorted vector a using pointers l = 0 and r = n - 1.",
        chunkTpls: [
          "while (l < r) {\n",
          "    int s = a[l] + a[r];\n",
          "    if (s == target) return {l, r};\n",
          "    if (s < target) l++; else r--;\n",
          "}"
        ]
      },
      {
        id: "boss-tp-light-2",
        topicId: "04_two_pointers",
        subtopicId: "tp-read-write",
        isBoss: true,
        tier: 2,
        promptTpl: "Remove duplicates in-place from non-empty sorted vector nums and return the new length k.",
        chunkTpls: [
          "int k = 1;\n",
          "for (int i = 1; i < (int)nums.size(); i++)\n",
          "    if (nums[i] != nums[k - 1]) nums[k++] = nums[i];\n",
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
        promptTpl: "Write the complete Dutch National Flag algorithm sorting 0s, 1s, and 2s in vector nums of size n.",
        chunkTpls: [
          "int low = 0, mid = 0, high = n - 1;\n",
          "while (mid <= high) {\n",
          "    if (nums[mid] == 0) swap(nums[low++], nums[mid++]);\n",
          "    else if (nums[mid] == 1) mid++;\n",
          "    else swap(nums[mid], nums[high--]);\n",
          "}"
        ]
      },
      {
        id: "boss-tp-hard-2",
        topicId: "04_two_pointers",
        subtopicId: "tp-two-array-merge",
        isBoss: true,
        tier: 3,
        promptTpl: "Merge sorted vectors a (size n) and b (size m) into vector res, draining both tails.",
        chunkTpls: [
          "int i = 0, j = 0;\n",
          "while (i < n && j < m) {\n",
          "    if (a[i] <= b[j]) res.push_back(a[i++]);\n",
          "    else res.push_back(b[j++]);\n",
          "}\n",
          "while (i < n) res.push_back(a[i++]);\n",
          "while (j < m) res.push_back(b[j++]);"
        ]
      }
    ]
  }
};
