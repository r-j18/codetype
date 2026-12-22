// Topic 5: Strings (Band 2 — Patterns & Strings)
// 4 subtopics: Core Ops, Chars & Conversions, Two-Pointer Strings, Char Frequency & Words

export const TOPIC_05_STRINGS = {
  id: "05_strings",
  codeId: "cpp-strings",
  title: "Strings",
  shortTitle: "Strings",
  band: 2,
  order: 5,
  subtopics: [
    {
      id: "str-core-ops",
      topicId: "05_strings",
      title: "Core Ops",
      flashcard: {
        syntax: "s.push_back(c); | s.substr(i, len); | if (s.find(t) != string::npos)",
        gotcha: "substr(pos, len) takes LENGTH as its second argument, NOT end index!",
        useCase: "Building strings in O(1) amortized, slicing, substring search."
      },
      blueprints: [
        {
          id: "str-empty",
          subtopicId: "str-core-ops",
          tier: 1,
          pool: { s: ["s", "ans", "res"], ok: ["ok", "empty"] },
          promptTpl: "Check if string {{s}} is empty into bool {{ok}}.",
          chunkTpls: ["bool {{ok}} = ", "{{s}}.empty();"]
        },
        {
          id: "str-push-char",
          subtopicId: "str-core-ops",
          tier: 1,
          pool: { res: ["res", "ans", "cur"], ch: ["c", "s[i]"] },
          promptTpl: "Append character {{ch}} to string {{res}} in-place.",
          chunkTpls: ["{{res}}.push_back(", "{{ch}});"]
        },
        {
          id: "str-substr",
          subtopicId: "str-core-ops",
          tier: 2,
          pool: { s: ["s", "str"], i: ["i", "pos"], len: ["len", "k"], out: ["sub", "res"] },
          promptTpl: "Extract substring of length {{len}} at index {{i}} from {{s}} into string {{out}}.",
          chunkTpls: ["string {{out}} = ", "{{s}}.substr({{i}}, ", "{{len}});"]
        },
        {
          id: "str-find",
          subtopicId: "str-core-ops",
          tier: 3,
          pool: { s: ["s", "text"], t: ["t", "pat"] },
          flipPool: "EXIST_FLIPS",
          promptTpl: "Write an if-header checking if {{t}} {{stateWord}} string {{s}} using find().",
          chunkTpls: ["if ({{s}}.find({{t}}) ", "{{op}} ", "string::npos)"]
        }
      ]
    },
    {
      id: "str-chars-conv",
      topicId: "05_strings",
      title: "Chars & Conversions",
      flashcard: {
        syntax: "int x = stoi(s); | string s = to_string(x); | int d = c - '0';",
        gotcha: "Convert digit char c to int via (c - '0'), never (int)c (which gives ASCII 48+).",
        useCase: "Parsing integers, digit accumulation, alphanumeric checks."
      },
      blueprints: [
        {
          id: "ch-to-digit",
          subtopicId: "str-chars-conv",
          tier: 1,
          pool: { d: ["d", "digit"], c: ["c", "s[i]"] },
          promptTpl: "Convert digit char {{c}} into its integer value 0..9 in int {{d}}.",
          chunkTpls: ["int {{d}} = ", "{{c}} - '0';"]
        },
        {
          id: "ch-alnum",
          subtopicId: "str-chars-conv",
          tier: 1,
          pool: { c: ["c", "s[i]"], ok: ["ok", "isAlnum"] },
          promptTpl: "Store whether char {{c}} is alphanumeric into bool {{ok}}.",
          chunkTpls: ["bool {{ok}} = ", "isalnum({{c}});"]
        },
        {
          id: "str-stoi",
          subtopicId: "str-chars-conv",
          tier: 2,
          pool: { x: ["x", "val", "num"], s: ["s", "tok"] },
          promptTpl: "Parse string {{s}} into int {{x}} using stoi.",
          chunkTpls: ["int {{x}} = ", "stoi({{s}});"]
        },
        {
          id: "str-digit-acc",
          subtopicId: "str-chars-conv",
          tier: 3,
          pool: { ans: ["ans", "num"], c: ["c", "s[i]"] },
          promptTpl: "Shift decimal accumulator {{ans}} left by 1 digit and add char {{c}}.",
          chunkTpls: ["{{ans}} = {{ans}} * 10 ", "+ ({{c}} - '0');"]
        }
      ]
    },
    {
      id: "str-two-ptr",
      topicId: "05_strings",
      title: "Two-Pointer Strings",
      flashcard: {
        syntax: "while (l < r) { if (s[l++] != s[r--]) return false; }",
        gotcha: "For palindromes with non-alphanumeric chars, advance l/r inside while (l < r && !isalnum(...)).",
        useCase: "Reverse string, valid palindrome, vowel reversal."
      },
      blueprints: [
        {
          id: "stp-swap",
          subtopicId: "str-two-ptr",
          tier: 1,
          pool: { s: ["s", "str", "word"] },
          promptTpl: "Swap characters at l and r in string {{s}} and move both pointers inward.",
          chunkTpls: ["swap({{s}}[l++], ", "{{s}}[r--]);"]
        },
        {
          id: "stp-pal-cmp",
          subtopicId: "str-two-ptr",
          tier: 2,
          pool: { s: ["s", "str", "word"] },
          promptTpl: "Compare {{s}}[l++] and {{s}}[r--] and return false if they differ.",
          chunkTpls: ["if ({{s}}[l++] != ", "{{s}}[r--]) ", "return false;"]
        },
        {
          id: "stp-skip-alnum",
          subtopicId: "str-two-ptr",
          tier: 2,
          pool: { s: ["s", "str"] },
          promptTpl: "Advance l while l < r and {{s}}[l] is not alphanumeric.",
          chunkTpls: ["while (l < r && ", "!isalnum({{s}}[l])) ", "l++;"]
        },
        {
          id: "stp-expand-pal",
          subtopicId: "str-two-ptr",
          tier: 3,
          pool: [
            { key: "s_n",   s: "s",   n: "n" },
            { key: "str_n", s: "str", n: "n" },
            { key: "s_sz",  s: "s",   n: "(int)s.size()" }
          ],
          promptTpl: "Expand l left and r right while in bounds [0, {{n}}) and {{s}}[l] == {{s}}[r].",
          chunkTpls: ["while (l >= 0 && r < {{n}} && ", "{{s}}[l] == {{s}}[r]) ", "{ l--; r++; }"]
        }
      ]
    },
    {
      id: "str-freq-words",
      topicId: "05_strings",
      title: "Char Frequency & Words",
      flashcard: {
        syntax: "int cnt[26] = {0}; cnt[c - 'a']++; | stringstream ss(s); while (ss >> word)",
        gotcha: "ss >> word automatically skips extra spaces; int cnt[26] = {0} beats maps for lowercase letters.",
        useCase: "Valid anagram, first unique char, reverse words in a string."
      },
      blueprints: [
        {
          id: "sfw-cnt-decl",
          subtopicId: "str-freq-words",
          tier: 1,
          pool: { cnt: ["cnt", "freq"] },
          promptTpl: "Declare a zero-initialized 26-element int array {{cnt}} for lowercase letters.",
          chunkTpls: ["int {{cnt}}[26] = ", "{0};"]
        },
        {
          id: "sfw-cnt-inc",
          subtopicId: "str-freq-words",
          tier: 1,
          pool: { cnt: ["cnt", "freq"], c: ["c", "s[i]"] },
          promptTpl: "Increment the lowercase letter bucket for {{c}} in {{cnt}}.",
          chunkTpls: ["{{cnt}}[{{c}} - 'a']++;"]
        },
        {
          id: "sfw-anagram-diff",
          subtopicId: "str-freq-words",
          tier: 2,
          pool: [
            { key: "cnt_st",  cnt: "cnt",  s: "s", t: "t" },
            { key: "freq_st", cnt: "freq", s: "s", t: "t" },
            { key: "cnt_ab",  cnt: "cnt",  s: "a", t: "b" }
          ],
          promptTpl: "Increment {{cnt}} for {{s}}[i] and decrement for {{t}}[i] in one line.",
          chunkTpls: ["{{cnt}}[{{s}}[i] - 'a']++; ", "{{cnt}}[{{t}}[i] - 'a']--;"]
        },
        {
          id: "sfw-ss-loop",
          subtopicId: "str-freq-words",
          tier: 3,
          pool: { ss: ["ss", "in"], w: ["word", "w"] },
          promptTpl: "Write a while-header extracting whitespace-separated tokens into {{w}} from stringstream {{ss}}.",
          chunkTpls: ["while ({{ss}} >> ", "{{w}})"]
        }
      ]
    }
  ],
  bossTasks: {
    light: [
      {
        id: "boss-str-light-1",
        topicId: "05_strings",
        subtopicId: "str-two-ptr",
        isBoss: true,
        tier: 2,
        promptTpl: "Check if string s of length n is a palindrome using two pointers l = 0 and r = n - 1.",
        chunkTpls: [
          "int l = 0, r = n - 1;\n",
          "while (l < r) {\n",
          "    if (s[l++] != s[r--]) return false;\n",
          "}\n",
          "return true;"
        ]
      },
      {
        id: "boss-str-light-2",
        topicId: "05_strings",
        subtopicId: "str-freq-words",
        isBoss: true,
        tier: 2,
        promptTpl: "Count lowercase character frequencies of string s into int cnt[26] = {0}.",
        chunkTpls: [
          "int cnt[26] = {0};\n",
          "for (char c : s) cnt[c - 'a']++;"
        ]
      }
    ],
    hard: [
      {
        id: "boss-str-hard-1",
        topicId: "05_strings",
        subtopicId: "str-freq-words",
        isBoss: true,
        tier: 3,
        promptTpl: "Reverse the order of words in string s using stringstream ss, stripping extra spaces, into string ans.",
        chunkTpls: [
          "stringstream ss(s);\n",
          "string word, ans;\n",
          "while (ss >> word) {\n",
          "    ans = ans.empty() ? word : word + \" \" + ans;\n",
          "}\n",
          "return ans;"
        ]
      },
      {
        id: "boss-str-hard-2",
        topicId: "05_strings",
        subtopicId: "str-two-ptr",
        isBoss: true,
        tier: 3,
        promptTpl: "Write expand-around-center for string s of length n, updating bestLen and start when longer.",
        chunkTpls: [
          "while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }\n",
          "if (r - l - 1 > bestLen) {\n",
          "    bestLen = r - l - 1;\n",
          "    start = l + 1;\n",
          "}"
        ]
      }
    ]
  }
};
