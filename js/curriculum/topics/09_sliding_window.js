// Topic 9: Sliding Window (Band 2 — Patterns & Structures)
// 4 subtopics x 9 blueprints (3 T1 / 3 T2 / 3 T3), 4 Light Bosses (2-3 lines), 4 Hard Bosses (5-7 lines)

export const TOPIC_09_SLIDING_WINDOW = {
  id: "09_sliding_window",
  codeId: "cpp-sliding-window",
  title: "Sliding Window",
  shortTitle: "Sliding Window",
  band: 2,
  order: 9,
  subtopics: [
    {
      id: "sw-fixed",
      topicId: "09_sliding_window",
      title: "Fixed Window (size k)",
      flashcards: [
        {
          title: "Window Init & First k",
          blueprintIds: ["swf-init-vars", "swf-init-first-k"],
          rows: [
            { code: "int sum = 0, best = 0;", note: "accumulators" },
            { code: "for (int i = 0; i < k; i++) sum += a[i];", note: "seed window" }
          ],
          gotchas: ["Initialize best = sum after the first k items"]
        },
        {
          title: "Add & Evict",
          blueprintIds: ["swf-add-r", "swf-sub-rk", "swf-evict-if"],
          rows: [
            { code: "sum += a[r];", note: "add right" },
            { code: "if (r >= k) sum -= a[r - k];", note: "drop left" }
          ],
          gotchas: ["Start subtracting a[r - k] once r >= k"]
        },
        {
          title: "Record Best Window",
          blueprintIds: ["swf-update-best-if", "swf-slide-step", "swf-single-pass-step"],
          rows: [{ code: "if (r >= k - 1) best = max(best, sum);", note: "full window" }],
          gotchas: ["First full window finishes at r == k - 1"]
        },
        {
          title: "Max Average",
          blueprintIds: ["swf-max-avg"],
          rows: [{ code: "return (double)best / k;", note: "float divide" }],
          gotchas: ["Cast best to (double) before dividing by k"]
        }
      ],
      blueprints: [
        {
          id: "swf-add-r",
          subtopicId: "sw-fixed",
          tier: 1,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{sum}}, int {{r}}",
          promptTpl: "Add the entering right element {{a}}[{{r}}] into {{sum}} (use +=).",
          chunkTpls: ["{{sum}} += ", "{{a}}[{{r}}];"]
        },
        {
          id: "swf-sub-rk",
          subtopicId: "sw-fixed",
          tier: 1,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{sum}}, int {{r}}, int {{k}}",
          promptTpl: "Remove the exiting element {{a}}[{{r}} - {{k}}] from {{sum}} (use -=).",
          chunkTpls: ["{{sum}} -= ", "{{a}}[{{r}} - {{k}}];"]
        },
        {
          id: "swf-init-vars",
          subtopicId: "sw-fixed",
          tier: 1,
          bundlePool: "SW_BUNDLES",
          givenTpl: "",
          promptTpl: "Declare int {{sum}} = 0 and {{best}} = 0 on one declaration line.",
          chunkTpls: ["int {{sum}} = 0, ", "{{best}} = 0;"]
        },
        {
          id: "swf-evict-if",
          subtopicId: "sw-fixed",
          tier: 2,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{sum}}, int {{r}}, int {{k}}",
          promptTpl: "If {{r}} >= {{k}}, subtract {{a}}[{{r}} - {{k}}] from {{sum}} (single line).",
          chunkTpls: ["if ({{r}} >= {{k}}) ", "{{sum}} -= {{a}}[{{r}} - {{k}}];"]
        },
        {
          id: "swf-update-best-if",
          subtopicId: "sw-fixed",
          tier: 2,
          bundlePool: "SW_BUNDLES",
          givenTpl: "int {{sum}}, int {{best}}, int {{r}}, int {{k}}",
          promptTpl: "Once a full window exists ({{r}} >= {{k}} - 1), update {{best}} = max({{best}}, {{sum}}).",
          chunkTpls: ["if ({{r}} >= {{k}} - 1) ", "{{best}} = max({{best}}, {{sum}});"]
        },
        {
          id: "swf-init-first-k",
          subtopicId: "sw-fixed",
          tier: 2,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{sum}}, int {{k}}",
          promptTpl: "Loop int i from 0 to {{k}} - 1 adding {{a}}[i] to {{sum}} (single line).",
          chunkTpls: ["for (int i = 0; i < {{k}}; i++) ", "{{sum}} += {{a}}[i];"]
        },
        {
          id: "swf-slide-step",
          subtopicId: "sw-fixed",
          tier: 3,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{sum}}, int {{best}}, int {{r}}, int {{k}}",
          promptTpl: "Slide window of size {{k}}: add {{a}}[{{r}}] to {{sum}}, subtract {{a}}[{{r}} - {{k}}], and update {{best}} = max({{best}}, {{sum}}).",
          chunkTpls: ["{{sum}} += {{a}}[{{r}}] - {{a}}[{{r}} - {{k}}]; ", "{{best}} = max({{best}}, {{sum}});"]
        },
        {
          id: "swf-single-pass-step",
          subtopicId: "sw-fixed",
          tier: 3,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{sum}}, int {{best}}, int {{r}}, int {{k}}",
          promptTpl: "Add {{a}}[{{r}}] to {{sum}}; if {{r}} >= {{k}} subtract {{a}}[{{r}} - {{k}}]; if {{r}} >= {{k}} - 1 update {{best}} with max.",
          chunkTpls: [
            "{{sum}} += {{a}}[{{r}}]; ",
            "if ({{r}} >= {{k}}) {{sum}} -= {{a}}[{{r}} - {{k}}]; ",
            "if ({{r}} >= {{k}} - 1) {{best}} = max({{best}}, {{sum}});"
          ]
        },
        {
          id: "swf-max-avg",
          subtopicId: "sw-fixed",
          tier: 3,
          bundlePool: "SW_BUNDLES",
          givenTpl: "int {{best}}, int {{k}}",
          promptTpl: "Return the maximum window average as double (cast {{best}} to double before dividing by {{k}}).",
          chunkTpls: ["return (double){{best}} / ", "{{k}};"]
        }
      ]
    },
    {
      id: "sw-variable",
      topicId: "09_sliding_window",
      title: "Variable Expand & Shrink",
      flashcards: [
        {
          title: "Outer Loop Header",
          blueprintIds: ["swv-outer-hdr"],
          rows: [{ code: "for (int r = 0; r < n; r++)", note: "expand right" }],
          gotchas: ["Each index enters and leaves the window once"]
        },
        {
          title: "Window Length",
          blueprintIds: ["swv-win-len", "swv-update-max-len", "swv-update-min-len", "swv-count-subarrays"],
          rows: [{ code: "int len = r - l + 1;", note: "inclusive [l, r]" }],
          gotchas: ["Also equals valid subarrays ending at r"]
        },
        {
          title: "Shrink Loop",
          blueprintIds: ["swv-shrink-sum", "swv-shrink-while-gt", "swv-min-sub-while"],
          rows: [{ code: "while (sum > k) sum -= a[l++];", note: "pop left" }],
          gotchas: ["Use while (not if!) to restore validity"]
        },
        {
          title: "Flip-Zero Shrink",
          blueprintIds: ["swv-flip-zero-shrink"],
          rows: [{ code: "while (zeros > k) if (a[l++] == 0) zeros--;", note: "budget <= k" }],
          gotchas: ["Post-increment a[l++] always advances l"]
        }
      ],
      blueprints: [
        {
          id: "swv-win-len",
          subtopicId: "sw-variable",
          tier: 1,
          bundlePool: "SW_BUNDLES",
          givenTpl: "int {{l}}, int {{r}}",
          promptTpl: "Declare int len as the element count of inclusive window [{{l}}, {{r}}].",
          chunkTpls: ["int len = ", "{{r}} - {{l}} + 1;"]
        },
        {
          id: "swv-shrink-sum",
          subtopicId: "sw-variable",
          tier: 1,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{sum}}, int {{l}}",
          promptTpl: "Subtract {{a}}[{{l}}++] from {{sum}} to shrink the window from the left (use -=).",
          chunkTpls: ["{{sum}} -= ", "{{a}}[{{l}}++];"]
        },
        {
          id: "swv-outer-hdr",
          subtopicId: "sw-variable",
          tier: 1,
          bundlePool: "SW_BUNDLES",
          givenTpl: "int n",
          promptTpl: "Write the variable window outer for header running {{r}} from 0 while {{r}} < n.",
          chunkTpls: ["for (int {{r}} = 0; ", "{{r}} < n; {{r}}++)"],
          chunkAltsTpls: [null, ["{{r}} < n; ++{{r}})"]]
        },
        {
          id: "swv-update-max-len",
          subtopicId: "sw-variable",
          tier: 2,
          bundlePool: "SW_BUNDLES",
          givenTpl: "int {{best}}, int {{l}}, int {{r}}",
          promptTpl: "Update longest window length {{best}} with {{r}} - {{l}} + 1 (use max).",
          chunkTpls: ["{{best}} = max({{best}}, ", "{{r}} - {{l}} + 1);"]
        },
        {
          id: "swv-update-min-len",
          subtopicId: "sw-variable",
          tier: 2,
          bundlePool: "SW_BUNDLES",
          givenTpl: "int {{best}}, int {{l}}, int {{r}}",
          promptTpl: "Update shortest window length {{best}} with {{r}} - {{l}} + 1 (use min).",
          chunkTpls: ["{{best}} = min({{best}}, ", "{{r}} - {{l}} + 1);"]
        },
        {
          id: "swv-shrink-while-gt",
          subtopicId: "sw-variable",
          tier: 2,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{sum}}, int {{k}}, int {{l}}",
          promptTpl: "Shrink window while {{sum}} > {{k}} by subtracting {{a}}[{{l}}++] from {{sum}} (single line).",
          chunkTpls: ["while ({{sum}} > {{k}}) ", "{{sum}} -= {{a}}[{{l}}++];"]
        },
        {
          id: "swv-min-sub-while",
          subtopicId: "sw-variable",
          tier: 3,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> {{a}}, int {{sum}}, int {{best}}, int {{k}}, int {{l}}, int {{r}}",
          promptTpl: "While {{sum}} >= {{k}}, update {{best}} = min({{best}}, {{r}} - {{l}} + 1) and subtract {{a}}[{{l}}++] from {{sum}}.",
          chunkTpls: [
            "while ({{sum}} >= {{k}}) ",
            "{ {{best}} = min({{best}}, {{r}} - {{l}} + 1); ",
            "{{sum}} -= {{a}}[{{l}}++]; }"
          ]
        },
        {
          id: "swv-count-subarrays",
          subtopicId: "sw-variable",
          tier: 3,
          bundlePool: "SW_BUNDLES",
          givenTpl: "int ans, int {{l}}, int {{r}}",
          promptTpl: "Add the number of valid subarrays ending at {{r}} (inclusive [{{l}}, {{r}}]) to ans (use +=).",
          chunkTpls: ["ans += ", "{{r}} - {{l}} + 1;"]
        },
        {
          id: "swv-flip-zero-shrink",
          subtopicId: "sw-variable",
          tier: 3,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> {{a}}, int zeros, int {{k}}, int {{l}}",
          promptTpl: "While zeros > {{k}}, decrement zeros if {{a}}[{{l}}++] == 0 (single line).",
          chunkTpls: ["while (zeros > {{k}}) ", "if ({{a}}[{{l}}++] == 0) ", "zeros--;"]
        }
      ]
    },
    {
      id: "sw-freq-array",
      topicId: "09_sliding_window",
      title: "Freq-Array Window (Anagrams)",
      flashcards: [
        {
          title: "Init 26-Freq Vectors",
          blueprintIds: ["swfa-decl", "swfa-seed-need"],
          rows: [{ code: "vector<int> need(26, 0), w(26, 0);", note: "== in O(1)" }],
          gotchas: ["Two vector<int>(26, 0) compare via == in O(1)"]
        },
        {
          title: "Slide Char Counts",
          blueprintIds: ["swfa-add-char", "swfa-rem-char", "swfa-slide-evict"],
          rows: [
            { code: "win[s[r] - 'a']++;", note: "add right" },
            { code: "if (r >= k) win[s[r - k] - 'a']--;", note: "drop left" }
          ],
          gotchas: ["Subtract 'a' to map 'a'..'z' into 0..25"]
        },
        {
          title: "Compare Anagram Match",
          blueprintIds: ["swfa-eq-push", "swfa-eq-ret", "swfa-full-check"],
          rows: [{ code: "if (win == need) res.push_back(r - k + 1);", note: "start index" }],
          gotchas: ["Size-k window ending at r starts at (r-k+1)"]
        },
        {
          title: "Shrink Duplicate Char",
          blueprintIds: ["swfa-shrink-dup-char"],
          rows: [{ code: "while (cnt[s[r]] > 1) cnt[s[l++]]--;", note: "unique window" }],
          gotchas: ["Loops until duplicate of s[r] is evicted"]
        }
      ],
      blueprints: [
        {
          id: "swfa-decl",
          subtopicId: "sw-freq-array",
          tier: 1,
          pool: { w: ["win", "cur", "cnt"], need: ["need", "target", "pat"] },
          givenTpl: "",
          promptTpl: "Declare two zero-filled vector<int> of size 26 named {{need}} and {{w}} (use constructor parens).",
          chunkTpls: ["vector<int> {{need}}(26, 0), ", "{{w}}(26, 0);"]
        },
        {
          id: "swfa-add-char",
          subtopicId: "sw-freq-array",
          tier: 1,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> win, string {{s}}, int {{r}}",
          promptTpl: "Increment the lowercase letter bucket of {{s}}[{{r}}] in win (use - 'a').",
          chunkTpls: ["win[{{s}}[{{r}}] - 'a']++;"]
        },
        {
          id: "swfa-rem-char",
          subtopicId: "sw-freq-array",
          tier: 1,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> win, string {{s}}, int {{r}}, int {{k}}",
          promptTpl: "Decrement the lowercase letter bucket of exiting char {{s}}[{{r}} - {{k}}] in win (use - 'a').",
          chunkTpls: ["win[{{s}}[{{r}} - {{k}}] - 'a']--;"]
        },
        {
          id: "swfa-eq-push",
          subtopicId: "sw-freq-array",
          tier: 2,
          pool: { res: ["res", "ans"], l: ["r - k + 1", "l"] },
          givenTpl: "vector<int> win, vector<int> need, vector<int> {{res}}, int r, int k (>= 1)",
          promptTpl: "If win == need, push start index (r - k + 1) into {{res}} (use push_back).",
          chunkTpls: ["if (win == need) ", "{{res}}.push_back(r - k + 1);"]
        },
        {
          id: "swfa-eq-ret",
          subtopicId: "sw-freq-array",
          tier: 2,
          pool: { w: ["win", "cur"], need: ["need", "pat"] },
          givenTpl: "vector<int> {{w}}, vector<int> {{need}}",
          promptTpl: "If frequency vectors {{w}} and {{need}} match, return true (single line).",
          chunkTpls: ["if ({{w}} == {{need}}) ", "return true;"]
        },
        {
          id: "swfa-seed-need",
          subtopicId: "sw-freq-array",
          tier: 2,
          pool: { need: ["need", "target"], p: ["p", "pat"] },
          givenTpl: "vector<int> {{need}}, string {{p}}",
          promptTpl: "Loop char c over {{p}} incrementing {{need}}[c - 'a'] (single line).",
          chunkTpls: ["for (char c : {{p}}) ", "{{need}}[c - 'a']++;"]
        },
        {
          id: "swfa-slide-evict",
          subtopicId: "sw-freq-array",
          tier: 3,
          bundlePool: "SW_BUNDLES",
          givenTpl: "vector<int> win, string {{s}}, int {{r}}, int {{k}}",
          promptTpl: "Add {{s}}[{{r}}] to win, and if {{r}} >= {{k}} decrement {{s}}[{{r}} - {{k}}] in win (one line).",
          chunkTpls: ["win[{{s}}[{{r}}] - 'a']++; ", "if ({{r}} >= {{k}}) win[{{s}}[{{r}} - {{k}}] - 'a']--;"]
        },
        {
          id: "swfa-full-check",
          subtopicId: "sw-freq-array",
          tier: 3,
          pool: { s: ["s", "text"], res: ["res", "ans"] },
          givenTpl: "vector<int> win, vector<int> need, string {{s}}, vector<int> {{res}}, int r, int k",
          promptTpl: "Add {{s}}[r], evict {{s}}[r - k] if r >= k, and push (r - k + 1) to {{res}} if win == need (one line).",
          chunkTpls: [
            "win[{{s}}[r] - 'a']++; ",
            "if (r >= k) win[{{s}}[r - k] - 'a']--; ",
            "if (win == need) {{res}}.push_back(r - k + 1);"
          ]
        },
        {
          id: "swfa-shrink-dup-char",
          subtopicId: "sw-freq-array",
          tier: 3,
          bundlePool: "SW_BUNDLES",
          givenTpl: "int cnt[128] (after incrementing cnt[{{s}}[{{r}}]]), string {{s}}, int {{l}}, int {{r}}",
          promptTpl: "While cnt[{{s}}[{{r}}]] > 1, decrement cnt[{{s}}[{{l}}++]] (single line).",
          chunkTpls: ["while (cnt[{{s}}[{{r}}]] > 1) ", "cnt[{{s}}[{{l}}++]]--;"]
        }
      ]
    },
    {
      id: "sw-freq-map",
      topicId: "09_sliding_window",
      title: "Freq-Map Window (Unique / K-Distinct)",
      flashcards: [
        {
          title: "Freq Map Setup",
          blueprintIds: ["swfm-decl-map", "swfm-inc"],
          rows: [
            { code: "unordered_map<char, int> mp;", note: "key → count" },
            { code: "freq[s[r]]++;", note: "expand right" }
          ],
          gotchas: ["Works for any char/int alphabet, not just a..z"]
        },
        {
          title: "Shrink Distinct > k",
          blueprintIds: ["swfm-size-gt-k", "swfm-dec-erase", "swfm-distinct-shrink"],
          rows: [
            { code: "while ((int)freq.size() > k)", note: "too many keys" },
            { code: "if (--freq[s[l]] == 0) freq.erase(s[l]); l++;", note: "erase zeros" }
          ],
          gotchas: ["Erase zero-count keys so size() == distinct count"]
        },
        {
          title: "Unique Set Window",
          blueprintIds: ["swfm-dup-while", "swfm-uniq-insert-best"],
          rows: [{ code: "while (seen.count(s[r])) seen.erase(s[l++]);", note: "no repeats" }],
          gotchas: ["Insert s[r] and update best = max(best, r - l + 1)"]
        },
        {
          title: "Last-Seen Jump",
          blueprintIds: ["swfm-last-seen-jump", "swfm-last-store-best"],
          rows: [{ code: "if (last.count(s[r])) l = max(l, last[s[r]] + 1);", note: "never move back" }],
          gotchas: ["Use max(l, ...) so l never jumps backwards"]
        }
      ],
      blueprints: [
        {
          id: "swfm-inc",
          subtopicId: "sw-freq-map",
          tier: 1,
          bundlePool: "SW_BUNDLES",
          givenTpl: "unordered_map<char, int> freq, string {{s}}, int {{r}}",
          promptTpl: "Increment frequency of entering character {{s}}[{{r}}] in map freq (use ++).",
          chunkTpls: ["freq[{{s}}[{{r}}]]++;"]
        },
        {
          id: "swfm-decl-map",
          subtopicId: "sw-freq-map",
          tier: 1,
          pool: { mp: ["freq", "cnt", "mp"], kt: ["char", "int"] },
          givenTpl: "",
          promptTpl: "Declare an empty unordered_map<{{kt}}, int> named {{mp}}.",
          chunkTpls: ["unordered_map<{{kt}}, int> ", "{{mp}};"]
        },
        {
          id: "swfm-size-gt-k",
          subtopicId: "sw-freq-map",
          tier: 1,
          bundlePool: "SW_BUNDLES",
          givenTpl: "unordered_map<char, int> freq, int {{k}}",
          promptTpl: "Write the while header shrinking while distinct key count exceeds {{k}} (cast freq.size() to (int)).",
          chunkTpls: ["while ((int)freq.size() > ", "{{k}})"],
          chunkAltsTpls: [["while (static_cast<int>(freq.size()) > "], null]
        },
        {
          id: "swfm-dec-erase",
          subtopicId: "sw-freq-map",
          tier: 2,
          bundlePool: "SW_BUNDLES",
          givenTpl: "unordered_map<char, int> freq, string {{s}}, int {{l}}",
          promptTpl: "Decrement freq[{{s}}[{{l}}]], erase {{s}}[{{l}}] if it hits 0, then increment {{l}} (one line).",
          chunkTpls: ["if (--freq[{{s}}[{{l}}]] == 0) freq.erase({{s}}[{{l}}]); ", "{{l}}++;"]
        },
        {
          id: "swfm-last-seen-jump",
          subtopicId: "sw-freq-map",
          tier: 2,
          bundlePool: "SW_BUNDLES",
          givenTpl: "unordered_map<char, int> last, string {{s}}, int {{l}}, int {{r}}",
          promptTpl: "If {{s}}[{{r}}] was seen before (use .count()), advance {{l}} = max({{l}}, last[{{s}}[{{r}}]] + 1).",
          chunkTpls: ["if (last.count({{s}}[{{r}}])) ", "{{l}} = max({{l}}, last[{{s}}[{{r}}]] + 1);"]
        },
        {
          id: "swfm-dup-while",
          subtopicId: "sw-freq-map",
          tier: 2,
          bundlePool: "SW_BUNDLES",
          givenTpl: "unordered_set<char> seen, string {{s}}, int {{l}}, int {{r}}",
          promptTpl: "While {{s}}[{{r}}] exists in seen (use .count()), erase {{s}}[{{l}}++] from seen (single line).",
          chunkTpls: ["while (seen.count({{s}}[{{r}}])) ", "seen.erase({{s}}[{{l}}++]);"]
        },
        {
          id: "swfm-distinct-shrink",
          subtopicId: "sw-freq-map",
          tier: 3,
          bundlePool: "SW_BUNDLES",
          givenTpl: "unordered_map<char, int> freq, string {{s}}, int {{l}}, int {{k}}",
          promptTpl: "While (int)freq.size() > {{k}}, decrement freq[{{s}}[{{l}}]], erase if 0, and increment {{l}}.",
          chunkTpls: [
            "while ((int)freq.size() > {{k}}) ",
            "{ if (--freq[{{s}}[{{l}}]] == 0) freq.erase({{s}}[{{l}}]); ",
            "{{l}}++; }"
          ]
        },
        {
          id: "swfm-uniq-insert-best",
          subtopicId: "sw-freq-map",
          tier: 3,
          bundlePool: "SW_BUNDLES",
          givenTpl: "unordered_set<char> seen, string {{s}}, int {{l}}, int {{r}}, int {{best}}",
          promptTpl: "Insert {{s}}[{{r}}] into seen and update {{best}} = max({{best}}, {{r}} - {{l}} + 1) (one line).",
          chunkTpls: ["seen.insert({{s}}[{{r}}]); ", "{{best}} = max({{best}}, {{r}} - {{l}} + 1);"]
        },
        {
          id: "swfm-last-store-best",
          subtopicId: "sw-freq-map",
          tier: 3,
          bundlePool: "SW_BUNDLES",
          givenTpl: "unordered_map<char, int> last, string {{s}}, int {{l}}, int {{r}}, int {{best}}",
          promptTpl: "Record last[{{s}}[{{r}}]] = {{r}} and update {{best}} = max({{best}}, {{r}} - {{l}} + 1) (one line).",
          chunkTpls: ["last[{{s}}[{{r}}]] = {{r}}; ", "{{best}} = max({{best}}, {{r}} - {{l}} + 1);"]
        }
      ]
    }
  ],
  bossTasks: {
    light: [
      {
        id: "boss-sw-light-1",
        topicId: "09_sliding_window",
        subtopicId: "sw-fixed",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> nums, int n, int k",
        promptTpl: "Fixed max window sum: init winSum = 0, best = INT_MIN; loop r in [0, n) adding nums[r], evicting nums[r - k] if r >= k, updating best if r >= k - 1.",
        chunkTpls: [
          "int winSum = 0, best = INT_MIN;\n",
          "for (int r = 0; r < n; r++) { winSum += nums[r];\n",
          "  if (r >= k) winSum -= nums[r - k]; if (r >= k - 1) best = max(best, winSum); }"
        ]
      },
      {
        id: "boss-sw-light-2",
        topicId: "09_sliding_window",
        subtopicId: "sw-freq-map",
        isBoss: true,
        tier: 2,
        givenTpl: "unordered_map<char, int> freq, string s, int l, int k",
        promptTpl: "Shrink map window while (int)freq.size() > k: decrement freq[s[l]], erase s[l] if 0, then increment l.",
        chunkTpls: [
          "while ((int)freq.size() > k) {\n",
          "  if (--freq[s[l]] == 0) freq.erase(s[l]);\n",
          "  l++; }"
        ]
      },
      {
        id: "boss-sw-light-3",
        topicId: "09_sliding_window",
        subtopicId: "sw-freq-array",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> win, vector<int> need, string s, int r, int k",
        promptTpl: "Update anagram window at r: increment win[s[r] - 'a'], decrement win[s[r - k] - 'a'] if r >= k, return true if win == need.",
        chunkTpls: [
          "win[s[r] - 'a']++;\n",
          "if (r >= k) win[s[r - k] - 'a']--;\n",
          "if (win == need) return true;"
        ]
      },
      {
        id: "boss-sw-light-4",
        topicId: "09_sliding_window",
        subtopicId: "sw-variable",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> nums, int l, int r, int winSum, int target, int best",
        promptTpl: "Shrink min-length window while winSum >= target, updating best with min(best, r - l + 1) and subtracting nums[l++] from winSum.",
        chunkTpls: [
          "while (winSum >= target) {\n",
          "  best = min(best, r - l + 1); winSum -= nums[l++];\n",
          "}"
        ]
      }
    ],
    hard: [
      {
        id: "boss-sw-hard-1",
        topicId: "09_sliding_window",
        subtopicId: "sw-variable",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums (positive), int n, int target",
        promptTpl: "Min Size Subarray Sum >= target: init l = 0, winSum = 0, best = INT_MAX; expand r in [0, n), shrink while winSum >= target updating best; return best == INT_MAX ? 0 : best.",
        chunkTpls: [
          "int l = 0, winSum = 0, best = INT_MAX;\n",
          "for (int r = 0; r < n; r++) {\n",
          "  winSum += nums[r];\n",
          "  while (winSum >= target) {\n",
          "    best = min(best, r - l + 1); winSum -= nums[l++];\n",
          "  }\n",
          "} return best == INT_MAX ? 0 : best;"
        ]
      },
      {
        id: "boss-sw-hard-2",
        topicId: "09_sliding_window",
        subtopicId: "sw-freq-map",
        isBoss: true,
        tier: 3,
        givenTpl: "string s (length n), int n",
        promptTpl: "Longest substring without repeating chars: use unordered_set<char> seen, init l = 0, best = 0; loop r in [0, n) erasing seen[s[l++]] while s[r] is in seen, insert s[r], update best; return best.",
        chunkTpls: [
          "unordered_set<char> seen;\n",
          "int l = 0, best = 0;\n",
          "for (int r = 0; r < n; r++) {\n",
          "  while (seen.count(s[r])) seen.erase(s[l++]);\n",
          "  seen.insert(s[r]);\n",
          "  best = max(best, r - l + 1);\n",
          "} return best;"
        ]
      },
      {
        id: "boss-sw-hard-3",
        topicId: "09_sliding_window",
        subtopicId: "sw-freq-array",
        isBoss: true,
        tier: 3,
        givenTpl: "string s, string p, int n (= s.size()), int k (= p.size())",
        promptTpl: "Find All Anagrams: declare vector<int> need(26, 0), win(26, 0), res; seed need from p; loop r in [0, n) adding s[r], evicting s[r - k] if r >= k, pushing r - k + 1 if win == need.",
        chunkTpls: [
          "vector<int> need(26, 0), win(26, 0), res;\n",
          "for (char c : p) need[c - 'a']++;\n",
          "for (int r = 0; r < n; r++) {\n",
          "  win[s[r] - 'a']++;\n",
          "  if (r >= k) win[s[r - k] - 'a']--;\n",
          "  if (win == need) res.push_back(r - k + 1);\n",
          "}"
        ]
      },
      {
        id: "boss-sw-hard-4",
        topicId: "09_sliding_window",
        subtopicId: "sw-freq-map",
        isBoss: true,
        tier: 3,
        givenTpl: "string s (length n), int n, int k",
        promptTpl: "Longest substring with at most k distinct chars: declare unordered_map<char, int> freq, int l = 0, best = 0; loop r in [0, n) adding s[r], shrinking while (int)freq.size() > k (erase if 0), updating best.",
        chunkTpls: [
          "unordered_map<char, int> freq;\n",
          "int l = 0, best = 0;\n",
          "for (int r = 0; r < n; r++) {\n",
          "  freq[s[r]]++;\n",
          "  while ((int)freq.size() > k) { if (--freq[s[l]] == 0) freq.erase(s[l]); l++; }\n",
          "  best = max(best, r - l + 1);\n",
          "} return best;"
        ]
      }
    ]
  }
};
