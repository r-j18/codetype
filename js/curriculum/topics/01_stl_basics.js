// Topic 1: Vectors, Pairs & Basic STL (Band 1 — Foundations)
// 5 subtopics x 9 blueprints (3 T1 / 3 T2 / 3 T3), 4 Light Bosses (2-3 lines), 4 Hard Bosses (5-7 lines)

export const TOPIC_01_STL_BASICS = {
  id: "01_stl_basics",
  codeId: "cpp-stl-basics",
  title: "Vectors, Pairs & Basic STL",
  shortTitle: "STL & Basics",
  band: 1,
  order: 1,
  subtopics: [
    {
      id: "stl-vectors",
      topicId: "01_stl_basics",
      title: "Vectors",
      flashcard: {
        syntax: "vector<int> v(n, 0); | v.push_back(x); | (int)v.size()",
        gotcha: "Use parens (n, val) for size+fill; braces {n, val} create a 2-element vector. Cast v.size() to (int) before subtracting.",
        useCase: "Dynamic arrays, frequency counts, DP tables, and resizable result lists."
      },
      blueprints: [
        {
          id: "vec-push",
          subtopicId: "stl-vectors",
          tier: 1,
          pool: { v: ["v", "nums", "ans", "res"], x: ["x", "val", "cur"] },
          givenTpl: "vector<int> {{v}}, int {{x}}",
          promptTpl: "Append {{x}} to the end of vector {{v}} (use push_back).",
          chunkTpls: ["{{v}}.push_back(", "{{x}});"],
          chunkAltsTpls: [["{{v}}.emplace_back("], null]
        },
        {
          id: "vec-size",
          subtopicId: "stl-vectors",
          tier: 1,
          pool: { v: ["v", "nums", "arr", "data"], n: ["n", "sz", "len"] },
          givenTpl: "vector<int> {{v}}",
          promptTpl: "Declare int {{n}} as the element count of vector {{v}} (use .size()).",
          chunkTpls: ["int {{n}} = ", "{{v}}.size();"],
          chunkAltsTpls: [null, ["(int){{v}}.size();", "static_cast<int>({{v}}.size());"]]
        },
        {
          id: "vec-back",
          subtopicId: "stl-vectors",
          tier: 1,
          pool: { v: ["v", "nums", "path", "ans"], x: ["last", "topVal", "val"] },
          givenTpl: "vector<int> {{v}} (non-empty)",
          promptTpl: "Declare int {{x}} initialized to the last element of {{v}} (use .back()).",
          chunkTpls: ["int {{x}} = ", "{{v}}.back();"]
        },
        {
          id: "vec-init-fill",
          subtopicId: "stl-vectors",
          tier: 2,
          bundlePool: "VEC_INIT_BUNDLES",
          givenTpl: "int {{size}}",
          promptTpl: "Declare vector<{{type}}> {{name}} of size {{size}} filled with {{init}} (use constructor parens).",
          chunkTpls: ["vector<{{type}}> ", "{{name}}({{size}}, ", "{{init}});"]
        },
        {
          id: "vec-init-empty-reserve",
          subtopicId: "stl-vectors",
          tier: 2,
          pool: { v: ["res", "ans", "out", "nums"], n: ["n", "cap", "m"] },
          givenTpl: "vector<int> {{v}}, int {{n}}",
          promptTpl: "Pre-allocate capacity for {{n}} elements in vector {{v}} without changing its size (use .reserve()).",
          chunkTpls: ["{{v}}.reserve(", "{{n}});"]
        },
        {
          id: "vec-clear-check",
          subtopicId: "stl-vectors",
          tier: 2,
          pool: { v: ["v", "nums", "buf", "cur"], ok: ["ok", "isEmpty", "flag"] },
          givenTpl: "vector<int> {{v}}",
          promptTpl: "Declare bool {{ok}} storing whether vector {{v}} has no elements (use .empty()).",
          chunkTpls: ["bool {{ok}} = ", "{{v}}.empty();"]
        },
        {
          id: "vec-push-pop-path",
          subtopicId: "stl-vectors",
          tier: 3,
          pool: { v: ["cur", "path", "comb", "buf"], res: ["res", "ans", "out"] },
          givenTpl: "vector<int> {{v}}, vector<vector<int>> {{res}}",
          promptTpl: "Append a copy of {{v}} to {{res}}, then remove the last element of {{v}} (use push_back and pop_back on one line).",
          chunkTpls: ["{{res}}.push_back({{v}}); ", "{{v}}.pop_back();"]
        },
        {
          id: "vec-resize-reset",
          subtopicId: "stl-vectors",
          tier: 3,
          pool: [
            { key: "dp_n_m1",  v: "dp",   n: "n", val: "-1" },
            { key: "cnt_m_0",  v: "cnt",  n: "m", val: "0" },
            { key: "dist_n",   v: "dist", n: "n", val: "INT_MAX" },
            { key: "vis_n_0",  v: "arr",  n: "n", val: "0" }
          ],
          givenTpl: "vector<int> {{v}}, int {{n}}",
          promptTpl: "Reset {{v}} in place to hold {{n}} copies of {{val}} (use .assign()).",
          chunkTpls: ["{{v}}.assign(", "{{n}}, ", "{{val}});"]
        },
        {
          id: "vec-range-sum-ref",
          subtopicId: "stl-vectors",
          tier: 3,
          pool: { v: ["nums", "arr", "v"], x: ["x", "val"], sum: ["sum", "total"] },
          givenTpl: "vector<int> {{v}}, int {{sum}}",
          promptTpl: "Write a range-for loop over {{v}} using int {{x}} that adds each {{x}} into {{sum}} (single line).",
          chunkTpls: ["for (int {{x}} : {{v}}) ", "{{sum}} += {{x}};"]
        }
      ]
    },
    {
      id: "stl-2d-vectors",
      topicId: "01_stl_basics",
      title: "2D Vectors",
      flashcard: {
        syntax: "vector<vector<int>> grid(r, vector<int>(c, 0));",
        gotcha: "Rows come first, columns second: grid.size() is rows and grid[0].size() is columns (check !grid.empty() first).",
        useCase: "2D matrices, graph adjacency lists, and 2D DP tables."
      },
      blueprints: [
        {
          id: "v2d-access",
          subtopicId: "stl-2d-vectors",
          tier: 1,
          pool: { g: ["grid", "mat", "dp", "board"], val: ["0", "1", "-1"] },
          givenTpl: "vector<vector<int>> {{g}}, int i, int j",
          promptTpl: "Assign {{val}} to cell row i, column j of 2D vector {{g}}.",
          chunkTpls: ["{{g}}[i][j] = ", "{{val}};"]
        },
        {
          id: "v2d-dims",
          subtopicId: "stl-2d-vectors",
          tier: 1,
          pool: { g: ["grid", "mat", "board"], r: ["r", "n", "rows"], c: ["c", "m", "cols"] },
          givenTpl: "vector<vector<int>> {{g}} (non-empty)",
          promptTpl: "Declare int {{r}} as row count and int {{c}} as column count of {{g}} on one declaration line (use .size()).",
          chunkTpls: ["int {{r}} = {{g}}.size(), ", "{{c}} = {{g}}[0].size();"]
        },
        {
          id: "v2d-adj-decl",
          subtopicId: "stl-2d-vectors",
          tier: 1,
          pool: { adj: ["adj", "g", "graph"], n: ["n", "vCount", "nodes"] },
          givenTpl: "int {{n}}",
          promptTpl: "Declare an empty adjacency list vector<vector<int>> {{adj}} with {{n}} empty rows.",
          chunkTpls: ["vector<vector<int>> ", "{{adj}}({{n}});"]
        },
        {
          id: "v2d-init",
          subtopicId: "stl-2d-vectors",
          tier: 2,
          bundlePool: "GRID_BUNDLES",
          givenTpl: "int {{r}}, int {{c}}",
          promptTpl: "Declare a {{r}} by {{c}} 2D vector {{name}} of {{type}} filled with {{init}}.",
          chunkTpls: ["vector<vector<{{type}}>> ", "{{name}}({{r}}, ", "vector<{{type}}>({{c}}, {{init}}));"]
        },
        {
          id: "v2d-push-row",
          subtopicId: "stl-2d-vectors",
          tier: 2,
          pool: { g: ["res", "ans", "grid"], row: ["row", "cur", "pairVec"] },
          givenTpl: "vector<vector<int>> {{g}}, vector<int> {{row}}",
          promptTpl: "Append row {{row}} to the end of 2D vector {{g}} (use push_back).",
          chunkTpls: ["{{g}}.push_back(", "{{row}});"]
        },
        {
          id: "v2d-bounds-if",
          subtopicId: "stl-2d-vectors",
          tier: 2,
          pool: [
            { key: "nr_nc", r: "nr", c: "nc", n: "n", m: "m" },
            { key: "x_y",   r: "x",  c: "y",  n: "r", m: "c" },
            { key: "i_j",   r: "i",  c: "j",  n: "n", m: "m" }
          ],
          givenTpl: "int {{r}}, int {{c}}, int {{n}}, int {{m}}",
          promptTpl: "Write the if condition checking that ({{r}}, {{c}}) is outside the [0, {{n}}) by [0, {{m}}) grid.",
          chunkTpls: ["if ({{r}} < 0 || {{c}} < 0 || ", "{{r}} >= {{n}} || {{c}} >= {{m}})"]
        },
        {
          id: "v2d-adj-push-undir",
          subtopicId: "stl-2d-vectors",
          tier: 3,
          pool: { adj: ["adj", "g", "graph"], u: ["u", "a"], v: ["v", "b"] },
          givenTpl: "vector<vector<int>> {{adj}}, int {{u}}, int {{v}}",
          promptTpl: "Add undirected edge between {{u}} and {{v}} in {{adj}} by pushing {{v}} to {{adj}}[{{u}}] then {{u}} to {{adj}}[{{v}}] (use push_back).",
          chunkTpls: ["{{adj}}[{{u}}].push_back({{v}}); ", "{{adj}}[{{v}}].push_back({{u}});"]
        },
        {
          id: "v2d-push-pair-inline",
          subtopicId: "stl-2d-vectors",
          tier: 3,
          pool: { g: ["ans", "res", "intervals"], a: ["start", "l", "u"], b: ["end", "r", "v"] },
          givenTpl: "vector<vector<int>> {{g}}, int {{a}}, int {{b}}",
          promptTpl: "Append a 2-element vector containing {{a}} and {{b}} to {{g}} (use brace initializer in push_back).",
          chunkTpls: ["{{g}}.push_back(", "{{{a}}, {{b}}});"]
        },
        {
          id: "v2d-row-loop",
          subtopicId: "stl-2d-vectors",
          tier: 3,
          pool: { g: ["grid", "mat", "board"], row: ["row", "rVec"] },
          givenTpl: "vector<vector<int>> {{g}}",
          promptTpl: "Write a range-for header iterating each row of {{g}} by mutable reference named {{row}} (use auto&).",
          chunkTpls: ["for (auto& {{row}} : ", "{{g}})"]
        }
      ]
    },
    {
      id: "stl-pairs",
      topicId: "01_stl_basics",
      title: "Pairs & vector<pair>",
      flashcard: {
        syntax: "pair<int, int> p = {a, b}; | vp.push_back({a, b}); | p.first, p.second",
        gotcha: "Pairs compare .first then .second. In T1/T2 use auto& p with p.first/p.second; structured bindings are for T3.",
        useCase: "Coordinates, intervals, (value, index) entries, and weighted graph edges."
      },
      blueprints: [
        {
          id: "pair-read-field",
          subtopicId: "stl-pairs",
          tier: 1,
          pool: { p: ["p", "cur", "item", "edge"], field: ["first", "second"], x: ["x", "val"] },
          givenTpl: "pair<int, int> {{p}}",
          promptTpl: "Declare int {{x}} initialized to .{{field}} of pair {{p}}.",
          chunkTpls: ["int {{x}} = ", "{{p}}.{{field}};"]
        },
        {
          id: "pair-make",
          subtopicId: "stl-pairs",
          tier: 1,
          pool: { p: ["p", "cur", "node"], a: ["a", "u", "x"], b: ["b", "v", "y"] },
          givenTpl: "int {{a}}, int {{b}}",
          promptTpl: "Declare pair<int, int> {{p}} initialized with braces to {{a}} and {{b}}.",
          chunkTpls: ["pair<int, int> {{p}} = ", "{{{a}}, {{b}}};"]
        },
        {
          id: "pair-update-second",
          subtopicId: "stl-pairs",
          tier: 1,
          pool: { p: ["p", "iv", "cur"], b: ["end", "val", "y"] },
          givenTpl: "pair<int, int> {{p}}, int {{b}}",
          promptTpl: "Update the second field of pair {{p}} to the maximum of its current value and {{b}} (use max).",
          chunkTpls: ["{{p}}.second = ", "max({{p}}.second, ", "{{b}});"]
        },
        {
          id: "vp-push",
          subtopicId: "stl-pairs",
          tier: 2,
          bundlePool: "PAIR_BUNDLES",
          givenTpl: "vector<pair<{{t1}}, {{t2}}>> {{vp}}, {{t1}} {{a}}, {{t2}} {{b}}",
          promptTpl: "Append pair {{{a}}, {{b}}} to vector {{vp}} (use push_back with braces).",
          chunkTpls: ["{{vp}}.push_back(", "{{{a}}, {{b}}});"]
        },
        {
          id: "vp-loop-ref",
          subtopicId: "stl-pairs",
          tier: 2,
          pool: { vp: ["vp", "edges", "intervals"], p: ["p", "cur"] },
          givenTpl: "vector<pair<int, int>> {{vp}}",
          promptTpl: "Write a range-for header over {{vp}} by const reference named {{p}} (use const auto&, no structured binding).",
          chunkTpls: ["for (const auto& {{p}} : ", "{{vp}})"]
        },
        {
          id: "vp-back-second",
          subtopicId: "stl-pairs",
          tier: 2,
          pool: { vp: ["merged", "res", "vp"], val: ["end", "r", "y"] },
          givenTpl: "vector<pair<int, int>> {{vp}} (non-empty), int {{val}}",
          promptTpl: "Set .second of the last pair in {{vp}} to max of its current .second and {{val}} (use .back()).",
          chunkTpls: ["{{vp}}.back().second = ", "max({{vp}}.back().second, ", "{{val}});"]
        },
        {
          id: "vp-loop-struct-bind",
          subtopicId: "stl-pairs",
          tier: 3,
          bundlePool: "PAIR_BUNDLES",
          givenTpl: "vector<pair<{{t1}}, {{t2}}>> {{vp}}",
          promptTpl: "Write a range-for header unpacking each pair in {{vp}} as const auto& [{{a}}, {{b}}].",
          chunkTpls: ["for (const auto& ", "[{{a}}, {{b}}] : ", "{{vp}})"]
        },
        {
          id: "vp-push-val-idx",
          subtopicId: "stl-pairs",
          tier: 3,
          pool: { nums: ["nums", "a", "arr"], vp: ["vp", "items", "pairs"] },
          givenTpl: "vector<int> {{nums}}, vector<pair<int, int>> {{vp}}, int n",
          promptTpl: "Write a for loop with int i from 0 to n - 1 pushing {{{nums}}[i], i} into {{vp}} (use push_back).",
          chunkTpls: ["for (int i = 0; i < n; i++) ", "{{vp}}.push_back({{{nums}}[i], i});"]
        },
        {
          id: "vp-sort-by-second",
          subtopicId: "stl-pairs",
          tier: 3,
          pool: { vp: ["vp", "intervals", "jobs"] },
          flipPool: "ORDER_FLIPS",
          givenTpl: "vector<pair<int, int>> {{vp}}",
          promptTpl: "Sort pair vector {{vp}} by .second in {{dirWord}} order (use a lambda with const auto& a, const auto& b).",
          chunkTpls: [
            "sort({{vp}}.begin(), {{vp}}.end(), ",
            "[](const auto& a, const auto& b){ ",
            "return a.second {{op}} b.second; });"
          ]
        }
      ]
    },
    {
      id: "stl-stacks-queues-sets",
      topicId: "01_stl_basics",
      title: "Stacks, Queues & Sets",
      flashcard: {
        syntax: "int u = q.front(); q.pop(); | int x = st.top(); st.pop(); | if (seen.count(x))",
        gotcha: ".pop() returns void! Always read .top() (stack) or .front() (queue) before calling .pop().",
        useCase: "BFS (queue), DFS/monotonic stack (stack), ordered membership & dedup (set)."
      },
      blueprints: [
        {
          id: "adapter-empty",
          subtopicId: "stl-stacks-queues-sets",
          tier: 1,
          pool: { c: ["st", "q", "seen", "stk"], res: ["ok", "isEmpty"] },
          givenTpl: "stack/queue/set {{c}}",
          promptTpl: "Declare bool {{res}} storing whether container {{c}} is empty (use .empty()).",
          chunkTpls: ["bool {{res}} = ", "{{c}}.empty();"]
        },
        {
          id: "q-push",
          subtopicId: "stl-stacks-queues-sets",
          tier: 1,
          pool: { q: ["q", "bfs", "que"], u: ["u", "node", "src"] },
          givenTpl: "queue<int> {{q}}, int {{u}}",
          promptTpl: "Push {{u}} to the back of queue {{q}} (use .push()).",
          chunkTpls: ["{{q}}.push(", "{{u}});"]
        },
        {
          id: "set-insert",
          subtopicId: "stl-stacks-queues-sets",
          tier: 1,
          pool: { st: ["st", "seen", "s"], x: ["x", "val", "num"] },
          givenTpl: "set<int> {{st}}, int {{x}}",
          promptTpl: "Insert {{x}} into set {{st}} (use .insert()).",
          chunkTpls: ["{{st}}.insert(", "{{x}});"]
        },
        {
          id: "q-front-pop",
          subtopicId: "stl-stacks-queues-sets",
          tier: 2,
          pool: { q: ["q", "bfs", "que"], u: ["u", "cur", "node"] },
          givenTpl: "queue<int> {{q}} (non-empty)",
          promptTpl: "Declare int {{u}} as the front of queue {{q}}, then pop {{q}} (on one line).",
          chunkTpls: ["int {{u}} = {{q}}.front(); ", "{{q}}.pop();"]
        },
        {
          id: "st-top-pop",
          subtopicId: "stl-stacks-queues-sets",
          tier: 2,
          pool: { st: ["st", "stk", "s"], x: ["x", "topVal", "cur"] },
          givenTpl: "stack<int> {{st}} (non-empty)",
          promptTpl: "Declare int {{x}} as the top of stack {{st}}, then pop {{st}} (on one line).",
          chunkTpls: ["int {{x}} = {{st}}.top(); ", "{{st}}.pop();"]
        },
        {
          id: "set-count-check",
          subtopicId: "stl-stacks-queues-sets",
          tier: 2,
          pool: { st: ["st", "seen", "used"], x: ["x", "val", "num"] },
          givenTpl: "set<int> {{st}}, int {{x}}",
          promptTpl: "Write the if header checking whether {{x}} exists in set {{st}} (use .count()).",
          chunkTpls: ["if ({{st}}.count(", "{{x}}))"],
          chunkAltsTpls: [["if ({{st}}.contains("], null]
        },
        {
          id: "set-find-guard",
          subtopicId: "stl-stacks-queues-sets",
          tier: 3,
          pool: { st: ["st", "seen", "s"], x: ["x", "val"] },
          flipPool: "EXIST_FLIPS",
          givenTpl: "set<int> {{st}}, int {{x}}",
          promptTpl: "Write the if header checking if {{x}} {{stateWord}} set {{st}} (use .find() and .end()).",
          chunkTpls: ["if ({{st}}.find({{x}}) ", "{{op}} ", "{{st}}.end())"]
        },
        {
          id: "st-mono-pop",
          subtopicId: "stl-stacks-queues-sets",
          tier: 3,
          pool: { st: ["st", "stk"], a: ["nums", "a", "arr"] },
          givenTpl: "stack<int> {{st}}, vector<int> {{a}}, int i",
          promptTpl: "Write the while header popping from index stack {{st}} while non-empty and {{a}}[{{st}}.top()] < {{a}}[i], with body {{st}}.pop();.",
          chunkTpls: ["while (!{{st}}.empty() && ", "{{a}}[{{st}}.top()] < {{a}}[i]) ", "{{st}}.pop();"]
        },
        {
          id: "deque-push-front-pop",
          subtopicId: "stl-stacks-queues-sets",
          tier: 3,
          pool: { dq: ["dq", "win"], x: ["i", "x", "val"] },
          givenTpl: "deque<int> {{dq}}, int {{x}}",
          promptTpl: "If deque {{dq}} is non-empty and {{dq}}.front() == {{x}}, pop from the front (use .pop_front()).",
          chunkTpls: ["if (!{{dq}}.empty() && ", "{{dq}}.front() == {{x}}) ", "{{dq}}.pop_front();"]
        }
      ]
    },
    {
      id: "stl-priority-queues",
      topicId: "01_stl_basics",
      title: "Priority Queues",
      flashcard: {
        syntax: "priority_queue<int> pq; | priority_queue<int, vector<int>, greater<int>> minPq;",
        gotcha: "Default priority_queue is a MAX-heap! Pass vector<int>, greater<int> for a MIN-heap.",
        useCase: "K-th largest/smallest, Dijkstra shortest path, top-K frequencies, greedy scheduling."
      },
      blueprints: [
        {
          id: "pq-max-decl",
          subtopicId: "stl-priority-queues",
          tier: 1,
          pool: { pq: ["pq", "maxPq", "maxHeap", "h"], type: ["int", "string"] },
          givenTpl: "",
          promptTpl: "Declare a default max-heap priority_queue named {{pq}} storing {{type}}.",
          chunkTpls: ["priority_queue<{{type}}> ", "{{pq}};"]
        },
        {
          id: "pq-push",
          subtopicId: "stl-priority-queues",
          tier: 1,
          pool: { pq: ["pq", "maxHeap", "minPq"], x: ["x", "val", "cur"] },
          givenTpl: "priority_queue<int> {{pq}}, int {{x}}",
          promptTpl: "Insert {{x}} into priority_queue {{pq}} (use .push()).",
          chunkTpls: ["{{pq}}.push(", "{{x}});"],
          chunkAltsTpls: [["{{pq}}.emplace("], null]
        },
        {
          id: "pq-top-read",
          subtopicId: "stl-priority-queues",
          tier: 1,
          pool: { pq: ["pq", "minPq", "maxHeap"], x: ["topVal", "cur", "mx"] },
          givenTpl: "priority_queue<int> {{pq}} (non-empty)",
          promptTpl: "Declare int {{x}} initialized to the top element of {{pq}} without popping (use .top()).",
          chunkTpls: ["int {{x}} = ", "{{pq}}.top();"]
        },
        {
          id: "pq-min-decl",
          subtopicId: "stl-priority-queues",
          tier: 2,
          pool: { pq: ["minPq", "pq", "minHeap", "h"] },
          givenTpl: "",
          promptTpl: "Declare a min-heap priority_queue of int named {{pq}} (use greater<int>).",
          chunkTpls: ["priority_queue<int, ", "vector<int>, ", "greater<int>> {{pq}};"],
          chunkAltsTpls: [null, null, ["greater<>> {{pq}};"]]
        },
        {
          id: "pq-pop-val",
          subtopicId: "stl-priority-queues",
          tier: 2,
          pool: { pq: ["pq", "minPq"], x: ["val", "mn", "topVal"] },
          givenTpl: "priority_queue<int> {{pq}} (non-empty)",
          promptTpl: "Declare int {{x}} as the top of {{pq}}, then pop {{pq}} (on one line).",
          chunkTpls: ["int {{x}} = {{pq}}.top(); ", "{{pq}}.pop();"]
        },
        {
          id: "pq-pair-top-dot",
          subtopicId: "stl-priority-queues",
          tier: 2,
          pool: { pq: ["pq", "minPq"], d: ["d", "dist"], u: ["u", "node"] },
          givenTpl: "priority_queue<pair<int, int>> {{pq}} (non-empty)",
          promptTpl: "Read .first into int {{d}} and .second into int {{u}} from {{pq}}.top(), then pop {{pq}} (use .first/.second).",
          chunkTpls: ["int {{d}} = {{pq}}.top().first; ", "int {{u}} = {{pq}}.top().second; ", "{{pq}}.pop();"]
        },
        {
          id: "pq-k-cap",
          subtopicId: "stl-priority-queues",
          tier: 3,
          pool: { pq: ["minPq", "pq", "h"], k: ["k", "K"] },
          givenTpl: "priority_queue<int> {{pq}}, int {{k}}",
          promptTpl: "If {{pq}} has more than {{k}} elements, pop its top (cast .size() to (int)).",
          chunkTpls: ["if ((int){{pq}}.size() > {{k}}) ", "{{pq}}.pop();"],
          chunkAltsTpls: [["if (static_cast<int>({{pq}}.size()) > {{k}}) "], null]
        },
        {
          id: "pq-min-pair-decl",
          subtopicId: "stl-priority-queues",
          tier: 3,
          pool: { pq: ["pq", "minPq", "dijk"] },
          givenTpl: "",
          promptTpl: "Declare a min-heap priority_queue named {{pq}} storing pair<int, int> (use greater<pair<int, int>>).",
          chunkTpls: [
            "priority_queue<pair<int, int>, ",
            "vector<pair<int, int>>, ",
            "greater<pair<int, int>>> {{pq}};"
          ]
        },
        {
          id: "pq-push-pair",
          subtopicId: "stl-priority-queues",
          tier: 3,
          pool: { pq: ["pq", "minPq"], d: ["dist", "d", "cost"], u: ["v", "u", "node"] },
          givenTpl: "priority_queue<pair<int, int>> {{pq}}, int {{d}}, int {{u}}",
          promptTpl: "Push pair {{{d}}, {{u}}} into priority_queue {{pq}} (use .push() with braces).",
          chunkTpls: ["{{pq}}.push(", "{{{d}}, {{u}}});"]
        }
      ]
    }
  ],
  bossTasks: {
    light: [
      {
        id: "boss-stl-light-1",
        topicId: "01_stl_basics",
        subtopicId: "stl-vectors",
        isBoss: true,
        tier: 2,
        givenTpl: "int n, int x",
        promptTpl: "Declare vector<int> v of size n filled with 0, then append x to v (use push_back).",
        chunkTpls: [
          "vector<int> v(n, 0);\n",
          "v.push_back(x);"
        ]
      },
      {
        id: "boss-stl-light-2",
        topicId: "01_stl_basics",
        subtopicId: "stl-priority-queues",
        isBoss: true,
        tier: 2,
        givenTpl: "int x",
        promptTpl: "Declare a min-heap priority_queue<int> named pq (use greater<int>), push x, then declare int mn as pq.top() and pop pq.",
        chunkTpls: [
          "priority_queue<int, vector<int>, greater<int>> pq;\n",
          "pq.push(x);\n",
          "int mn = pq.top(); pq.pop();"
        ]
      },
      {
        id: "boss-stl-light-3",
        topicId: "01_stl_basics",
        subtopicId: "stl-stacks-queues-sets",
        isBoss: true,
        tier: 2,
        givenTpl: "queue<int> q, int nextNode",
        promptTpl: "Read the front of q into int cur, pop q, then push nextNode into q.",
        chunkTpls: [
          "int cur = q.front();\n",
          "q.pop();\n",
          "q.push(nextNode);"
        ]
      },
      {
        id: "boss-stl-light-4",
        topicId: "01_stl_basics",
        subtopicId: "stl-2d-vectors",
        isBoss: true,
        tier: 2,
        givenTpl: "int r, int c",
        promptTpl: "Declare an r by c 2D vector<bool> named vis filled with false, then mark vis[0][0] true.",
        chunkTpls: [
          "vector<vector<bool>> vis(r, vector<bool>(c, false));\n",
          "vis[0][0] = true;"
        ]
      }
    ],
    hard: [
      {
        id: "boss-stl-hard-1",
        topicId: "01_stl_basics",
        subtopicId: "stl-2d-vectors",
        isBoss: true,
        tier: 3,
        givenTpl: "int n, int u, int v, queue<int> q",
        promptTpl: "Declare n-row adjacency list adj, add undirected edge (u, v), then read q.front() into int cur and pop q.",
        chunkTpls: [
          "vector<vector<int>> adj(n);\n",
          "adj[u].push_back(v);\n",
          "adj[v].push_back(u);\n",
          "int cur = q.front();\n",
          "q.pop();"
        ]
      },
      {
        id: "boss-stl-hard-2",
        topicId: "01_stl_basics",
        subtopicId: "stl-priority-queues",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums, int k",
        promptTpl: "Declare min-heap pq (use greater<int>), loop int x over nums pushing x and popping whenever (int)pq.size() > k, then return pq.top().",
        chunkTpls: [
          "priority_queue<int, vector<int>, greater<int>> pq;\n",
          "for (int x : nums) {\n",
          "  pq.push(x);\n",
          "  if ((int)pq.size() > k) pq.pop();\n",
          "}\n",
          "return pq.top();"
        ]
      },
      {
        id: "boss-stl-hard-3",
        topicId: "01_stl_basics",
        subtopicId: "stl-pairs",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<pair<int, int>> intervals",
        promptTpl: "Sort intervals ascending, declare vector<pair<int, int>> res, and for each const auto& [s, e] either push {s, e} if res is empty or res.back().second < s, else extend res.back().second with max.",
        chunkTpls: [
          "sort(intervals.begin(), intervals.end());\n",
          "vector<pair<int, int>> res;\n",
          "for (const auto& [s, e] : intervals) {\n",
          "  if (res.empty() || res.back().second < s) res.push_back({s, e});\n",
          "  else res.back().second = max(res.back().second, e);\n",
          "}"
        ]
      },
      {
        id: "boss-stl-hard-4",
        topicId: "01_stl_basics",
        subtopicId: "stl-stacks-queues-sets",
        isBoss: true,
        tier: 3,
        givenTpl: "vector<int> nums",
        promptTpl: "Declare set<int> seen and stack<int> st; loop int x over nums, and if seen does not contain x (use .count()), insert x into seen and push x onto st.",
        chunkTpls: [
          "set<int> seen; stack<int> st;\n",
          "for (int x : nums) {\n",
          "  if (!seen.count(x)) {\n",
          "    seen.insert(x);\n",
          "    st.push(x);\n",
          "  }\n",
          "}"
        ]
      }
    ]
  }
};
