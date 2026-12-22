// Topic 6: Hashing (Band 1 — Foundations)
// 4 subtopics x 9 blueprints (3 T1 / 3 T2 / 3 T3), 4 Light Bosses (2-3 lines), 4 Hard Bosses (5-7 lines)

export const TOPIC_06_HASHING = {
  id: "06_hashing",
  codeId: "cpp-hashing",
  title: "Hashing & Maps",
  shortTitle: "Hashing",
  band: 1,
  order: 4,
  subtopics: [
    {
      id: "hash-map-ops",
      topicId: "06_hashing",
      title: "unordered_map Ops",
      flashcards: [
        {
          title: "Declare & Set",
          blueprintIds: ["hm-decl", "hm-insert-kv"],
          rows: [
            { code: "unordered_map<int, int> mp;", note: "O(1) avg map" },
            { code: "mp[k] = v;", note: "insert / update" }
          ],
          gotchas: ["Keys are unordered with average O(1) lookup"]
        },
        {
          title: "Erase Key",
          blueprintIds: ["hm-erase"],
          rows: [{ code: "mp.erase(k);", note: "remove key" }],
          gotchas: ["Safe to call even if key is absent"]
        },
        {
          title: "Safe Lookup",
          blueprintIds: ["hm-count-if", "hm-read-or-zero"],
          rows: [{ code: "if (mp.count(k))", note: "no auto-insert" }],
          gotchas: ["Reading mp[k] inserts default 0 if missing"]
        },
        {
          title: "Loop by Ref",
          blueprintIds: ["hm-loop-auto-ref"],
          rows: [{ code: "for (const auto& p : mp)", note: "p.first / p.second" }],
          gotchas: ["Avoid copying entries on each iteration"]
        },
        {
          title: "Find & Iterator Guard",
          blueprintIds: ["hm-find-guard", "hm-it-lookup"],
          rows: [{ code: "auto it = mp.find(k); if (it != mp.end())", note: "single lookup" }],
          gotchas: ["find() avoids hashing the key twice"]
        },
        {
          title: "Structured Binding",
          blueprintIds: ["hm-loop-bind"],
          rows: [{ code: "for (const auto& [k, v] : mp)", note: "C++17 unpack" }],
          gotchas: ["Use const auto& so keys stay immutable"]
        }
      ],
      blueprints: [
        {
          id: "hm-decl",
          subtopicId: "hash-map-ops",
          tier: 1,
          bundlePool: "HASH_BUNDLES",
          givenTpl: "",
          promptTpl: "Declare an empty unordered_map<{{kt}}, {{vt}}> named {{mp}}.",
          chunkTpls: ["unordered_map<{{kt}}, {{vt}}> ", "{{mp}};"]
        },
        {
          id: "hm-insert-kv",
          subtopicId: "hash-map-ops",
          tier: 1,
          bundlePool: "HASH_BUNDLES",
          givenTpl: "unordered_map<{{kt}}, {{vt}}> {{mp}}, {{kt}} {{k}}, {{vt}} {{v}}",
          promptTpl: "Assign {{v}} to key {{k}} in map {{mp}} (use bracket indexing).",
          chunkTpls: ["{{mp}}[{{k}}] = ", "{{v}};"]
        },
        {
          id: "hm-erase",
          subtopicId: "hash-map-ops",
          tier: 1,
          bundlePool: "HASH_BUNDLES",
          givenTpl: "unordered_map<{{kt}}, {{vt}}> {{mp}}, {{kt}} {{k}}",
          promptTpl: "Remove key {{k}} from map {{mp}} (use .erase()).",
          chunkTpls: ["{{mp}}.erase(", "{{k}});"]
        },
        {
          id: "hm-count-if",
          subtopicId: "hash-map-ops",
          tier: 2,
          bundlePool: "HASH_BUNDLES",
          givenTpl: "unordered_map<{{kt}}, {{vt}}> {{mp}}, {{kt}} {{k}}",
          promptTpl: "Write the if header checking whether key {{k}} exists in {{mp}} (use .count()).",
          chunkTpls: ["if ({{mp}}.count(", "{{k}}))"],
          chunkAltsTpls: [["if ({{mp}}.contains("], null]
        },
        {
          id: "hm-loop-auto-ref",
          subtopicId: "hash-map-ops",
          tier: 2,
          pool: { mp: ["mp", "freq", "cnt", "pos"] },
          givenTpl: "unordered_map<int, int> {{mp}}",
          promptTpl: "Write a range-for header over {{mp}} using const auto& p (no structured binding).",
          chunkTpls: ["for (const auto& p : ", "{{mp}})"]
        },
        {
          id: "hm-read-or-zero",
          subtopicId: "hash-map-ops",
          tier: 2,
          pool: { mp: ["mp", "freq", "pos"], k: ["k", "x", "key"], out: ["val", "res"] },
          givenTpl: "unordered_map<int, int> {{mp}}, int {{k}}",
          promptTpl: "Declare int {{out}} equal to {{mp}}[{{k}}] if {{mp}}.count({{k}}) is true, else -1 (use ternary).",
          chunkTpls: ["int {{out}} = {{mp}}.count({{k}}) ? ", "{{mp}}[{{k}}] : -1;"]
        },
        {
          id: "hm-find-guard",
          subtopicId: "hash-map-ops",
          tier: 3,
          bundlePool: "HASH_BUNDLES",
          flipPool: "EXIST_FLIPS",
          givenTpl: "unordered_map<{{kt}}, {{vt}}> {{mp}}, {{kt}} {{k}}",
          promptTpl: "Write the if header checking if key {{k}} {{stateWord}} map {{mp}} (use .find() and .end()).",
          chunkTpls: ["if ({{mp}}.find({{k}}) ", "{{op}} ", "{{mp}}.end())"]
        },
        {
          id: "hm-loop-bind",
          subtopicId: "hash-map-ops",
          tier: 3,
          pool: { mp: ["mp", "freq", "cnt"], k: ["k", "key"], v: ["v", "cnt"] },
          givenTpl: "unordered_map<int, int> {{mp}}",
          promptTpl: "Write a range-for header unpacking each entry of {{mp}} as const auto& [{{k}}, {{v}}].",
          chunkTpls: ["for (const auto& ", "[{{k}}, {{v}}] : ", "{{mp}})"]
        },
        {
          id: "hm-it-lookup",
          subtopicId: "hash-map-ops",
          tier: 3,
          pool: { mp: ["mp", "pos", "cache"], k: ["key", "x"] },
          givenTpl: "unordered_map<int, int> {{mp}}, int {{k}}",
          promptTpl: "Declare auto it = {{mp}}.find({{k}}); and return it->second if it != {{mp}}.end() (single line).",
          chunkTpls: ["auto it = {{mp}}.find({{k}}); ", "if (it != {{mp}}.end()) ", "return it->second;"]
        }
      ]
    },
    {
      id: "hash-set-dedup",
      topicId: "06_hashing",
      title: "unordered_set & Dedup",
      flashcards: [
        {
          title: "Declare & Insert",
          blueprintIds: ["hs-decl", "hs-insert"],
          rows: [
            { code: "unordered_set<int> st;", note: "unique · O(1)" },
            { code: "st.insert(x);", note: "add element" }
          ],
          gotchas: ["Duplicates are ignored automatically"]
        },
        {
          title: "Check Seen",
          blueprintIds: ["hs-count-ret"],
          rows: [{ code: "if (st.count(x)) return true;", note: "O(1) avg" }],
          gotchas: ["Returns 0 or 1 in O(1) average time"]
        },
        {
          title: "One-Line Dedup",
          blueprintIds: ["hs-init-vec", "hs-size-dup"],
          rows: [{ code: "unordered_set<int> st(a.begin(), a.end());", note: "from iterators" }],
          gotchas: ["st.size() < a.size() means duplicates exist"]
        },
        {
          title: "Insert Return Pair",
          blueprintIds: ["hs-insert-check"],
          rows: [{ code: "if (!st.insert(x).second) return true;", note: "already present" }],
          gotchas: [".second is false if x was already in set"]
        },
        {
          title: "Consecutive Sequence",
          blueprintIds: ["hs-consec-start", "hs-consec-while"],
          rows: [
            { code: "if (st.count(x - 1)) continue;", note: "only start roots" },
            { code: "while (st.count(cur + 1)) cur++;", note: "grow streak" }
          ],
          gotchas: ["Only start counting when x - 1 is absent"]
        },
        {
          title: "Erase on Match",
          blueprintIds: ["hs-intersect-push"],
          rows: [{ code: "if (st.count(x)) { res.push_back(x); st.erase(x); }", note: "unique intersect" }],
          gotchas: ["Erasing prevents pushing duplicates to res"]
        }
      ],
      blueprints: [
        {
          id: "hs-decl",
          subtopicId: "hash-set-dedup",
          tier: 1,
          pool: { st: ["seen", "vis", "used", "st"], t: ["int", "string"] },
          givenTpl: "",
          promptTpl: "Declare an empty unordered_set<{{t}}> named {{st}}.",
          chunkTpls: ["unordered_set<{{t}}> ", "{{st}};"]
        },
        {
          id: "hs-insert",
          subtopicId: "hash-set-dedup",
          tier: 1,
          pool: { st: ["seen", "vis", "used"], x: ["x", "val", "num"] },
          givenTpl: "unordered_set<int> {{st}}, int {{x}}",
          promptTpl: "Insert {{x}} into unordered_set {{st}} (use .insert()).",
          chunkTpls: ["{{st}}.insert(", "{{x}});"]
        },
        {
          id: "hs-count-ret",
          subtopicId: "hash-set-dedup",
          tier: 1,
          pool: { st: ["seen", "vis", "used"], x: ["x", "val", "num"] },
          givenTpl: "unordered_set<int> {{st}}, int {{x}}",
          promptTpl: "Return true if {{x}} already exists in {{st}} (use .count()).",
          chunkTpls: ["if ({{st}}.count({{x}})) ", "return true;"],
          chunkAltsTpls: [["if ({{st}}.contains({{x}})) "], null]
        },
        {
          id: "hs-init-vec",
          subtopicId: "hash-set-dedup",
          tier: 2,
          pool: { st: ["seen", "st", "uniq"], a: ["nums", "arr", "a"] },
          givenTpl: "vector<int> {{a}}",
          promptTpl: "Declare unordered_set<int> {{st}} initialized from the full range of {{a}} (use begin()/end()).",
          chunkTpls: ["unordered_set<int> {{st}}", "({{a}}.begin(), ", "{{a}}.end());"]
        },
        {
          id: "hs-insert-check",
          subtopicId: "hash-set-dedup",
          tier: 2,
          pool: { st: ["seen", "vis"], x: ["x", "val"] },
          givenTpl: "unordered_set<int> {{st}}, int {{x}}",
          promptTpl: "Return true if inserting {{x}} into {{st}} fails because it was already present (use !{{st}}.insert({{x}}).second).",
          chunkTpls: ["if (!{{st}}.insert({{x}}).second) ", "return true;"]
        },
        {
          id: "hs-size-dup",
          subtopicId: "hash-set-dedup",
          tier: 2,
          pool: { st: ["seen", "uniq"], a: ["nums", "arr"] },
          givenTpl: "unordered_set<int> {{st}}, vector<int> {{a}}",
          promptTpl: "Return true if {{st}} has fewer elements than {{a}} (meaning duplicates exist, use .size()).",
          chunkTpls: ["return {{st}}.size() < ", "{{a}}.size();"]
        },
        {
          id: "hs-consec-start",
          subtopicId: "hash-set-dedup",
          tier: 3,
          pool: { st: ["st", "seen"], x: ["x", "num"] },
          givenTpl: "unordered_set<int> {{st}}, int {{x}}",
          promptTpl: "In Longest Consecutive Sequence, skip {{x}} if {{x}} - 1 exists in {{st}} (use .count() and continue).",
          chunkTpls: ["if ({{st}}.count({{x}} - 1)) ", "continue;"],
          chunkAltsTpls: [["if ({{st}}.contains({{x}} - 1)) "], null]
        },
        {
          id: "hs-consec-while",
          subtopicId: "hash-set-dedup",
          tier: 3,
          pool: { st: ["st", "seen"], cur: ["cur", "y"] },
          givenTpl: "unordered_set<int> {{st}}, int {{cur}}",
          promptTpl: "Write the while loop incrementing {{cur}} as long as {{cur}} + 1 exists in {{st}} (use .count()).",
          chunkTpls: ["while ({{st}}.count({{cur}} + 1)) ", "{{cur}}++;"],
          chunkAltsTpls: [["while ({{st}}.contains({{cur}} + 1)) "], null]
        },
        {
          id: "hs-intersect-push",
          subtopicId: "hash-set-dedup",
          tier: 3,
          pool: { st: ["seen", "st"], res: ["res", "ans"], x: ["x", "num"] },
          givenTpl: "unordered_set<int> {{st}}, vector<int> {{res}}, int {{x}}",
          promptTpl: "If {{x}} is in {{st}} (use .count()), push {{x}} to {{res}} and erase {{x}} from {{st}} inside braces.",
          chunkTpls: ["if ({{st}}.count({{x}})) ", "{ {{res}}.push_back({{x}}); ", "{{st}}.erase({{x}}); }"]
        }
      ]
    },
    {
      id: "hash-freq-count",
      topicId: "06_hashing",
      title: "Frequency Counting",
      flashcards: [
        {
          title: "Count Occurrences",
          blueprintIds: ["hf-inc", "hf-dec", "hf-loop-count"],
          rows: [
            { code: "for (int x : a) mp[x]++;", note: "build · O(n)" },
            { code: "mp[x]--;", note: "decrement" }
          ],
          gotchas: ["mp[x] auto-initializes missing keys to 0"]
        },
        {
          title: "Erase Zero Count",
          blueprintIds: ["hf-dec-erase"],
          rows: [{ code: "if (--mp[x] == 0) mp.erase(x);", note: "exact distincts" }],
          gotchas: ["mp.size() then equals active unique count"]
        },
        {
          title: "Majority Check",
          blueprintIds: ["hf-majority-check"],
          rows: [{ code: "if (++mp[x] > n / 2) return x;", note: "early return" }],
          gotchas: ["Pre-increment ++mp[x] checks the updated count"]
        },
        {
          title: "Scan Max Freq",
          blueprintIds: ["hf-max-freq"],
          rows: [{ code: "for (const auto& p : mp) best = max(best, p.second);", note: "p.second = count" }],
          gotchas: ["Use const auto& to avoid copying pairs"]
        },
        {
          title: "Group Anagrams",
          blueprintIds: ["hf-group-anagram"],
          rows: [{ code: "string key = s; sort(key.begin(), key.end()); mp[key].push_back(s);", note: "sorted key" }],
          gotchas: ["All anagrams share the exact same sorted key"]
        },
        {
          title: "Collect & Bucket",
          blueprintIds: ["hf-collect-k", "hf-bucket-fill"],
          rows: [
            { code: "for (const auto& [val, c] : mp)", note: "C++17 unpack" },
            { code: "  buckets[c].push_back(val);", note: "group by freq" }
          ],
          gotchas: ["Bucket index c ranges from 0 to n"]
        }
      ],
      blueprints: [
        {
          id: "hf-inc",
          subtopicId: "hash-freq-count",
          tier: 1,
          pool: { mp: ["freq", "cnt", "mp"], x: ["x", "val", "a[i]"] },
          givenTpl: "unordered_map<int, int> {{mp}}, int {{x}}",
          promptTpl: "Increment the frequency count of {{x}} in map {{mp}} (use ++).",
          chunkTpls: ["{{mp}}[{{x}}]++;"]
        },
        {
          id: "hf-dec",
          subtopicId: "hash-freq-count",
          tier: 1,
          pool: { mp: ["freq", "cnt", "mp"], x: ["x", "val", "c"] },
          givenTpl: "unordered_map<int, int> {{mp}}, int {{x}}",
          promptTpl: "Decrement the frequency count of {{x}} in map {{mp}} (use --).",
          chunkTpls: ["{{mp}}[{{x}}]--;"]
        },
        {
          id: "hf-loop-count",
          subtopicId: "hash-freq-count",
          tier: 1,
          pool: { mp: ["freq", "cnt", "mp"], a: ["nums", "arr", "a"] },
          givenTpl: "unordered_map<int, int> {{mp}}, vector<int> {{a}}",
          promptTpl: "Loop int x over {{a}} incrementing {{mp}}[x] (single line).",
          chunkTpls: ["for (int x : {{a}}) ", "{{mp}}[x]++;"]
        },
        {
          id: "hf-dec-erase",
          subtopicId: "hash-freq-count",
          tier: 2,
          pool: { mp: ["freq", "cnt", "mp"], x: ["x", "k", "c"] },
          givenTpl: "unordered_map<int, int> {{mp}}, int {{x}}",
          promptTpl: "Decrement {{mp}}[{{x}}] and erase key {{x}} from {{mp}} if its count reaches 0 (use --{{mp}}[{{x}}] == 0).",
          chunkTpls: ["if (--{{mp}}[{{x}}] == 0) ", "{{mp}}.erase({{x}});"]
        },
        {
          id: "hf-majority-check",
          subtopicId: "hash-freq-count",
          tier: 2,
          pool: { mp: ["freq", "cnt"], x: ["x", "val"], n: ["n", "sz"] },
          givenTpl: "unordered_map<int, int> {{mp}}, int {{x}}, int {{n}}",
          promptTpl: "Increment {{mp}}[{{x}}] and return {{x}} if its new count exceeds {{n}} / 2 (use ++{{mp}}[{{x}}] > {{n}} / 2).",
          chunkTpls: ["if (++{{mp}}[{{x}}] > {{n}} / 2) ", "return {{x}};"]
        },
        {
          id: "hf-max-freq",
          subtopicId: "hash-freq-count",
          tier: 2,
          pool: { mp: ["freq", "cnt"], best: ["best", "maxFreq"] },
          givenTpl: "unordered_map<int, int> {{mp}}, int {{best}}",
          promptTpl: "Loop const auto& p over {{mp}} updating {{best}} = max({{best}}, p.second) (use auto&, no structured binding).",
          chunkTpls: ["for (const auto& p : {{mp}}) ", "{{best}} = max({{best}}, p.second);"]
        },
        {
          id: "hf-group-anagram",
          subtopicId: "hash-freq-count",
          tier: 3,
          pool: { mp: ["groups", "mp"], s: ["w", "s"] },
          givenTpl: "unordered_map<string, vector<string>> {{mp}}, string {{s}}",
          promptTpl: "Copy {{s}} into string key, sort key ascending, and append {{s}} to {{mp}}[key] (use push_back on one line).",
          chunkTpls: ["string key = {{s}}; ", "sort(key.begin(), key.end()); ", "{{mp}}[key].push_back({{s}});"]
        },
        {
          id: "hf-collect-k",
          subtopicId: "hash-freq-count",
          tier: 3,
          pool: { mp: ["freq", "cnt"], res: ["res", "ans"], k: ["k", "K"] },
          givenTpl: "unordered_map<int, int> {{mp}}, vector<int> {{res}}, int {{k}}",
          promptTpl: "Loop const auto& [val, c] over {{mp}} pushing val to {{res}} whenever c >= {{k}} (use structured binding).",
          chunkTpls: ["for (const auto& [val, c] : {{mp}}) ", "if (c >= {{k}}) ", "{{res}}.push_back(val);"]
        },
        {
          id: "hf-bucket-fill",
          subtopicId: "hash-freq-count",
          tier: 3,
          pool: { mp: ["freq", "cnt"], buckets: ["buckets", "b"] },
          givenTpl: "unordered_map<int, int> {{mp}}, vector<vector<int>> {{buckets}} (size n + 1)",
          promptTpl: "Loop const auto& [val, c] over {{mp}} pushing val into {{buckets}}[c] (use push_back).",
          chunkTpls: ["for (const auto& [val, c] : {{mp}}) ", "{{buckets}}[c].push_back(val);"]
        }
      ]
    },
    {
      id: "hash-complement-prefix",
      topicId: "06_hashing",
      title: "Complement & Prefix Maps",
      flashcards: [
        {
          title: "Compute Complement",
          blueprintIds: ["hc-need"],
          rows: [{ code: "int need = t - x;", note: "target pair" }],
          gotchas: ["Check need in map BEFORE inserting current x"]
        },
        {
          title: "Seed Prefix Map",
          blueprintIds: ["hc-seed-pref"],
          rows: [{ code: "mp[0] = 1;", note: "empty prefix" }],
          gotchas: ["Counts subarrays starting right at index 0"]
        },
        {
          title: "Store Index",
          blueprintIds: ["hc-store-idx", "hc-keep-first-idx"],
          rows: [{ code: "mp[a[i]] = i;", note: "save position" }],
          gotchas: ["For longest subarray, store index only if absent"]
        },
        {
          title: "Two-Sum Check",
          blueprintIds: ["hc-twosum-check", "hc-twosum-body"],
          rows: [
            { code: "int need = t - a[i];", note: "complement" },
            { code: "if (mp.count(need)) return {mp[need], i};", note: "hit · O(1)" }
          ],
          gotchas: ["Insert mp[a[i]] = i AFTER checking need"]
        },
        {
          title: "Subarray Sum = K",
          blueprintIds: ["hc-subsum-add", "hc-subsum-step"],
          rows: [{ code: "if (mp.count(s - k)) cnt += mp[s - k];", note: "count matches" }],
          gotchas: ["Increment mp[s]++ AFTER adding to cnt"]
        },
        {
          title: "Longest Subarray K",
          blueprintIds: ["hc-longest-k"],
          rows: [{ code: "if (mp.count(s - k)) ans = max(ans, i - mp[s - k]);", note: "keep earliest" }],
          gotchas: ["Store mp[s] = i only when s is not yet in mp"]
        }
      ],
      blueprints: [
        {
          id: "hc-need",
          subtopicId: "hash-complement-prefix",
          tier: 1,
          pool: { need: ["need", "comp"], t: ["target", "k"], x: ["nums[i]", "x"] },
          givenTpl: "int {{t}}, int {{x}}",
          promptTpl: "Declare int {{need}} as the complement {{t}} - {{x}}.",
          chunkTpls: ["int {{need}} = ", "{{t}} - {{x}};"]
        },
        {
          id: "hc-seed-pref",
          subtopicId: "hash-complement-prefix",
          tier: 1,
          pool: { mp: ["mp", "prefCnt", "seen"] },
          givenTpl: "unordered_map<int, int> {{mp}}",
          promptTpl: "Seed empty prefix sum 0 with count 1 in map {{mp}} (for Subarray Sum = K).",
          chunkTpls: ["{{mp}}[0] = ", "1;"]
        },
        {
          id: "hc-store-idx",
          subtopicId: "hash-complement-prefix",
          tier: 1,
          pool: { mp: ["mp", "pos", "idxMap"], a: ["nums", "a"] },
          givenTpl: "unordered_map<int, int> {{mp}}, vector<int> {{a}}, int i",
          promptTpl: "Store index i for value {{a}}[i] in map {{mp}}.",
          chunkTpls: ["{{mp}}[{{a}}[i]] = ", "i;"]
        },
        {
          id: "hc-twosum-check",
          subtopicId: "hash-complement-prefix",
          tier: 2,
          pool: { mp: ["mp", "pos"], need: ["need", "comp"] },
          givenTpl: "unordered_map<int, int> {{mp}}, int {{need}}, int i",
          promptTpl: "If {{need}} is in {{mp}} (use .count()), return {{{mp}}[{{need}}], i} (single line).",
          chunkTpls: ["if ({{mp}}.count({{need}})) ", "return {{{mp}}[{{need}}], i};"]
        },
        {
          id: "hc-subsum-add",
          subtopicId: "hash-complement-prefix",
          tier: 2,
          pool: { mp: ["mp", "prefCnt"], cnt: ["cnt", "ans"], sum: ["sum", "pref"], k: ["k", "target"] },
          givenTpl: "unordered_map<int, int> {{mp}}, int {{cnt}}, int {{sum}}, int {{k}}",
          promptTpl: "If ({{sum}} - {{k}}) exists in {{mp}} (use .count()), add {{mp}}[{{sum}} - {{k}}] to {{cnt}}.",
          chunkTpls: ["if ({{mp}}.count({{sum}} - {{k}})) ", "{{cnt}} += {{mp}}[{{sum}} - {{k}}];"]
        },
        {
          id: "hc-keep-first-idx",
          subtopicId: "hash-complement-prefix",
          tier: 2,
          pool: { mp: ["mp", "firstPos"], sum: ["sum", "pref"] },
          givenTpl: "unordered_map<int, int> {{mp}}, int {{sum}}, int i",
          promptTpl: "Only record index i for prefix {{sum}} if {{sum}} is not already in {{mp}} (use !{{mp}}.count()).",
          chunkTpls: ["if (!{{mp}}.count({{sum}})) ", "{{mp}}[{{sum}}] = i;"]
        },
        {
          id: "hc-subsum-step",
          subtopicId: "hash-complement-prefix",
          tier: 3,
          pool: { mp: ["mp", "prefCnt"], ans: ["ans", "cnt"], s: ["sum", "pref"], k: ["k", "target"], x: ["x", "nums[i]"] },
          givenTpl: "unordered_map<int, int> {{mp}}, int {{ans}}, int {{s}}, int {{k}}, int {{x}}",
          promptTpl: "Add {{x}} to {{s}}, add {{mp}}[{{s}} - {{k}}] to {{ans}} if present (use .count()), then increment {{mp}}[{{s}}].",
          chunkTpls: ["{{s}} += {{x}}; ", "if ({{mp}}.count({{s}} - {{k}})) {{ans}} += {{mp}}[{{s}} - {{k}}]; ", "{{mp}}[{{s}}]++;"]
        },
        {
          id: "hc-longest-k",
          subtopicId: "hash-complement-prefix",
          tier: 3,
          pool: { mp: ["mp", "pos"], ans: ["ans", "best"], s: ["sum", "pref"], k: ["k", "target"] },
          givenTpl: "unordered_map<int, int> {{mp}}, int {{ans}}, int {{s}}, int {{k}}, int i",
          promptTpl: "If ({{s}} - {{k}}) exists in {{mp}} (use .count()), update {{ans}} = max({{ans}}, i - {{mp}}[{{s}} - {{k}}]).",
          chunkTpls: ["if ({{mp}}.count({{s}} - {{k}})) ", "{{ans}} = max({{ans}}, ", "i - {{mp}}[{{s}} - {{k}}]);"]
        },
        {
          id: "hc-twosum-body",
          subtopicId: "hash-complement-prefix",
          tier: 3,
          pool: { mp: ["mp", "pos"], a: ["nums", "a"], t: ["target", "k"] },
          givenTpl: "unordered_map<int, int> {{mp}}, vector<int> {{a}}, int {{t}}, int i",
          promptTpl: "Declare int need = {{t}} - {{a}}[i], return {{{mp}}[need], i} if {{mp}}.count(need), then set {{mp}}[{{a}}[i]] = i.",
          chunkTpls: ["int need = {{t}} - {{a}}[i]; ", "if ({{mp}}.count(need)) return {{{mp}}[need], i}; ", "{{mp}}[{{a}}[i]] = i;"]
        }
      ]
    }
  ],
  bossTasks: {
    light: [
      {
        id: "boss-hash-light-1",
        topicId: "06_hashing",
        subtopicId: "hash-set-dedup",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> nums",
        promptTpl: "Contains Duplicate: declare unordered_set<int> seen, loop int x over nums returning true if seen.count(x) else inserting x, then return false.",
        chunkTpls: [
          "unordered_set<int> seen;\n",
          "for (int x : nums) { if (seen.count(x)) return true; seen.insert(x); }\n",
          "return false;"
        ]
      },
      {
        id: "boss-hash-light-2",
        topicId: "06_hashing",
        subtopicId: "hash-freq-count",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> nums, int n",
        promptTpl: "Majority element: declare unordered_map<int, int> freq; loop int x over nums returning x if ++freq[x] > n / 2; return -1.",
        chunkTpls: [
          "unordered_map<int, int> freq;\n",
          "for (int x : nums) if (++freq[x] > n / 2) return x;\n",
          "return -1;"
        ]
      },
      {
        id: "boss-hash-light-3",
        topicId: "06_hashing",
        subtopicId: "hash-complement-prefix",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> nums, int target, int n",
        promptTpl: "Build index lookup for Two Sum: declare unordered_map<int, int> mp, loop i in [0, n) storing mp[nums[i]] = i.",
        chunkTpls: [
          "unordered_map<int, int> mp;\n",
          "for (int i = 0; i < n; i++) mp[nums[i]] = i;"
        ]
      },
      {
        id: "boss-hash-light-4",
        topicId: "06_hashing",
        subtopicId: "hash-map-ops",
        isBoss: true,
        tier: 2,
        givenTpl: "unordered_map<int, int> freq",
        promptTpl: "Declare int best = 0, then loop const auto& p over freq updating best = max(best, p.second) (use auto& p, no structured binding).",
        chunkTpls: [
          "int best = 0;\n",
          "for (const auto& p : freq) best = max(best, p.second);"
        ]
      }
    ],
    hard: [
      {
        id: "boss-hash-hard-1",
        topicId: "06_hashing",
        subtopicId: "hash-complement-prefix",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums, int target, int n",
        promptTpl: "Write Two Sum returning indices: declare unordered_map<int, int> mp; loop i from 0 to n - 1 checking need = target - nums[i] via .count() before storing mp[nums[i]] = i; return {}.",
        chunkTpls: [
          "unordered_map<int, int> mp;\n",
          "for (int i = 0; i < n; i++) {\n",
          "  int need = target - nums[i];\n",
          "  if (mp.count(need)) return {mp[need], i};\n",
          "  mp[nums[i]] = i;\n",
          "}\n",
          "return {};"
        ]
      },
      {
        id: "boss-hash-hard-2",
        topicId: "06_hashing",
        subtopicId: "hash-complement-prefix",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums, int k",
        promptTpl: "Subarray Sum Equals K: declare unordered_map<int, int> mp; set mp[0] = 1; init sum = 0, ans = 0; loop int x over nums updating sum, ans (use .count()), and mp[sum]++; return ans.",
        chunkTpls: [
          "unordered_map<int, int> mp;\n",
          "mp[0] = 1;\n",
          "int sum = 0, ans = 0;\n",
          "for (int x : nums) {\n",
          "  sum += x; if (mp.count(sum - k)) ans += mp[sum - k];\n",
          "  mp[sum]++;\n",
          "} return ans;"
        ]
      },
      {
        id: "boss-hash-hard-3",
        topicId: "06_hashing",
        subtopicId: "hash-set-dedup",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums",
        promptTpl: "Longest Consecutive Sequence: build unordered_set<int> st from nums; init best = 0; for each int x in st skip if st.count(x - 1), count cur upward while st.count(cur + 1), update best, return best.",
        chunkTpls: [
          "unordered_set<int> st(nums.begin(), nums.end());\n",
          "int best = 0;\n",
          "for (int x : st) {\n",
          "  if (st.count(x - 1)) continue;\n",
          "  int cur = x; while (st.count(cur + 1)) cur++;\n",
          "  best = max(best, cur - x + 1);\n",
          "} return best;"
        ]
      },
      {
        id: "boss-hash-hard-4",
        topicId: "06_hashing",
        subtopicId: "hash-freq-count",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<string> words",
        promptTpl: "Group Anagrams: declare unordered_map<string, vector<string>> mp; for each const string& w copy to key, sort key, push w to mp[key]; then collect every v via const auto& [k, v] into res.",
        chunkTpls: [
          "unordered_map<string, vector<string>> mp;\n",
          "for (const string& w : words) {\n",
          "  string key = w; sort(key.begin(), key.end());\n",
          "  mp[key].push_back(w);\n",
          "}\n",
          "vector<vector<string>> res;\n",
          "for (const auto& [k, v] : mp) res.push_back(v);"
        ]
      }
    ]
  }
};
