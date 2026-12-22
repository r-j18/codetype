// Topic 1: C++ STL & Basics (Band 1 — Foundations)
// 5 subtopics: Vectors, 2D Vectors, Pairs & vector<pair>, Stacks/Queues/Sets, Priority Queues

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
        syntax: "vector<int> v(n, 0); | v.push_back(x); | v.size()",
        gotcha: "Use parens (n, val) for size+fill; braces {n, val} create a 2-element vector.",
        useCase: "Dynamic arrays, frequency counts, DP arrays, and resizable lists."
      },
      blueprints: [
        {
          id: "vec-push",
          subtopicId: "stl-vectors",
          tier: 1,
          pool: { v: ["v", "nums", "ans"], x: ["x", "val", "a[i]"] },
          promptTpl: "Append {{x}} to the end of vector {{v}}.",
          chunkTpls: ["{{v}}.push_back(", "{{x}});"]
        },
        {
          id: "vec-size",
          subtopicId: "stl-vectors",
          tier: 1,
          pool: { v: ["v", "nums", "arr"], n: ["n", "sz", "len"] },
          promptTpl: "Store the number of elements in vector {{v}} into int {{n}}.",
          chunkTpls: ["int {{n}} = ", "{{v}}.size();"]
        },
        {
          id: "vec-init-fill",
          subtopicId: "stl-vectors",
          tier: 2,
          pool: [
            { key: "v_n_0",   type: "int",    v: "v",    n: "n", val: "0" },
            { key: "dp_n_m1", type: "int",    v: "dp",   n: "n", val: "-1" },
            { key: "vis_n_f", type: "bool",   v: "vis",  n: "n", val: "false" },
            { key: "cnt_m_0", type: "int",    v: "cnt",  n: "m", val: "0" },
            { key: "arr_n_1", type: "int",    v: "arr",  n: "n", val: "1" }
          ],
          promptTpl: "Declare vector<{{type}}> {{v}} of size {{n}} initialized to {{val}}.",
          chunkTpls: ["vector<{{type}}> ", "{{v}}({{n}}, ", "{{val}});"]
        },
        {
          id: "vec-erase-back",
          subtopicId: "stl-vectors",
          tier: 3,
          pool: { v: ["v", "cur", "path"], res: ["res", "ans"] },
          promptTpl: "Push {{v}} into {{res}}, then remove the last element of {{v}}.",
          chunkTpls: ["{{res}}.push_back({{v}}); ", "{{v}}.pop_back();"]
        }
      ]
    },
    {
      id: "stl-2d-vectors",
      topicId: "01_stl_basics",
      title: "2D Vectors",
      flashcard: {
        syntax: "vector<vector<int>> grid(r, vector<int>(c, 0));",
        gotcha: "Rows first, columns second: grid.size() is rows, grid[0].size() is cols.",
        useCase: "2D matrices, adjacency lists, and dynamic programming tables."
      },
      blueprints: [
        {
          id: "v2d-access",
          subtopicId: "stl-2d-vectors",
          tier: 1,
          pool: { g: ["grid", "mat", "dp"], val: ["0", "1", "x"] },
          promptTpl: "Assign {{val}} to cell (i, j) of 2D vector {{g}}.",
          chunkTpls: ["{{g}}[i][j] = ", "{{val}};"]
        },
        {
          id: "v2d-dims",
          subtopicId: "stl-2d-vectors",
          tier: 1,
          pool: { g: ["grid", "mat"], r: ["r", "n"], c: ["c", "m"] },
          promptTpl: "Store row count {{r}} and column count {{c}} of non-empty 2D vector {{g}}.",
          chunkTpls: ["int {{r}} = {{g}}.size(), ", "{{c}} = {{g}}[0].size();"]
        },
        {
          id: "v2d-init",
          subtopicId: "stl-2d-vectors",
          tier: 2,
          pool: [
            { key: "dp_nm_0",   type: "int",  g: "dp",   r: "n", c: "m", val: "0" },
            { key: "vis_rc_f",  type: "bool", g: "vis",  r: "r", c: "c", val: "false" },
            { key: "grid_nm_1", type: "int",  g: "grid", r: "n", c: "m", val: "-1" },
            { key: "mat_nm_0",  type: "int",  g: "mat",  r: "n", c: "m", val: "0" }
          ],
          promptTpl: "Declare a {{r}} x {{c}} 2D vector {{g}} of {{type}} initialized to {{val}}.",
          chunkTpls: ["vector<vector<{{type}}>> ", "{{g}}({{r}}, ", "vector<{{type}}>({{c}}, {{val}}));"]
        },
        {
          id: "v2d-adj-push",
          subtopicId: "stl-2d-vectors",
          tier: 3,
          pool: { adj: ["adj", "g"], u: ["u", "a"], v: ["v", "b"] },
          promptTpl: "Add undirected edge between {{u}} and {{v}} in adjacency list {{adj}}.",
          chunkTpls: ["{{adj}}[{{u}}].push_back({{v}}); ", "{{adj}}[{{v}}].push_back({{u}});"]
        }
      ]
    },
    {
      id: "stl-pairs",
      topicId: "01_stl_basics",
      title: "Pairs & vector<pair>",
      flashcard: {
        syntax: "pair<int, int> p = {a, b}; | vp.push_back({a, b}); | p.first",
        gotcha: "Pairs compare .first first, then .second. Use .first / .second in T1/T2.",
        useCase: "Coordinates, intervals, (value, index) pairs, and weighted edges."
      },
      blueprints: [
        {
          id: "pair-read-field",
          subtopicId: "stl-pairs",
          tier: 1,
          pool: { p: ["p", "cur", "item"], field: ["first", "second"], x: ["x", "val"] },
          promptTpl: "Read .{{field}} of pair {{p}} into int {{x}}.",
          chunkTpls: ["int {{x}} = ", "{{p}}.{{field}};"]
        },
        {
          id: "pair-make",
          subtopicId: "stl-pairs",
          tier: 1,
          pool: { p: ["p", "cur"], a: ["a", "u"], b: ["b", "v"] },
          promptTpl: "Declare pair<int, int> {{p}} initialized to {{{a}}, {{b}}}.",
          chunkTpls: ["pair<int, int> {{p}} = ", "{{{a}}, {{b}}};"]
        },
        {
          id: "vp-push",
          subtopicId: "stl-pairs",
          tier: 2,
          pool: { vp: ["vp", "edges", "intervals"], a: ["a", "u", "l"], b: ["b", "v", "r"] },
          promptTpl: "Push pair {{{a}}, {{b}}} into vector<pair<int, int>> {{vp}}.",
          chunkTpls: ["{{vp}}.push_back(", "{{{a}}, {{b}}});"]
        },
        {
          id: "vp-loop-first",
          subtopicId: "stl-pairs",
          tier: 3,
          pool: { vp: ["vp", "items"], sum: ["sum", "total"] },
          promptTpl: "Write a range-for header unpacking each pair in {{vp}} into [a, b] by const reference.",
          chunkTpls: ["for (const auto& ", "[a, b] : ", "{{vp}})"]
        }
      ]
    },
    {
      id: "stl-stacks-queues-sets",
      topicId: "01_stl_basics",
      title: "Stacks, Queues & Sets",
      flashcard: {
        syntax: "int u = q.front(); q.pop(); | if (st.count(x))",
        gotcha: ".pop() returns void! Always read .top() (stack) or .front() (queue) before popping.",
        useCase: "BFS (queue), DFS/monotonic stack (stack), membership & dedup (set)."
      },
      blueprints: [
        {
          id: "adapter-empty",
          subtopicId: "stl-stacks-queues-sets",
          tier: 1,
          pool: { c: ["st", "q", "s"], res: ["ok", "isEmpty"] },
          promptTpl: "Check if container {{c}} is empty and store in bool {{res}}.",
          chunkTpls: ["bool {{res}} = ", "{{c}}.empty();"]
        },
        {
          id: "q-front-pop",
          subtopicId: "stl-stacks-queues-sets",
          tier: 2,
          pool: { q: ["q", "bfs"], u: ["u", "cur", "node"] },
          promptTpl: "Read front of queue<int> {{q}} into int {{u}} and pop it.",
          chunkTpls: ["int {{u}} = {{q}}.front(); ", "{{q}}.pop();"]
        },
        {
          id: "st-top-pop",
          subtopicId: "stl-stacks-queues-sets",
          tier: 2,
          pool: { st: ["st", "stk"], x: ["x", "topVal"] },
          promptTpl: "Read top of stack<int> {{st}} into int {{x}} and pop it.",
          chunkTpls: ["int {{x}} = {{st}}.top(); ", "{{st}}.pop();"]
        },
        {
          id: "set-find-guard",
          subtopicId: "stl-stacks-queues-sets",
          tier: 3,
          pool: { st: ["st", "seen"], x: ["x", "val"] },
          flipPool: "EXIST_FLIPS",
          promptTpl: "Write an if-header checking if {{x}} {{stateWord}} set {{st}} using find().",
          chunkTpls: ["if ({{st}}.find({{x}}) ", "{{op}} ", "{{st}}.end())"]
        }
      ]
    },
    {
      id: "stl-priority-queues",
      topicId: "01_stl_basics",
      title: "Priority Queues",
      flashcard: {
        syntax: "priority_queue<int> pq; | priority_queue<int, vector<int>, greater<int>> minPq;",
        gotcha: "Default priority_queue is a MAX-heap! Use greater<int> for a MIN-heap.",
        useCase: "K-th largest/smallest, Dijkstra, top-K elements, greedy scheduling."
      },
      blueprints: [
        {
          id: "pq-max-decl",
          subtopicId: "stl-priority-queues",
          tier: 1,
          pool: { pq: ["pq", "maxHeap", "h"], type: ["int", "string"] },
          promptTpl: "Declare a max-heap priority_queue {{pq}} storing {{type}}.",
          chunkTpls: ["priority_queue<{{type}}> ", "{{pq}};"]
        },
        {
          id: "pq-push-top",
          subtopicId: "stl-priority-queues",
          tier: 1,
          pool: { pq: ["pq", "maxHeap"], x: ["x", "val"] },
          promptTpl: "Push {{x}} into priority_queue {{pq}}.",
          chunkTpls: ["{{pq}}.push(", "{{x}});"]
        },
        {
          id: "pq-min-decl",
          subtopicId: "stl-priority-queues",
          tier: 2,
          pool: { pq: ["minPq", "pq", "minHeap"] },
          promptTpl: "Declare a min-heap priority_queue of int named {{pq}}.",
          chunkTpls: ["priority_queue<int, ", "vector<int>, ", "greater<int>> {{pq}};"]
        },
        {
          id: "pq-pair-top",
          subtopicId: "stl-priority-queues",
          tier: 2,
          pool: { pq: ["pq", "minPq"], d: ["d", "dist"], u: ["u", "node"] },
          promptTpl: "Read .first into {{d}} and .second into {{u}} from top of pair priority_queue {{pq}} and pop it.",
          chunkTpls: ["int {{d}} = {{pq}}.top().first; ", "int {{u}} = {{pq}}.top().second; ", "{{pq}}.pop();"]
        },
        {
          id: "pq-k-cap",
          subtopicId: "stl-priority-queues",
          tier: 3,
          pool: { pq: ["minPq", "pq"], k: ["k", "K"] },
          promptTpl: "If priority_queue {{pq}} exceeds size {{k}}, pop the top element.",
          chunkTpls: ["if ((int){{pq}}.size() > {{k}}) ", "{{pq}}.pop();"]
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
        promptTpl: "Declare vector<int> v of size n filled with 0, then push x to the back.",
        chunkTpls: ["vector<int> v(n, 0);\n", "v.push_back(x);"]
      },
      {
        id: "boss-stl-light-2",
        topicId: "01_stl_basics",
        subtopicId: "stl-priority-queues",
        isBoss: true,
        tier: 2,
        promptTpl: "Declare a min-heap priority_queue<int> named pq, push x, then read its top into int mn and pop.",
        chunkTpls: [
          "priority_queue<int, vector<int>, greater<int>> pq;\n",
          "pq.push(x);\n",
          "int mn = pq.top(); pq.pop();"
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
        promptTpl: "Build an n-node adjacency list adj, add undirected edge (u, v), then BFS-pop front node cur from queue q.",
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
        promptTpl: "Maintain a min-heap pq of size at most k over vector nums and return the k-th largest element.",
        chunkTpls: [
          "priority_queue<int, vector<int>, greater<int>> pq;\n",
          "for (int x : nums) {\n",
          "    pq.push(x);\n",
          "    if ((int)pq.size() > k) pq.pop();\n",
          "}\n",
          "return pq.top();"
        ]
      }
    ]
  }
};
