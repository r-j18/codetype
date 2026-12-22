// Topic 4: Hashing (Band 1 — Foundations)
// 5 subtopics, 20 blueprints, 4 boss tasks

export const TOPIC_04_HASHING = {
  id: "04_hashing",
  codeId: "cpp-hashing",
  title: "Hashing",
  shortTitle: "Hashing",
  band: 1,
  order: 4,
  subtopics: [
    {
      id: "hash-freq",
      topicId: "04_hashing",
      title: "Frequency Maps & Fixed Char Arrays",
      flashcard: {
        syntax: "unordered_map<int, int> freq; | array<int, 26> cnt{}; cnt[c - 'a']++;",
        gotcha: "unordered_map is O(1) avg (O(n) worst-case on hash collisions); for lowercase letters, int cnt[26] = {0} or array<int, 26> cnt{} beats maps in speed and memory.",
        useCase: "Character/element frequency counting, anagrams, majority elements, duplicate detection."
      },
      blueprints: [
        {
          id: "umap-decl",
          subtopicId: "hash-freq",
          tier: 1,
          pool: {
            k: ["int", "long long", "char", "string"],
            v: ["int", "long long"],
            name: ["mp", "freq", "cnt"]
          },
          promptTpl: "Declare an unordered_map {{name}} mapping {{k}} to {{v}}.",
          chunkTpls: ["unordered_map<{{k}}, {{v}}> ", "{{name}};"]
        },
        {
          id: "freq-inc-loop",
          subtopicId: "hash-freq",
          tier: 1,
          pool: [
            { key: "freq_nums", mp: "freq", arr: "nums", type: "int" },
            { key: "mp_nums",   mp: "mp",   arr: "nums", type: "int" },
            { key: "cnt_a",     mp: "cnt",  arr: "a",    type: "int" },
            { key: "freq_s",    mp: "freq", arr: "s",    type: "char" },
            { key: "mp_s",      mp: "mp",   arr: "s",    type: "char" },
            { key: "cnt_s",     mp: "cnt",  arr: "s",    type: "char" }
          ],
          promptTpl: "Write a one-line range-for loop counting frequencies of every element in {{arr}} inside {{mp}}.",
          chunkTpls: ["for ({{type}} x : {{arr}}) ", "{{mp}}[x]++;"]
        },
        {
          id: "char-arr-freq",
          subtopicId: "hash-freq",
          tier: 2,
          pool: [
            { key: "cnt_lo",  cnt: "cnt",  base: "'a'", caseWord: "lowercase" },
            { key: "cnt_up",  cnt: "cnt",  base: "'A'", caseWord: "uppercase" },
            { key: "freq_lo", cnt: "freq", base: "'a'", caseWord: "lowercase" },
            { key: "freq_up", cnt: "freq", base: "'A'", caseWord: "uppercase" }
          ],
          promptTpl: "Increment the frequency bucket in array {{cnt}} for {{caseWord}} character c.",
          chunkTpls: ["{{cnt}}[c - {{base}}]++;"]
        },
        {
          id: "umap-reserve",
          subtopicId: "hash-freq",
          tier: 3,
          pool: {
            mp: ["mp", "freq", "seen"],
            n: ["n", "nums.size()", "2 * n"]
          },
          promptTpl: "Pre-allocate buckets for {{n}} elements in unordered_map {{mp}} to avoid rehashing.",
          chunkTpls: ["{{mp}}.reserve(", "{{n}});"]
        }
      ]
    },
    {
      id: "hash-lookup",
      topicId: "04_hashing",
      title: "Safe Lookups & Two-Sum Idiom",
      flashcard: {
        syntax: "if (mp.find(k) != mp.end()) | if (mp.count(target - x))",
        gotcha: "Reading mp[k] on a missing key silently inserts {k, 0} into the map! Always use .find() or .count() before reading.",
        useCase: "Two Sum, checking seen values without mutating map size, cache lookups."
      },
      blueprints: [
        {
          id: "map-find-check",
          subtopicId: "hash-lookup",
          tier: 1,
          pool: { mp: ["mp", "freq", "pos"], k: ["k", "x", "key", "need"] },
          flipPool: "EXIST_FLIPS",
          promptTpl: "Write an if-header checking if key {{k}} {{stateWord}} map {{mp}} using find().",
          chunkTpls: ["if ({{mp}}.find({{k}}) ", "{{op}} ", "{{mp}}.end())"]
        },
        {
          id: "map-count-complement",
          subtopicId: "hash-lookup",
          tier: 1,
          pool: {
            mp: ["mp", "seen", "idx"],
            t: ["target", "k", "sum"],
            x: ["x", "nums[i]", "a[i]"]
          },
          promptTpl: "Check if complement ({{t}} - {{x}}) exists in map {{mp}} using count().",
          chunkTpls: ["if ({{mp}}.count(", "{{t}} - {{x}}))"]
        },
        {
          id: "map-init-if",
          subtopicId: "hash-lookup",
          tier: 2,
          pool: {
            mp: ["mp", "pos", "cache"],
            k: ["k", "need", "key"]
          },
          promptTpl: "Lookup {{k}} in {{mp}} once using C++17 if-initializer and check it exists.",
          chunkTpls: ["if (auto it = {{mp}}.find({{k}}); ", "it != {{mp}}.end())"]
        },
        {
          id: "twosum-return",
          subtopicId: "hash-lookup",
          tier: 3,
          pool: {
            mp: ["mp", "pos"],
            t: ["target", "k"],
            a: ["nums", "a"]
          },
          promptTpl: "If ({{t}} - {{a}}[i]) is in index map {{mp}}, return the index pair {mp[need], i}.",
          chunkTpls: ["if ({{mp}}.count({{t}} - {{a}}[i])) ", "return {{{mp}}[{{t}} - {{a}}[i]], i};"]
        }
      ]
    },
    {
      id: "hash-iter-erase",
      topicId: "04_hashing",
      title: "Map Iteration, Ordered Maps & Cleanup",
      flashcard: {
        syntax: "for (const auto& [k, v] : mp) | if (--mp[x] == 0) mp.erase(x);",
        gotcha: "In sliding window / frequency maps, decrementing to 0 still leaves the key in mp.size() — erase it when count hits 0! Ordered map keeps keys sorted (O(log n)).",
        useCase: "Tracking distinct elements in a window, iterating frequency pairs, sorted key lookups."
      },
      blueprints: [
        {
          id: "map-iter-binding",
          subtopicId: "hash-iter-erase",
          tier: 1,
          pool: [
            { key: "mp_kv",   mp: "mp",   k: "k",   v: "v" },
            { key: "freq_kv", mp: "freq", k: "k",   v: "v" },
            { key: "freq_vf", mp: "freq", k: "val", v: "f" },
            { key: "cnt_cc",  mp: "cnt",  k: "ch",  v: "count" }
          ],
          promptTpl: "Write a range-for header iterating over key {{k}} and value {{v}} of {{mp}} by const reference.",
          chunkTpls: ["for (const auto& [", "{{k}}, {{v}}] : ", "{{mp}})"]
        },
        {
          id: "map-dec-erase",
          subtopicId: "hash-iter-erase",
          tier: 2,
          pool: {
            mp: ["mp", "freq", "win"],
            x: ["x", "a[l]", "s[l]"]
          },
          promptTpl: "Decrement count of {{x}} in {{mp}} and erase the key immediately if its count drops to 0.",
          chunkTpls: ["if (--{{mp}}[{{x}}] == 0) ", "{{mp}}.erase({{x}});"]
        },
        {
          id: "omap-extreme-key",
          subtopicId: "hash-iter-erase",
          tier: 2,
          pool: [
            { key: "mp_min",  mp: "mp",      var: "k",   end: "begin",  word: "smallest" },
            { key: "mp_max",  mp: "mp",      var: "k",   end: "rbegin", word: "largest" },
            { key: "ord_min", mp: "ordered", var: "key", end: "begin",  word: "smallest" },
            { key: "ord_max", mp: "ordered", var: "key", end: "rbegin", word: "largest" }
          ],
          promptTpl: "Read the {{word}} key from non-empty ordered map {{mp}} into int {{var}}.",
          chunkTpls: ["int {{var}} = ", "{{mp}}.{{end}}()->first;"]
        },
        {
          id: "map-erase-while-iter",
          subtopicId: "hash-iter-erase",
          tier: 3,
          pool: { mp: ["mp", "freq"] },
          promptTpl: "Safely erase the element at iterator it from {{mp}} and advance it to the next valid entry.",
          chunkTpls: ["it = ", "{{mp}}.erase(it);"]
        }
      ]
    },
    {
      id: "hash-prefix-map",
      topicId: "04_hashing",
      title: "Prefix Sum & Prefix XOR + Map",
      flashcard: {
        syntax: "mp[0] = 1; ans += mp[sum - k]; | xr ^= x; ans += mp[xr ^ k];",
        gotcha: "Seed mp[0] = 1 for counting subarrays (so subarrays starting at index 0 count). For longest subarray, ONLY insert mp[sum] = i if sum is NOT already in mp (keep earliest index!).",
        useCase: "Count Subarrays with Sum K, Longest Subarray with Sum K (with negatives), Count Subarrays with XOR K."
      },
      blueprints: [
        {
          id: "prefmap-count-sum",
          subtopicId: "hash-prefix-map",
          tier: 1,
          pool: [
            { key: "mp_sum_k",     mp: "mp",   sum: "sum",  k: "k",      ans: "ans" },
            { key: "mp_pref_t",    mp: "mp",   sum: "pref", k: "target", ans: "cnt" },
            { key: "seen_sum_k",   mp: "seen", sum: "sum",  k: "k",      ans: "cnt" },
            { key: "seen_pref_t",  mp: "seen", sum: "pref", k: "target", ans: "ans" }
          ],
          promptTpl: "Add the number of prior prefixes matching ({{sum}} - {{k}}) from {{mp}} to {{ans}} (guarding existence).",
          chunkTpls: ["if ({{mp}}.count({{sum}} - {{k}})) ", "{{ans}} += {{mp}}[{{sum}} - {{k}}];"]
        },
        {
          id: "prefmap-count-xor",
          subtopicId: "hash-prefix-map",
          tier: 2,
          pool: [
            { key: "mp_xr_k",   mp: "mp",   xr: "xr", k: "k",      ans: "ans" },
            { key: "mp_px_t",   mp: "mp",   xr: "px", k: "target", ans: "cnt" },
            { key: "seen_xr_k", mp: "seen", xr: "xr", k: "k",      ans: "cnt" },
            { key: "seen_px_t", mp: "seen", xr: "px", k: "target", ans: "ans" }
          ],
          promptTpl: "Add the count of prior prefix XORs equal to ({{xr}} ^ {{k}}) from {{mp}} into {{ans}}.",
          chunkTpls: ["if ({{mp}}.count({{xr}} ^ {{k}})) ", "{{ans}} += {{mp}}[{{xr}} ^ {{k}}];"]
        },
        {
          id: "prefmap-first-idx",
          subtopicId: "hash-prefix-map",
          tier: 2,
          pool: {
            mp: ["mp", "firstPos"],
            sum: ["sum", "pref"],
            i: ["i", "idx"]
          },
          promptTpl: "Store the earliest index {{i}} for prefix sum {{sum}} in {{mp}} only if {{sum}} has not been seen yet.",
          chunkTpls: ["if (!{{mp}}.count({{sum}})) ", "{{mp}}[{{sum}}] = {{i}};"]
        },
        {
          id: "prefmap-longest-upd",
          subtopicId: "hash-prefix-map",
          tier: 3,
          pool: [
            { key: "mp_sum_k",   mp: "mp",       sum: "sum",  k: "k",      best: "best" },
            { key: "fp_pref_t",  mp: "firstPos", sum: "pref", k: "target", best: "maxLen" },
            { key: "mp_pref_k",  mp: "mp",       sum: "pref", k: "k",      best: "maxLen" },
            { key: "fp_sum_t",   mp: "firstPos", sum: "sum",  k: "target", best: "best" }
          ],
          promptTpl: "If ({{sum}} - {{k}}) exists in earliest-index map {{mp}}, update {{best}} with subarray length i - mp[sum - k].",
          chunkTpls: ["if ({{mp}}.count({{sum}} - {{k}})) ", "{{best}} = max({{best}}, ", "i - {{mp}}[{{sum}} - {{k}}]);"]
        }
      ]
    },
    {
      id: "hash-consecutive",
      topicId: "04_hashing",
      title: "Longest Consecutive Sequence",
      flashcard: {
        syntax: "if (!st.count(x - 1)) { int cur = x; while (st.count(cur + 1)) cur++; }",
        gotcha: "Only start counting from sequence heads (!st.count(x - 1)), and iterate over st (not nums) to avoid duplicate-element O(n^2) blowups!",
        useCase: "Longest Consecutive Sequence in O(n) average time."
      },
      blueprints: [
        {
          id: "lcs-head-check",
          subtopicId: "hash-consecutive",
          tier: 1,
          pool: { st: ["st", "seen", "s"], x: ["x", "num", "val"] },
          promptTpl: "Write an if-header checking that {{x}} is the start of a consecutive streak in unordered_set {{st}}.",
          chunkTpls: ["if (!{{st}}.count(", "{{x}} - 1))"]
        },
        {
          id: "lcs-extend-while",
          subtopicId: "hash-consecutive",
          tier: 2,
          pool: { st: ["st", "seen"], cur: ["cur", "x"], len: ["len", "streak"] },
          promptTpl: "Advance {{cur}} and increment {{len}} while {{cur}} + 1 exists in unordered_set {{st}}.",
          chunkTpls: ["while ({{st}}.count({{cur}} + 1)) ", "{ {{cur}}++; {{len}}++; }"]
        },
        {
          id: "lcs-set-init",
          subtopicId: "hash-consecutive",
          tier: 1,
          pool: { st: ["st", "seen"], v: ["nums", "a", "arr"] },
          promptTpl: "Load all integers from vector {{v}} into an unordered_set<int> named {{st}} in one line.",
          chunkTpls: ["unordered_set<int> {{st}}(", "{{v}}.begin(), ", "{{v}}.end());"]
        },
        {
          id: "lcs-best-len",
          subtopicId: "hash-consecutive",
          tier: 3,
          pool: [
            { key: "st_cx",   st: "st",   cur: "cur",    x: "x",        best: "best" },
            { key: "seen_cx", st: "seen", cur: "cur",    x: "x",        best: "ans" },
            { key: "st_es",   st: "st",   cur: "endVal", x: "startVal", best: "best" },
            { key: "seen_es", st: "seen", cur: "endVal", x: "startVal", best: "ans" }
          ],
          promptTpl: "Extend {{cur}} while {{st}} contains {{cur}}, then update {{best}} with length ({{cur}} - {{x}}).",
          chunkTpls: ["while ({{st}}.count({{cur}})) {{cur}}++; ", "{{best}} = max({{best}}, {{cur}} - {{x}});"]
        }
      ]
    }
  ],
  bossTasks: [
    {
      id: "boss-hash-1",
      topicId: "04_hashing",
      subtopicId: "hash-prefix-map",
      isBoss: true,
      tier: 3,
      promptTpl: "Count subarrays with sum equal to k: initialize mp[0] = 1, update prefix sum with x, add matching prefixes to ans, and record mp[sum].",
      chunkTpls: [
        "unordered_map<long long, int> mp;\n",
        "mp[0] = 1;\n",
        "for (int x : nums) {\n",
        "    sum += x;\n",
        "    if (mp.count(sum - k)) ans += mp[sum - k];\n",
        "    mp[sum]++;\n",
        "}"
      ]
    },
    {
      id: "boss-hash-2",
      topicId: "04_hashing",
      subtopicId: "hash-prefix-map",
      isBoss: true,
      tier: 3,
      promptTpl: "Longest subarray with sum k (handling negatives): inside loop for index i, update sum += a[i], update best if sum == k or sum - k is in mp, and store earliest index.",
      chunkTpls: [
        "sum += a[i];\n",
        "if (sum == k) best = i + 1;\n",
        "if (mp.count(sum - k)) ",
        "best = max(best, i - mp[sum - k]);\n",
        "if (!mp.count(sum)) mp[sum] = i;"
      ]
    },
    {
      id: "boss-hash-3",
      topicId: "04_hashing",
      subtopicId: "hash-consecutive",
      isBoss: true,
      tier: 3,
      promptTpl: "Given unordered_set st of nums, loop over x in st and compute the longest consecutive sequence length into best.",
      chunkTpls: [
        "for (int x : st) {\n",
        "    if (!st.count(x - 1)) {\n",
        "        int cur = x;\n",
        "        while (st.count(cur)) cur++;\n",
        "        best = max(best, cur - x);\n",
        "    }\n",
        "}"
      ]
    },
    {
      id: "boss-hash-4",
      topicId: "04_hashing",
      subtopicId: "hash-prefix-map",
      isBoss: true,
      tier: 3,
      promptTpl: "Count subarrays with XOR equal to k: given mp[0] = 1 and xr = 0, write the loop body updating xr with x, adding mp[xr ^ k] to ans, and incrementing mp[xr].",
      chunkTpls: [
        "xr ^= x;\n",
        "if (mp.count(xr ^ k)) ",
        "ans += mp[xr ^ k];\n",
        "mp[xr]++;"
      ]
    }
  ]
};
