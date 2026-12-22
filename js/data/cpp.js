// C++ STL & DSA Task Bank
export const CPP_TASKS = [
  // STL / DS
  {
    id: "cpp-vec-init",
    category: "stl",
    prompt: "Declare a vector `v` of `n` integers initialized to `-1`.",
    target: "vector<int> v(n, -1);",
    variants: ["std::vector<int> v(n, -1);"],
    hint: "vector<int> name(size, default_val);"
  },
  {
    id: "cpp-2d-vec",
    category: "stl",
    prompt: "Declare an `n x m` 2D vector `dp` initialized to `0`.",
    target: "vector<vector<int>> dp(n, vector<int>(m, 0));",
    variants: ["vector<vector<int>> dp(n, vector<int>(m));"],
    hint: "vector<vector<int>> dp(rows, vector<int>(cols, 0));"
  },
  {
    id: "cpp-min-heap",
    category: "stl",
    prompt: "Declare a min-heap `pq` of integers using `priority_queue`.",
    target: "priority_queue<int, vector<int>, greater<int>> pq;",
    variants: ["priority_queue<int, vector<int>, greater<>> pq;"],
    hint: "priority_queue<T, vector<T>, greater<T>>"
  },
  {
    id: "cpp-max-heap",
    category: "stl",
    prompt: "Declare a max-heap `pq` of `pair<int,int>`.",
    target: "priority_queue<pair<int,int>> pq;",
    variants: ["priority_queue<pair<int, int>> pq;"],
    hint: "priority_queue<pair<int,int>> defaults to max-heap"
  },
  {
    id: "cpp-umap-count",
    category: "stl",
    prompt: "Check if key `k` exists in `unordered_map` `mp` (C++17 style).",
    target: "if (mp.find(k) != mp.end())",
    variants: ["if (mp.count(k))", "if (mp.contains(k))"],
    hint: "mp.find(k) != mp.end() or mp.count(k)"
  },
  {
    id: "cpp-umap-decl",
    category: "stl",
    prompt: "Declare an `unordered_map` `freq` mapping `char` to `int`.",
    target: "unordered_map<char, int> freq;",
    variants: [],
    hint: "unordered_map<Key, Val> name;"
  },
  {
    id: "cpp-set-erase",
    category: "stl",
    prompt: "Erase a single occurrence of `x` from `multiset` `ms`.",
    target: "ms.erase(ms.find(x));",
    variants: [],
    hint: "Pass an iterator from ms.find(x), not the value directly"
  },
  {
    id: "cpp-deque-push",
    category: "stl",
    prompt: "Push `x` to the front of `deque` `dq`.",
    target: "dq.push_front(x);",
    variants: ["dq.emplace_front(x);"],
    hint: "dq.push_front(val);"
  },
  {
    id: "cpp-queue-pop",
    category: "stl",
    prompt: "Read the front element of `queue` `q` into `int u` and pop it.",
    target: "int u = q.front(); q.pop();",
    variants: ["auto u = q.front(); q.pop();"],
    hint: "q.pop() returns void; grab q.front() first"
  },
  {
    id: "cpp-stack-top",
    category: "stl",
    prompt: "Read the top of `stack` `st` into `int x` and pop it.",
    target: "int x = st.top(); st.pop();",
    variants: ["auto x = st.top(); st.pop();"],
    hint: "st.top() then st.pop()"
  },
  {
    id: "cpp-vec-dedup",
    category: "stl",
    prompt: "Remove consecutive duplicates from sorted vector `v` using erase-unique.",
    target: "v.erase(unique(v.begin(), v.end()), v.end());",
    variants: [],
    hint: "v.erase(unique(begin, end), end);"
  },
  {
    id: "cpp-str-substr",
    category: "stl",
    prompt: "Extract substring of length `len` starting at index `i` from string `s`.",
    target: "s.substr(i, len);",
    variants: ["s.substr(i, len)"],
    hint: "s.substr(pos, count)"
  },

  // ALGO
  {
    id: "cpp-sort-desc",
    category: "algo",
    prompt: "Sort vector `v` in descending order.",
    target: "sort(v.begin(), v.end(), greater<int>());",
    variants: ["sort(v.rbegin(), v.rend());", "sort(v.begin(), v.end(), greater<>());"],
    hint: "sort(v.begin(), v.end(), greater<int>()); or rbegin/rend"
  },
  {
    id: "cpp-sort-lambda",
    category: "algo",
    prompt: "Sort vector of pairs `v` by `.second` ascending using a lambda.",
    target: "sort(v.begin(), v.end(), [](auto& a, auto& b){ return a.second < b.second; });",
    variants: ["sort(v.begin(), v.end(), [](const auto& a, const auto& b){ return a.second < b.second; });"],
    hint: "[](auto& a, auto& b){ return a.second < b.second; }"
  },
  {
    id: "cpp-lower-bound",
    category: "algo",
    prompt: "Get index of first element `>= x` in sorted vector `v`.",
    target: "int idx = lower_bound(v.begin(), v.end(), x) - v.begin();",
    variants: ["auto idx = lower_bound(v.begin(), v.end(), x) - v.begin();"],
    hint: "lower_bound(begin, end, x) - v.begin()"
  },
  {
    id: "cpp-upper-bound",
    category: "algo",
    prompt: "Get index of first element `> x` in sorted vector `v`.",
    target: "int idx = upper_bound(v.begin(), v.end(), x) - v.begin();",
    variants: ["auto idx = upper_bound(v.begin(), v.end(), x) - v.begin();"],
    hint: "upper_bound(begin, end, x) - v.begin()"
  },
  {
    id: "cpp-accumulate",
    category: "algo",
    prompt: "Compute `long long` sum of vector `v` using `accumulate`.",
    target: "long long sum = accumulate(v.begin(), v.end(), 0LL);",
    variants: ["auto sum = accumulate(v.begin(), v.end(), 0LL);"],
    hint: "Use 0LL as initial value to avoid 32-bit overflow"
  },
  {
    id: "cpp-max-elem",
    category: "algo",
    prompt: "Get the maximum value inside non-empty vector `v`.",
    target: "int mx = *max_element(v.begin(), v.end());",
    variants: ["auto mx = *max_element(v.begin(), v.end());"],
    hint: "Dereference max_element(v.begin(), v.end())"
  },
  {
    id: "cpp-reverse",
    category: "algo",
    prompt: "Reverse vector `v` in-place.",
    target: "reverse(v.begin(), v.end());",
    variants: [],
    hint: "reverse(begin, end);"
  },
  {
    id: "cpp-next-perm",
    category: "algo",
    prompt: "Loop over all lexicographical permutations of sorted vector `v`.",
    target: "do { } while (next_permutation(v.begin(), v.end()));",
    variants: ["while (next_permutation(v.begin(), v.end()))"],
    hint: "next_permutation(v.begin(), v.end())"
  },
  {
    id: "cpp-bin-mid",
    category: "algo",
    prompt: "Compute overflow-safe binary search midpoint `mid` from `l` and `r`.",
    target: "int mid = l + (r - l) / 2;",
    variants: ["int mid = l + ((r - l) >> 1);"],
    hint: "l + (r - l) / 2"
  },
  {
    id: "cpp-iota",
    category: "algo",
    prompt: "Fill DSU `parent` vector with `0, 1, 2, ...` using `iota`.",
    target: "iota(parent.begin(), parent.end(), 0);",
    variants: [],
    hint: "iota(begin, end, start_value);"
  },

  // PTRS & BITS
  {
    id: "cpp-popcount",
    category: "bits",
    prompt: "Count set bits in 32-bit integer `x` using GCC builtin.",
    target: "int cnt = __builtin_popcount(x);",
    variants: ["__builtin_popcount(x);", "__builtin_popcount(x)"],
    hint: "__builtin_popcount(x)"
  },
  {
    id: "cpp-pow2",
    category: "bits",
    prompt: "Check if positive integer `n` is a power of 2 using bit manipulation.",
    target: "bool ok = n > 0 && (n & (n - 1)) == 0;",
    variants: ["(n & (n - 1)) == 0", "n > 0 && !(n & (n - 1))"],
    hint: "n > 0 && (n & (n - 1)) == 0"
  },
  {
    id: "cpp-check-bit",
    category: "bits",
    prompt: "Check if the `k`-th bit (0-indexed) of `x` is set.",
    target: "bool isSet = (x >> k) & 1;",
    variants: ["(x & (1 << k)) != 0", "((x >> k) & 1)"],
    hint: "(x >> k) & 1"
  },
  {
    id: "cpp-set-bit",
    category: "bits",
    prompt: "Set the `k`-th bit of `x` to 1.",
    target: "x |= (1 << k);",
    variants: ["x = x | (1 << k);"],
    hint: "x |= (1 << k);"
  },
  {
    id: "cpp-clear-lsb",
    category: "bits",
    prompt: "Clear the lowest set bit of `x`.",
    target: "x &= (x - 1);",
    variants: ["x = x & (x - 1);"],
    hint: "Kernighan's trick: x &= (x - 1);"
  },
  {
    id: "cpp-iso-lsb",
    category: "bits",
    prompt: "Isolate the lowest set bit of `x` (used in Fenwick Tree / BIT).",
    target: "int lsb = x & (-x);",
    variants: ["x & -x", "int lsb = x & -x;"],
    hint: "x & (-x)"
  }
];
