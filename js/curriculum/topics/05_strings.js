// Topic 5: Strings (Band 2 — Patterns & Structures)
// 4 subtopics x 9 blueprints (3 T1 / 3 T2 / 3 T3), 4 Light Bosses (2-3 lines), 4 Hard Bosses (5-7 lines)

export const TOPIC_05_STRINGS = {
  id: "05_strings",
  codeId: "cpp-strings",
  title: "Strings",
  shortTitle: "Strings",
  band: 2,
  order: 7,
  subtopics: [
    {
      id: "str-core-ops",
      topicId: "05_strings",
      title: "Core Ops",
      flashcards: [
        {
          title: "Empty Check",
          blueprintIds: ["str-empty"],
          rows: [{ code: "bool ok = s.empty();", note: "size == 0" }],
          gotchas: ["Always check !s.empty() before s.back()"]
        },
        {
          title: "Push & Pop Char",
          blueprintIds: ["str-push-char", "str-pop-char", "str-back-pop-match"],
          rows: [
            { code: "res.push_back(ch);", note: "append · O(1)" },
            { code: "res.pop_back();", note: "drop last · O(1)" }
          ],
          gotchas: ["Prefer push_back(ch) over res = res + ch"]
        },
        {
          title: "Substring Slice",
          blueprintIds: ["str-substr", "str-substr-from"],
          rows: [{ code: "string out = s.substr(i, len);", note: "pos + length" }],
          gotchas: ["Second arg is LENGTH, not the end index"]
        },
        {
          title: "Length & Append",
          blueprintIds: ["str-compare-len", "str-append-str"],
          rows: [
            { code: "if (s.size() > t.size()) t = s;", note: "longer check" },
            { code: "res += part;", note: "append string" }
          ],
          gotchas: ["res += part mutates in place (avoids copy)"]
        },
        {
          title: "Find Substring",
          blueprintIds: ["str-find"],
          rows: [{ code: "if (s.find(t) != string::npos)", note: "found check" }],
          gotchas: ["Compare find() against string::npos"]
        }
      ],
      blueprints: [
        {
          id: "str-empty",
          subtopicId: "str-core-ops",
          tier: 1,
          pool: { s: ["s", "ans", "res", "word"], ok: ["ok", "isEmpty"] },
          givenTpl: "string {{s}}",
          promptTpl: "Declare bool {{ok}} storing whether string {{s}} is empty (use .empty()).",
          chunkTpls: ["bool {{ok}} = ", "{{s}}.empty();"]
        },
        {
          id: "str-push-char",
          subtopicId: "str-core-ops",
          tier: 1,
          pool: { res: ["res", "ans", "cur"], ch: ["c", "ch", "s[i]"] },
          givenTpl: "string {{res}}, char {{ch}}",
          promptTpl: "Append char {{ch}} to string {{res}} in place (use push_back).",
          chunkTpls: ["{{res}}.push_back(", "{{ch}});"]
        },
        {
          id: "str-pop-char",
          subtopicId: "str-core-ops",
          tier: 1,
          pool: { res: ["res", "ans", "st"] },
          givenTpl: "string {{res}} (non-empty)",
          promptTpl: "Remove the last character of string {{res}} in place (use pop_back).",
          chunkTpls: ["{{res}}.pop_back();"]
        },
        {
          id: "str-substr",
          subtopicId: "str-core-ops",
          tier: 2,
          pool: { s: ["s", "str"], i: ["i", "pos"], len: ["len", "k"], out: ["sub", "res"] },
          givenTpl: "string {{s}}, int {{i}}, int {{len}}",
          promptTpl: "Declare string {{out}} as the substring of {{s}} starting at index {{i}} with length {{len}} (use .substr()).",
          chunkTpls: ["string {{out}} = ", "{{s}}.substr({{i}}, ", "{{len}});"]
        },
        {
          id: "str-compare-len",
          subtopicId: "str-core-ops",
          tier: 2,
          pool: { s: ["s", "word"], t: ["t", "best"] },
          givenTpl: "string {{s}}, string {{t}}",
          promptTpl: "If {{s}} is longer than {{t}}, assign {{t}} = {{s}} (use .size()).",
          chunkTpls: ["if ({{s}}.size() > {{t}}.size()) ", "{{t}} = {{s}};"],
          chunkAltsTpls: [["if ({{s}}.length() > {{t}}.length()) "], null]
        },
        {
          id: "str-append-str",
          subtopicId: "str-core-ops",
          tier: 2,
          pool: { res: ["res", "ans"], part: ["word", "sub", "t"] },
          givenTpl: "string {{res}}, string {{part}}",
          promptTpl: "Append string {{part}} onto the end of {{res}} in place (use +=).",
          chunkTpls: ["{{res}} += ", "{{part}};"]
        },
        {
          id: "str-find",
          subtopicId: "str-core-ops",
          tier: 3,
          pool: { s: ["s", "text"], t: ["t", "pat"] },
          flipPool: "EXIST_FLIPS",
          givenTpl: "string {{s}}, string {{t}}",
          promptTpl: "Write the if header checking whether {{t}} {{stateWord}} string {{s}} (use .find() and string::npos).",
          chunkTpls: ["if ({{s}}.find({{t}}) ", "{{op}} ", "string::npos)"]
        },
        {
          id: "str-back-pop-match",
          subtopicId: "str-core-ops",
          tier: 3,
          pool: { res: ["res", "st"], c: ["c", "ch"] },
          givenTpl: "string {{res}}, char {{c}}",
          promptTpl: "If {{res}} is non-empty and its last char equals {{c}}, pop it; else push {{c}} (use .back(), .pop_back(), .push_back()).",
          chunkTpls: ["if (!{{res}}.empty() && {{res}}.back() == {{c}}) ", "{{res}}.pop_back(); ", "else {{res}}.push_back({{c}});"]
        },
        {
          id: "str-substr-from",
          subtopicId: "str-core-ops",
          tier: 3,
          pool: { s: ["s", "str"], i: ["pos", "i"], out: ["tail", "res"] },
          givenTpl: "string {{s}}, int {{i}}",
          promptTpl: "Declare string {{out}} containing the suffix of {{s}} from index {{i}} to the end (1-arg .substr()).",
          chunkTpls: ["string {{out}} = ", "{{s}}.substr(", "{{i}});"]
        }
      ]
    },
    {
      id: "str-chars-conv",
      topicId: "05_strings",
      title: "Chars & Conversions",
      flashcards: [
        {
          title: "Char to Digit",
          blueprintIds: ["ch-to-digit", "str-digit-acc"],
          rows: [{ code: "int d = c - '0';", note: "digit value 0..9" }],
          gotchas: ["Never use (int)c — '0' is ASCII 48, not 0"]
        },
        {
          title: "Char Helpers",
          blueprintIds: ["ch-alnum", "ch-to-lower", "ch-is-digit"],
          rows: [
            { code: "bool ok = isalnum(c);", note: "letter or digit" },
            { code: "char out = tolower(c);", note: "fold case" }
          ],
          gotchas: ["isdigit(c) checks '0'..'9' safely"]
        },
        {
          title: "String ↔ Int",
          blueprintIds: ["str-stoi", "str-to-string"],
          rows: [
            { code: "int x = stoi(s);", note: "string → int" },
            { code: "string s = to_string(x);", note: "int → string" }
          ],
          gotchas: ["stoi throws if string exceeds 32-bit int"]
        },
        {
          title: "Lowercase Check",
          blueprintIds: ["ch-is-lower-range"],
          rows: [{ code: "bool ok = c >= 'a' && c <= 'z';", note: "ASCII range" }],
          gotchas: ["Use && with inclusive bounds 'a' and 'z'"]
        },
        {
          title: "Shift Letter Mod 26",
          blueprintIds: ["ch-shift-alpha"],
          rows: [{ code: "char out = 'a' + (c - 'a' + k) % 26;", note: "wrap a..z" }],
          gotchas: ["Subtract 'a' first, mod 26, then add 'a'"]
        }
      ],
      blueprints: [
        {
          id: "ch-to-digit",
          subtopicId: "str-chars-conv",
          tier: 1,
          pool: { d: ["d", "digit"], c: ["c", "s[i]"] },
          givenTpl: "char {{c}} (digit '0'..'9')",
          promptTpl: "Declare int {{d}} holding the numeric value 0..9 of digit char {{c}} (use - '0').",
          chunkTpls: ["int {{d}} = ", "{{c}} - '0';"]
        },
        {
          id: "ch-alnum",
          subtopicId: "str-chars-conv",
          tier: 1,
          pool: { c: ["c", "s[i]"], ok: ["ok", "isAlnum"] },
          givenTpl: "char {{c}}",
          promptTpl: "Declare bool {{ok}} storing whether char {{c}} is alphanumeric (use isalnum).",
          chunkTpls: ["bool {{ok}} = ", "isalnum({{c}});"]
        },
        {
          id: "ch-to-lower",
          subtopicId: "str-chars-conv",
          tier: 1,
          pool: { c: ["c", "ch"], out: ["lo", "low"] },
          givenTpl: "char {{c}}",
          promptTpl: "Declare char {{out}} holding the lowercase version of {{c}} (use tolower).",
          chunkTpls: ["char {{out}} = ", "tolower({{c}});"]
        },
        {
          id: "str-stoi",
          subtopicId: "str-chars-conv",
          tier: 2,
          pool: { x: ["x", "val", "num"], s: ["s", "tok"] },
          givenTpl: "string {{s}}",
          promptTpl: "Declare int {{x}} parsed from decimal string {{s}} (use stoi).",
          chunkTpls: ["int {{x}} = ", "stoi({{s}});"]
        },
        {
          id: "str-to-string",
          subtopicId: "str-chars-conv",
          tier: 2,
          pool: { s: ["s", "res"], x: ["x", "num", "val"] },
          givenTpl: "int {{x}}",
          promptTpl: "Declare string {{s}} converting int {{x}} to text (use to_string).",
          chunkTpls: ["string {{s}} = ", "to_string({{x}});"]
        },
        {
          id: "ch-is-digit",
          subtopicId: "str-chars-conv",
          tier: 2,
          pool: { c: ["c", "s[i]"], ok: ["ok", "isDig"] },
          givenTpl: "char {{c}}",
          promptTpl: "Declare bool {{ok}} checking whether char {{c}} is a decimal digit (use isdigit).",
          chunkTpls: ["bool {{ok}} = ", "isdigit({{c}});"]
        },
        {
          id: "str-digit-acc",
          subtopicId: "str-chars-conv",
          tier: 3,
          pool: { ans: ["ans", "num"], c: ["c", "s[i]"] },
          givenTpl: "int {{ans}}, char {{c}}",
          promptTpl: "Shift decimal accumulator {{ans}} left by one digit and add ({{c}} - '0').",
          chunkTpls: ["{{ans}} = {{ans}} * 10 ", "+ ({{c}} - '0');"]
        },
        {
          id: "ch-is-lower-range",
          subtopicId: "str-chars-conv",
          tier: 3,
          pool: { c: ["c", "s[i]"], ok: ["ok", "isLower"] },
          givenTpl: "char {{c}}",
          promptTpl: "Declare bool {{ok}} checking {{c}} is between 'a' and 'z' inclusive (use char comparisons, no helper).",
          chunkTpls: ["bool {{ok}} = ", "{{c}} >= 'a' && ", "{{c}} <= 'z';"]
        },
        {
          id: "ch-shift-alpha",
          subtopicId: "str-chars-conv",
          tier: 3,
          pool: { c: ["c", "ch"], k: ["k", "shift"], out: ["nxt", "res"] },
          givenTpl: "char {{c}} ('a'..'z'), int {{k}} (>= 0)",
          promptTpl: "Declare char {{out}} shifting lowercase letter {{c}} forward by {{k}} wrapping modulo 26 (use 'a' + ({{c}} - 'a' + {{k}}) % 26).",
          chunkTpls: ["char {{out}} = 'a' + ", "({{c}} - 'a' + {{k}}) % 26;"]
        }
      ]
    },
    {
      id: "str-two-ptr",
      topicId: "05_strings",
      title: "Two-Pointer Strings",
      flashcards: [
        {
          title: "Init & Reverse",
          blueprintIds: ["stp-init-lr", "stp-swap", "stp-rev-all"],
          rows: [
            { code: "int l = 0, r = (int)s.size() - 1;", note: "two ends" },
            { code: "reverse(s.begin(), s.end());", note: "in-place · O(n)" }
          ],
          gotchas: ["Cast s.size() to (int) before subtracting 1"]
        },
        {
          title: "Palindrome Compare",
          blueprintIds: ["stp-pal-cmp", "stp-pal-lower-cmp"],
          rows: [{ code: "if (s[l++] != s[r--]) return false;", note: "while (l < r)" }],
          gotchas: ["Use tolower() for case-insensitive compare"]
        },
        {
          title: "Skip Non-Alnum",
          blueprintIds: ["stp-skip-alnum-l", "stp-skip-alnum-r"],
          rows: [
            { code: "while (l < r && !isalnum(s[l])) l++;", note: "skip left" },
            { code: "while (l < r && !isalnum(s[r])) r--;", note: "skip right" }
          ],
          gotchas: ["Always guard skip loops with l < r"]
        },
        {
          title: "Expand Center",
          blueprintIds: ["stp-expand-pal"],
          rows: [{ code: "while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }", note: "grow outward" }],
          gotchas: ["Check bounds l >= 0 && r < n first"]
        },
        {
          title: "Is Subsequence",
          blueprintIds: ["stp-is-subseq"],
          rows: [
            { code: "while (i < (int)s.size() && j < (int)t.size())", note: "two cursors" },
            { code: "  { if (s[i] == t[j]) i++; j++; }", note: "match advances i" }
          ],
          gotchas: ["Advance j always; advance i only on match"]
        }
      ],
      blueprints: [
        {
          id: "stp-swap",
          subtopicId: "str-two-ptr",
          tier: 1,
          pool: { s: ["s", "str", "word"] },
          givenTpl: "string {{s}}, int l, int r",
          promptTpl: "Swap {{s}}[l] and {{s}}[r] while advancing l++ and r-- (use swap).",
          chunkTpls: ["swap({{s}}[l++], ", "{{s}}[r--]);"]
        },
        {
          id: "stp-rev-all",
          subtopicId: "str-two-ptr",
          tier: 1,
          pool: { s: ["s", "str", "word"] },
          givenTpl: "string {{s}}",
          promptTpl: "Reverse string {{s}} in place (use reverse).",
          chunkTpls: ["reverse({{s}}.begin(), ", "{{s}}.end());"]
        },
        {
          id: "stp-init-lr",
          subtopicId: "str-two-ptr",
          tier: 1,
          pool: { s: ["s", "str"] },
          givenTpl: "string {{s}}",
          promptTpl: "Declare int l = 0 and r = (int){{s}}.size() - 1 on one declaration line.",
          chunkTpls: ["int l = 0, ", "r = (int){{s}}.size() - 1;"],
          chunkAltsTpls: [null, ["r = (int){{s}}.length() - 1;", "r = static_cast<int>({{s}}.size()) - 1;"]]
        },
        {
          id: "stp-pal-cmp",
          subtopicId: "str-two-ptr",
          tier: 2,
          pool: { s: ["s", "str", "word"] },
          givenTpl: "string {{s}}, int l, int r",
          promptTpl: "If {{s}}[l++] != {{s}}[r--], return false (single line).",
          chunkTpls: ["if ({{s}}[l++] != ", "{{s}}[r--]) ", "return false;"]
        },
        {
          id: "stp-skip-alnum-l",
          subtopicId: "str-two-ptr",
          tier: 2,
          pool: { s: ["s", "str"] },
          givenTpl: "string {{s}}, int l, int r",
          promptTpl: "Advance l while l < r and !isalnum({{s}}[l]) (single-line while loop).",
          chunkTpls: ["while (l < r && ", "!isalnum({{s}}[l])) ", "l++;"]
        },
        {
          id: "stp-skip-alnum-r",
          subtopicId: "str-two-ptr",
          tier: 2,
          pool: { s: ["s", "str"] },
          givenTpl: "string {{s}}, int l, int r",
          promptTpl: "Decrement r while l < r and !isalnum({{s}}[r]) (single-line while loop).",
          chunkTpls: ["while (l < r && ", "!isalnum({{s}}[r])) ", "r--;"]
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
          givenTpl: "string {{s}}, int l, int r, int n",
          promptTpl: "Expand palindrome center: while l >= 0 && r < {{n}} && {{s}}[l] == {{s}}[r], do { l--; r++; }.",
          chunkTpls: ["while (l >= 0 && r < {{n}} && ", "{{s}}[l] == {{s}}[r]) ", "{ l--; r++; }"]
        },
        {
          id: "stp-pal-lower-cmp",
          subtopicId: "str-two-ptr",
          tier: 3,
          pool: { s: ["s", "str"] },
          givenTpl: "string {{s}}, int l, int r",
          promptTpl: "Return false if tolower({{s}}[l++]) != tolower({{s}}[r--]) (single line).",
          chunkTpls: ["if (tolower({{s}}[l++]) != ", "tolower({{s}}[r--])) ", "return false;"]
        },
        {
          id: "stp-is-subseq",
          subtopicId: "str-two-ptr",
          tier: 3,
          pool: { s: ["s", "sub"], t: ["t", "text"] },
          givenTpl: "string {{s}}, string {{t}}, int i, int j",
          promptTpl: "Loop while i < (int){{s}}.size() && j < (int){{t}}.size(): if {{s}}[i] == {{t}}[j] increment i; always increment j.",
          chunkTpls: ["while (i < (int){{s}}.size() && j < (int){{t}}.size()) ", "{ if ({{s}}[i] == {{t}}[j]) i++; ", "j++; }"]
        }
      ]
    },
    {
      id: "str-freq-words",
      topicId: "05_strings",
      title: "Char Frequency & Words",
      flashcards: [
        {
          title: "26-Char Frequency",
          blueprintIds: ["sfw-cnt-decl", "sfw-cnt-inc", "sfw-count-loop"],
          rows: [
            { code: "int cnt[26] = {0};", note: "zero-init" },
            { code: "cnt[c - 'a']++;", note: "lowercase ASCII" }
          ],
          gotchas: ["= {0} zero-fills all 26 buckets safely"]
        },
        {
          title: "Stringstream Split",
          blueprintIds: ["sfw-ss-decl", "sfw-ss-loop"],
          rows: [
            { code: "stringstream ss(s);", note: "word reader" },
            { code: "while (ss >> w)", note: "skip spaces" }
          ],
          gotchas: ["ss >> w ignores extra leading/trailing spaces"]
        },
        {
          title: "Anagram Balance",
          blueprintIds: ["sfw-anagram-diff", "sfw-all-zero-check"],
          rows: [{ code: "cnt[s[i] - 'a']++; cnt[t[i] - 'a']--;", note: "net zero" }],
          gotchas: ["All 26 buckets equal 0 iff s and t are anagrams"]
        },
        {
          title: "First Unique Char",
          blueprintIds: ["sfw-first-uniq-if"],
          rows: [{ code: "if (cnt[s[i] - 'a'] == 1) return i;", note: "second pass" }],
          gotchas: ["Scan original string s to preserve index order"]
        },
        {
          title: "Prepend Word",
          blueprintIds: ["sfw-prepend-word"],
          rows: [{ code: "ans = ans.empty() ? w : w + \" \" + ans;", note: "reverse words" }],
          gotchas: ["Skip leading space when ans is still empty"]
        }
      ],
      blueprints: [
        {
          id: "sfw-cnt-decl",
          subtopicId: "str-freq-words",
          tier: 1,
          pool: { cnt: ["cnt", "freq", "hist"] },
          givenTpl: "",
          promptTpl: "Declare a zero-initialized 26-element int array {{cnt}} (use = {0}).",
          chunkTpls: ["int {{cnt}}[26] = ", "{0};"]
        },
        {
          id: "sfw-cnt-inc",
          subtopicId: "str-freq-words",
          tier: 1,
          pool: { cnt: ["cnt", "freq"], c: ["c", "s[i]"] },
          givenTpl: "int {{cnt}}[26], char {{c}} ('a'..'z')",
          promptTpl: "Increment the lowercase letter count for {{c}} in {{cnt}} (use - 'a').",
          chunkTpls: ["{{cnt}}[{{c}} - 'a']++;"]
        },
        {
          id: "sfw-ss-decl",
          subtopicId: "str-freq-words",
          tier: 1,
          pool: { ss: ["ss", "in"], s: ["s", "line"] },
          givenTpl: "string {{s}}",
          promptTpl: "Declare stringstream {{ss}} initialized from string {{s}}.",
          chunkTpls: ["stringstream {{ss}}", "({{s}});"]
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
          givenTpl: "int {{cnt}}[26], string {{s}}, string {{t}}, int i",
          promptTpl: "Increment {{cnt}} for {{s}}[i] and decrement for {{t}}[i] on one line (use - 'a').",
          chunkTpls: ["{{cnt}}[{{s}}[i] - 'a']++; ", "{{cnt}}[{{t}}[i] - 'a']--;"]
        },
        {
          id: "sfw-first-uniq-if",
          subtopicId: "str-freq-words",
          tier: 2,
          pool: { cnt: ["cnt", "freq"], s: ["s", "str"] },
          givenTpl: "int {{cnt}}[26], string {{s}}, int i",
          promptTpl: "Return i if the lowercase frequency of {{s}}[i] in {{cnt}} equals 1 (single line).",
          chunkTpls: ["if ({{cnt}}[{{s}}[i] - 'a'] == 1) ", "return i;"]
        },
        {
          id: "sfw-count-loop",
          subtopicId: "str-freq-words",
          tier: 2,
          pool: { cnt: ["cnt", "freq"], s: ["s", "word"] },
          givenTpl: "int {{cnt}}[26], string {{s}}",
          promptTpl: "Write a range-for loop with char c over {{s}} incrementing {{cnt}}[c - 'a'] (single line).",
          chunkTpls: ["for (char c : {{s}}) ", "{{cnt}}[c - 'a']++;"]
        },
        {
          id: "sfw-ss-loop",
          subtopicId: "str-freq-words",
          tier: 3,
          pool: { ss: ["ss", "in"], w: ["word", "w", "tok"] },
          givenTpl: "stringstream {{ss}}, string {{w}}",
          promptTpl: "Write the while header extracting whitespace-separated tokens from {{ss}} into {{w}} (use >>).",
          chunkTpls: ["while ({{ss}} >> ", "{{w}})"]
        },
        {
          id: "sfw-prepend-word",
          subtopicId: "str-freq-words",
          tier: 3,
          pool: { ans: ["ans", "res"], w: ["word", "w"] },
          givenTpl: "string {{ans}}, string {{w}}",
          promptTpl: "Prepend {{w}} to {{ans}}: if {{ans}}.empty() assign {{w}}, else assign {{w}} + \" \" + {{ans}} (use ternary).",
          chunkTpls: ["{{ans}} = {{ans}}.empty() ? ", "{{w}} : ", "{{w}} + \" \" + {{ans}};"]
        },
        {
          id: "sfw-all-zero-check",
          subtopicId: "str-freq-words",
          tier: 3,
          pool: { cnt: ["cnt", "freq"] },
          givenTpl: "int {{cnt}}[26]",
          promptTpl: "Loop int c over {{cnt}} and return false if c != 0 (single line).",
          chunkTpls: ["for (int c : {{cnt}}) ", "if (c != 0) ", "return false;"]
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
        givenTpl: "string s (length n), int n",
        promptTpl: "Declare l = 0, r = n - 1; while l < r return false if s[l++] != s[r--]; return true.",
        chunkTpls: [
          "int l = 0, r = n - 1;\n",
          "while (l < r) if (s[l++] != s[r--]) return false;\n",
          "return true;"
        ]
      },
      {
        id: "boss-str-light-2",
        topicId: "05_strings",
        subtopicId: "str-freq-words",
        isBoss: true,
        tier: 2,
        givenTpl: "string s (lowercase 'a'..'z')",
        promptTpl: "Declare int cnt[26] = {0}, then loop char c over s incrementing cnt[c - 'a'].",
        chunkTpls: [
          "int cnt[26] = {0};\n",
          "for (char c : s) cnt[c - 'a']++;"
        ]
      },
      {
        id: "boss-str-light-3",
        topicId: "05_strings",
        subtopicId: "str-chars-conv",
        isBoss: true,
        tier: 2,
        givenTpl: "string s (digits '0'..'9')",
        promptTpl: "Declare int num = 0, loop char c over s accumulating num = num * 10 + (c - '0'), and return num.",
        chunkTpls: [
          "int num = 0;\n",
          "for (char c : s) num = num * 10 + (c - '0');\n",
          "return num;"
        ]
      },
      {
        id: "boss-str-light-4",
        topicId: "05_strings",
        subtopicId: "str-core-ops",
        isBoss: true,
        tier: 2,
        givenTpl: "string s, string t",
        promptTpl: "Return -1 if t is not in s (use .find() and string::npos), otherwise return (int)s.find(t).",
        chunkTpls: [
          "if (s.find(t) == string::npos) return -1;\n",
          "return (int)s.find(t);"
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
        givenTpl: "string s",
        promptTpl: "Reverse word order using stringstream ss(s): declare string word, ans; loop while ss >> word prepending word with ternary; return ans.",
        chunkTpls: [
          "stringstream ss(s);\n",
          "string word, ans;\n",
          "while (ss >> word)\n",
          "  ans = ans.empty() ? word : word + \" \" + ans;\n",
          "return ans;"
        ]
      },
      {
        id: "boss-str-hard-2",
        topicId: "05_strings",
        subtopicId: "str-two-ptr",
        isBoss: true,
        tier: 3,
        givenTpl: "string s (length n), int n, int l, int r, int bestLen, int start",
        promptTpl: "Expand l and r outward while in [0, n) and s[l] == s[r]; if r - l - 1 > bestLen, update bestLen = r - l - 1 and start = l + 1.",
        chunkTpls: [
          "while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }\n",
          "if (r - l - 1 > bestLen) {\n",
          "  bestLen = r - l - 1;\n",
          "  start = l + 1;\n",
          "}"
        ]
      },
      {
        id: "boss-str-hard-3",
        topicId: "05_strings",
        subtopicId: "str-freq-words",
        isBoss: true,
        tier: 3,
        givenTpl: "string s, string t (lowercase 'a'..'z')",
        promptTpl: "Valid anagram: return false if sizes differ, declare int cnt[26] = {0}, loop i over s incrementing s[i] and decrementing t[i], return false if any c in cnt != 0, else return true.",
        chunkTpls: [
          "if (s.size() != t.size()) return false;\n",
          "int cnt[26] = {0};\n",
          "for (int i = 0; i < (int)s.size(); i++) {\n",
          "  cnt[s[i] - 'a']++; cnt[t[i] - 'a']--;\n",
          "}\n",
          "for (int c : cnt) if (c != 0) return false;\n",
          "return true;"
        ]
      },
      {
        id: "boss-str-hard-4",
        topicId: "05_strings",
        subtopicId: "str-two-ptr",
        isBoss: true,
        tier: 3,
        givenTpl: "string s (length n), int n",
        promptTpl: "Valid palindrome skipping non-alnum chars: init l = 0, r = n - 1; skip !isalnum on l and r; return false if tolower(s[l++]) != tolower(s[r--]); return true.",
        chunkTpls: [
          "int l = 0, r = n - 1;\n",
          "while (l < r) {\n",
          "  while (l < r && !isalnum(s[l])) l++;\n",
          "  while (l < r && !isalnum(s[r])) r--;\n",
          "  if (tolower(s[l++]) != tolower(s[r--])) return false;\n",
          "}\n",
          "return true;"
        ]
      }
    ]
  }
};
