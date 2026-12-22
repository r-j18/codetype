// Topic 6: Strings (Basic & Medium) (Band 2 — Search & Strings)
// 5 subtopics, 20 blueprints, 4 boss tasks

export const TOPIC_06_STRINGS = {
  id: "06_strings",
  codeId: "cpp-strings",
  title: "Strings (Basic & Medium)",
  shortTitle: "Strings",
  band: 2,
  order: 6,
  subtopics: [
    {
      id: "str-slice-search",
      topicId: "06_strings",
      title: "Slicing, Search & Rotation Checks",
      flashcard: {
        syntax: "s.substr(i, len); | if (s.find(t) != string::npos)",
        gotcha: "Second arg of substr(pos, len) is length, NOT end index! t is a rotation of s iff s.size() == t.size() && (s + s).find(t) != string::npos.",
        useCase: "Substring extraction, string rotation check, longest common prefix, largest odd substring."
      },
      blueprints: [
        {
          id: "str-substr",
          subtopicId: "str-slice-search",
          tier: 1,
          pool: {
            s: ["s", "str", "word"],
            i: ["i", "pos", "l"],
            len: ["len", "k", "r - l + 1"],
            out: ["sub", "res"]
          },
          promptTpl: "Extract a substring of length {{len}} starting at index {{i}} from string {{s}} into string {{out}}.",
          chunkTpls: ["string {{out}} = ", "{{s}}.substr(", "{{i}}, {{len}});"]
        },
        {
          id: "str-find-npos",
          subtopicId: "str-slice-search",
          tier: 1,
          pool: { s: ["s", "text", "haystack"], t: ["t", "pat", "needle"] },
          flipPool: "EXIST_FLIPS",
          promptTpl: "Write an if-header checking if substring {{t}} {{stateWord}} string {{s}} using find().",
          chunkTpls: ["if ({{s}}.find({{t}}) ", "{{op}} ", "string::npos)"]
        },
        {
          id: "str-push-pop",
          subtopicId: "str-slice-search",
          tier: 2,
          pool: { res: ["res", "ans", "cur"], ch: ["c", "s[i]"] },
          promptTpl: "In-place append character {{ch}} to string {{res}} (O(1) amortized, avoiding res = res + c).",
          chunkTpls: ["{{res}}.push_back(", "{{ch}});"]
        },
        {
          id: "str-rotation-check",
          subtopicId: "str-slice-search",
          tier: 3,
          pool: [
            { key: "s_goal", s: "s", goal: "goal" },
            { key: "a_b",    s: "a", goal: "b" },
            { key: "s_t",    s: "s", goal: "t" }
          ],
          promptTpl: "Return true iff string {{goal}} is a rotation of string {{s}} in one return statement.",
          chunkTpls: ["return {{s}}.size() == {{goal}}.size() && ", "({{s}} + {{s}}).find({{goal}}) ", "!= string::npos;"]
        }
      ]
    },
    {
      id: "str-convert-chars",
      topicId: "06_strings",
      title: "Conversions, Char Helpers & Atoi Digits",
      flashcard: {
        syntax: "int x = stoi(s); | int d = c - '0'; | if (isalnum(c))",
        gotcha: "Use stoll for 64-bit numbers (stoi throws out_of_range > INT_MAX). Manual atoi digit build: ans = ans * 10 + (c - '0').",
        useCase: "Implement atoi, Largest Odd Number in String, Valid Palindrome, Roman-to-Int parsing."
      },
      blueprints: [
        {
          id: "str-to-num",
          subtopicId: "str-convert-chars",
          tier: 1,
          pool: [
            { key: "stoi_x_s",   fn: "stoi",  type: "int",       var: "x",   s: "s" },
            { key: "stoi_val_t", fn: "stoi",  type: "int",       var: "val", s: "tok" },
            { key: "stoll_n_s",  fn: "stoll", type: "long long", var: "num", s: "s" },
            { key: "stoll_v_t",  fn: "stoll", type: "long long", var: "val", s: "tok" }
          ],
          promptTpl: "Parse numeric string {{s}} into {{type}} {{var}} using {{fn}}.",
          chunkTpls: ["{{type}} {{var}} = ", "{{fn}}({{s}});"]
        },
        {
          id: "num-to-str",
          subtopicId: "str-convert-chars",
          tier: 1,
          pool: { x: ["x", "num", "ans"], s: ["s", "res"] },
          promptTpl: "Convert integer {{x}} to string {{s}} using to_string.",
          chunkTpls: ["string {{s}} = ", "to_string({{x}});"]
        },
        {
          id: "char-digit-accum",
          subtopicId: "str-convert-chars",
          tier: 2,
          pool: { ans: ["ans", "num", "val"], c: ["c", "s[i]"] },
          promptTpl: "Shift decimal accumulator {{ans}} left by one digit and add numeric value of char {{c}}.",
          chunkTpls: ["{{ans}} = {{ans}} * 10 ", "+ ({{c}} - '0');"]
        },
        {
          id: "atoi-overflow-guard",
          subtopicId: "str-convert-chars",
          tier: 3,
          pool: { ans: ["ans", "num"], d: ["d", "digit"] },
          promptTpl: "Check if appending digit {{d}} to non-negative int {{ans}} would exceed INT_MAX before multiplying by 10.",
          chunkTpls: ["if ({{ans}} > ", "(INT_MAX - {{d}}) / 10)"]
        }
      ]
    },
    {
      id: "str-tokenize",
      topicId: "06_strings",
      title: "Tokenizing & Stringstream",
      flashcard: {
        syntax: "stringstream ss(s); while (ss >> word) | getline(ss, tok, ',')",
        gotcha: "ss >> word automatically skips leading/trailing/multiple spaces (great for Reverse Words in a String). getline(ss, tok, delim) splits on an exact delimiter without skipping empties.",
        useCase: "Reverse Words in a String, CSV/path parsing, word-by-word frequency counts."
      },
      blueprints: [
        {
          id: "ss-init",
          subtopicId: "str-tokenize",
          tier: 1,
          pool: { ss: ["ss", "in"], s: ["s", "line", "text"] },
          promptTpl: "Initialize a stringstream named {{ss}} from string {{s}}.",
          chunkTpls: ["stringstream {{ss}}(", "{{s}});"]
        },
        {
          id: "ss-extract-while",
          subtopicId: "str-tokenize",
          tier: 1,
          pool: { ss: ["ss", "in"], w: ["word", "w", "tok"] },
          promptTpl: "Write the while-header reading whitespace-separated tokens into {{w}} from stringstream {{ss}}.",
          chunkTpls: ["while ({{ss}} >> {{w}})"]
        },
        {
          id: "ss-getline-delim",
          subtopicId: "str-tokenize",
          tier: 2,
          pool: { ss: ["ss", "in"], tok: ["tok", "part", "cell"], d: ["','", "'/'", "';'"] },
          promptTpl: "Write a while-header splitting stringstream {{ss}} into string {{tok}} on delimiter {{d}}.",
          chunkTpls: ["while (getline({{ss}}, ", "{{tok}}, ", "{{d}}))"]
        },
        {
          id: "str-rev-words-join",
          subtopicId: "str-tokenize",
          tier: 3,
          pool: { ans: ["ans", "res"], w: ["word", "w"] },
          promptTpl: "Prepend word {{w}} to result string {{ans}} with a single space only when {{ans}} is non-empty.",
          chunkTpls: ["{{ans}} = {{ans}}.empty() ? ", "{{w}} : ", "{{w}} + \" \" + {{ans}};"]
        }
      ]
    },
    {
      id: "str-patterns",
      topicId: "06_strings",
      title: "Anagrams, Isomorphic & Depth Patterns",
      flashcard: {
        syntax: "array<int, 26> cnt{}; | if (depth > 0) res.push_back(c);",
        gotcha: "Isomorphic Strings needs a bijection (check BOTH m1[a] and m2[b] — one map misses ab -> aa). Outermost Parentheses: increment depth after checking depth > 0 for '(', decrement before checking for ')'.",
        useCase: "Valid Anagram, Isomorphic Strings, Remove Outermost Parentheses, Max Nesting Depth, Sort Chars by Frequency."
      },
      blueprints: [
        {
          id: "anagram-diff-arr",
          subtopicId: "str-patterns",
          tier: 1,
          pool: [
            { key: "cnt_st",  cnt: "cnt",  s: "s", t: "t" },
            { key: "freq_st", cnt: "freq", s: "s", t: "t" },
            { key: "cnt_ab",  cnt: "cnt",  s: "a", t: "b" },
            { key: "freq_ab", cnt: "freq", s: "a", t: "b" }
          ],
          promptTpl: "Update fixed frequency array {{cnt}} in one line for index i by incrementing {{s}}[i] and decrementing {{t}}[i].",
          chunkTpls: ["{{cnt}}[{{s}}[i] - 'a']++; ", "{{cnt}}[{{t}}[i] - 'a']--;"]
        },
        {
          id: "paren-depth-max",
          subtopicId: "str-patterns",
          tier: 1,
          pool: { d: ["depth", "cur"], best: ["best", "maxDepth"] },
          promptTpl: "Update nesting {{d}} for character c ('(' increments, ')' decrements) and track {{best}}.",
          chunkTpls: ["if (c == '(') {{best}} = max({{best}}, ++{{d}}); ", "else if (c == ')') {{d}}--;"]
        },
        {
          id: "iso-last-seen",
          subtopicId: "str-patterns",
          tier: 2,
          pool: [
            { key: "m12_st", m1: "m1",   m2: "m2",   s: "s", t: "t" },
            { key: "mST_st", m1: "mapS", m2: "mapT", s: "s", t: "t" },
            { key: "m12_ab", m1: "m1",   m2: "m2",   s: "a", t: "b" }
          ],
          promptTpl: "In Isomorphic Strings using last-seen arrays {{m1}} and {{m2}}, return false if {{m1}}[{{s}}[i]] != {{m2}}[{{t}}[i]].",
          chunkTpls: ["if ({{m1}}[{{s}}[i]] != ", "{{m2}}[{{t}}[i]]) ", "return false;"]
        },
        {
          id: "lcp-shrink",
          subtopicId: "str-patterns",
          tier: 3,
          pool: { pref: ["pref", "ans"], s: ["strs[i]", "w"] },
          promptTpl: "In Longest Common Prefix, shrink {{pref}} by one char while {{s}} does not start with {{pref}}.",
          chunkTpls: ["while ({{s}}.find({{pref}}) != 0) ", "{{pref}}.pop_back();"]
        }
      ]
    },
    {
      id: "str-palindrome",
      topicId: "06_strings",
      title: "Palindromes & Expand-Around-Center",
      flashcard: {
        syntax: "while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }",
        gotcha: "Always check both odd centers (i, i) and even centers (i, i + 1). After the while loop ends, the valid palindrome bounds are [l + 1, r - 1] with length r - l - 1!",
        useCase: "Valid Palindrome, Longest Palindromic Substring (without DP), Count Palindromic Substrings."
      },
      blueprints: [
        {
          id: "pal-two-ptr",
          subtopicId: "str-palindrome",
          tier: 1,
          pool: { s: ["s", "str", "word"] },
          promptTpl: "Write the two-pointer mismatch check inside while (l < r) comparing {{s}}[l++] and {{s}}[r--].",
          chunkTpls: ["if ({{s}}[l++] != ", "{{s}}[r--]) ", "return false;"]
        },
        {
          id: "pal-expand-while",
          subtopicId: "str-palindrome",
          tier: 2,
          pool: [
            { key: "s_n",    s: "s",   n: "n" },
            { key: "str_n",  s: "str", n: "n" },
            { key: "s_sz",   s: "s",   n: "(int)s.size()" }
          ],
          promptTpl: "Write the expand-around-center while loop expanding l left and r right while in bounds [0, {{n}}) and matching in {{s}}.",
          chunkTpls: ["while (l >= 0 && r < {{n}} && ", "{{s}}[l] == {{s}}[r]) ", "{ l--; r++; }"]
        },
        {
          id: "pal-extract-len",
          subtopicId: "str-palindrome",
          tier: 2,
          pool: { best: ["bestLen", "maxLen"], start: ["start", "bestStart"] },
          promptTpl: "After expand-around-center exits, if length (r - l - 1) exceeds {{best}}, update {{best}} and {{start}}.",
          chunkTpls: ["if (r - l - 1 > {{best}}) ", "{ {{best}} = r - l - 1; ", "{{start}} = l + 1; }"]
        },
        {
          id: "pal-skip-non-alnum",
          subtopicId: "str-palindrome",
          tier: 3,
          pool: { s: ["s", "str"] },
          promptTpl: "Advance left pointer l while l < r and {{s}}[l] is not alphanumeric.",
          chunkTpls: ["while (l < r && ", "!isalnum({{s}}[l])) ", "l++;"]
        }
      ]
    }
  ],
  bossTasks: [
    {
      id: "boss-str-1",
      topicId: "06_strings",
      subtopicId: "str-tokenize",
      isBoss: true,
      tier: 3,
      promptTpl: "Reverse the order of words in string s using stringstream ss, stripping extra spaces, and store in string ans.",
      chunkTpls: [
        "stringstream ss(s);\n",
        "string word, ans;\n",
        "while (ss >> word) {\n",
        "    ans = ans.empty() ? word : word + \" \" + ans;\n",
        "}"
      ]
    },
    {
      id: "boss-str-2",
      topicId: "06_strings",
      subtopicId: "str-palindrome",
      isBoss: true,
      tier: 3,
      promptTpl: "Write the expand-around-center helper body for string s of length n: expand l and r, then update start and bestLen if longer.",
      chunkTpls: [
        "while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }\n",
        "if (r - l - 1 > bestLen) {\n",
        "    bestLen = r - l - 1;\n",
        "    start = l + 1;\n",
        "}"
      ]
    },
    {
      id: "boss-str-3",
      topicId: "06_strings",
      subtopicId: "str-patterns",
      isBoss: true,
      tier: 3,
      promptTpl: "Check if strings s and t of equal length n are isomorphic using int m1[256] = {0}, m2[256] = {0} (storing i + 1).",
      chunkTpls: [
        "for (int i = 0; i < n; i++) {\n",
        "    if (m1[s[i]] != m2[t[i]]) return false;\n",
        "    m1[s[i]] = m2[t[i]] = i + 1;\n",
        "}"
      ]
    },
    {
      id: "boss-str-4",
      topicId: "06_strings",
      subtopicId: "str-patterns",
      isBoss: true,
      tier: 3,
      promptTpl: "Remove outermost parentheses from valid string s into string res using int depth = 0.",
      chunkTpls: [
        "for (char c : s) {\n",
        "    if (c == '(' && depth++ > 0) res.push_back(c);\n",
        "    if (c == ')' && --depth > 0) res.push_back(c);\n",
        "}"
      ]
    }
  ]
};
