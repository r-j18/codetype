// Topic 7: Recursion & Backtracking (Band 3 — Pointers & Recursive Thinking)
// 5 subtopics, 20 blueprints, 4 boss tasks

export const TOPIC_07_RECURSION = {
  id: "07_recursion",
  codeId: "cpp-recursion",
  title: "Recursion & Backtracking",
  shortTitle: "Recursion",
  band: 3,
  order: 7,
  subtopics: [
    {
      id: "rec-pow-base",
      topicId: "07_recursion",
      title: "Base Cases & Binary Exponentiation",
      flashcard: {
        syntax: "if (exp & 1) ans = (ans * base) % MOD; base = (base * base) % MOD; exp >>= 1;",
        gotcha: "O(log n) time. For pow(x, n) when n == INT_MIN, cast long long exp = n; BEFORE negating -exp or signed int overflows!",
        useCase: "pow(x, n), Count Good Numbers, modular exponentiation, recursive base guards."
      },
      blueprints: [
        {
          id: "rec-base-push",
          subtopicId: "rec-pow-base",
          tier: 1,
          pool: [
            { key: "i_n_ans",   idx: "i",   n: "n",              ans: "ans", cur: "cur" },
            { key: "idx_n_res", idx: "idx", n: "n",              ans: "res", cur: "path" },
            { key: "i_sz_ans",  idx: "i",   n: "(int)a.size()",  ans: "ans", cur: "path" },
            { key: "idx_sz",    idx: "idx", n: "(int)a.size()",  ans: "res", cur: "cur" }
          ],
          promptTpl: "Write the recursion base case: when {{idx}} == {{n}}, record {{cur}} into {{ans}} and return.",
          chunkTpls: ["if ({{idx}} == {{n}}) ", "{ {{ans}}.push_back({{cur}}); ", "return; }"]
        },
        {
          id: "pow-neg-guard",
          subtopicId: "rec-pow-base",
          tier: 1,
          pool: [
            { key: "x_exp",  x: "x",    n: "exp" },
            { key: "x_nn",   x: "x",    n: "nn" },
            { key: "b_exp",  x: "base", n: "exp" },
            { key: "b_nn",   x: "base", n: "nn" }
          ],
          promptTpl: "Handle negative exponent {{n}} in pow({{x}}, {{n}}) by inverting {{x}} and negating {{n}}.",
          chunkTpls: ["if ({{n}} < 0) ", "{ {{x}} = 1.0 / {{x}}; ", "{{n}} = -{{n}}; }"]
        },
        {
          id: "pow-bin-step",
          subtopicId: "rec-pow-base",
          tier: 2,
          pool: [
            { key: "ans_be", ans: "ans", base: "base", exp: "exp" },
            { key: "res_xn", ans: "res", base: "x",    exp: "n" },
            { key: "ans_xe", ans: "ans", base: "x",    exp: "exp" },
            { key: "res_bn", ans: "res", base: "base", exp: "n" }
          ],
          promptTpl: "Write one binary exponentiation loop step: multiply {{ans}} if {{exp}} is odd, square {{base}}, and halve {{exp}}.",
          chunkTpls: ["if ({{exp}} & 1) {{ans}} *= {{base}}; ", "{{base}} *= {{base}}; ", "{{exp}} >>= 1;"]
        },
        {
          id: "pow-mod-step",
          subtopicId: "rec-pow-base",
          tier: 3,
          pool: [
            { key: "ans_be", ans: "ans", b: "base", e: "exp" },
            { key: "res_ab", ans: "res", b: "a",    e: "b" },
            { key: "ans_ab", ans: "ans", b: "a",    e: "b" },
            { key: "res_be", ans: "res", b: "base", e: "exp" }
          ],
          promptTpl: "Write the odd-exponent modular update on long long {{ans}} and {{b}} under MOD.",
          chunkTpls: ["if ({{e}} & 1) ", "{{ans}} = ({{ans}} * {{b}}) % MOD;"]
        }
      ]
    },
    {
      id: "rec-pick-notpick",
      topicId: "07_recursion",
      title: "Pick / Not-Pick Subsequences",
      flashcard: {
        syntax: "cur.push_back(a[i]); dfs(i + 1); cur.pop_back(); dfs(i + 1);",
        gotcha: "Always undo state (pop_back()) after returning from the pick branch when passing cur by reference! In Combination Sum I (unlimited reuse), recurse on i (NOT i + 1).",
        useCase: "Power Set / Subsets, Subset Sum I, Combination Sum I, Generate Binary Strings / Parentheses."
      },
      blueprints: [
        {
          id: "pick-unpick",
          subtopicId: "rec-pick-notpick",
          tier: 1,
          pool: { cur: ["cur", "path", "ds"], a: ["a", "nums"], fn: ["dfs", "solve"] },
          promptTpl: "Write the Pick branch: push {{a}}[i] to {{cur}}, recurse with {{fn}}(i + 1), and backtrack via pop_back().",
          chunkTpls: ["{{cur}}.push_back({{a}}[i]); ", "{{fn}}(i + 1); ", "{{cur}}.pop_back();"]
        },
        {
          id: "comb-sum-reuse",
          subtopicId: "rec-pick-notpick",
          tier: 2,
          pool: { a: ["a", "cand"], t: ["target", "rem"], fn: ["dfs", "solve"] },
          promptTpl: "In Combination Sum I (reuse allowed), check {{a}}[i] <= {{t}} before picking {{a}}[i] and recursing at SAME index i.",
          chunkTpls: ["if ({{a}}[i] <= {{t}}) ", "{ cur.push_back({{a}}[i]); ", "{{fn}}(i, {{t}} - {{a}}[i]); ", "cur.pop_back(); }"]
        },
        {
          id: "gen-paren-branch",
          subtopicId: "rec-pick-notpick",
          tier: 2,
          pool: [
            { key: "open_dfs",  cur: "cur", fn: "dfs", cond: "open < n",     ch: "'('", call: "open + 1, close", word: "open '('" },
            { key: "close_dfs", cur: "cur", fn: "dfs", cond: "close < open", ch: "')'", call: "open, close + 1", word: "close ')'" },
            { key: "open_gen",  cur: "s",   fn: "gen", cond: "open < n",     ch: "'('", call: "open + 1, close", word: "open '('" },
            { key: "close_gen", cur: "s",   fn: "gen", cond: "close < open", ch: "')'", call: "open, close + 1", word: "close ')'" }
          ],
          promptTpl: "In Generate Parentheses, guard and recurse for adding a {{word}} bracket to {{cur}}.",
          chunkTpls: ["if ({{cond}}) ", "{{fn}}({{cur}} + {{ch}}, ", "{{call}});"]
        },
        {
          id: "subseq-count-ret",
          subtopicId: "rec-pick-notpick",
          tier: 3,
          pool: { fn: ["count", "dfs"], a: ["a", "nums"], s: ["sum", "rem"] },
          promptTpl: "Return the total count of subsequences summing to {{s}} by adding pick and not-pick recursive calls.",
          chunkTpls: ["return {{fn}}(i + 1, {{s}} - {{a}}[i]) ", "+ {{fn}}(i + 1, {{s}});"]
        }
      ]
    },
    {
      id: "rec-loop-dedup",
      topicId: "07_recursion",
      title: "Loop Backtracking & Duplicate Skipping",
      flashcard: {
        syntax: "for (int j = idx; j < n; j++) { if (j > idx && a[j] == a[j - 1]) continue; ... }",
        gotcha: "Sort a first! Use j > idx (NOT j > 0) so the first pick at the current recursion depth is allowed while duplicate siblings at the same depth are skipped.",
        useCase: "Combination Sum II, Subsets II, Palindrome Partitioning, Permutations."
      },
      blueprints: [
        {
          id: "bt-dup-skip",
          subtopicId: "rec-loop-dedup",
          tier: 1,
          pool: [
            { key: "j_idx_a",     j: "j", idx: "idx",   a: "a" },
            { key: "j_idx_nums",  j: "j", idx: "idx",   a: "nums" },
            { key: "i_start_cand",j: "i", idx: "start", a: "cand" },
            { key: "j_idx_cand",  j: "j", idx: "idx",   a: "cand" }
          ],
          promptTpl: "Skip duplicate sibling elements at recursion depth {{idx}} inside loop variable {{j}} over sorted {{a}}.",
          chunkTpls: ["if ({{j}} > {{idx}} && ", "{{a}}[{{j}}] == {{a}}[{{j}} - 1]) ", "continue;"]
        },
        {
          id: "bt-prune-break",
          subtopicId: "rec-loop-dedup",
          tier: 1,
          pool: { a: ["a", "cand"], j: ["j", "i"], t: ["target", "rem"] },
          promptTpl: "Prune the sorted Combination Sum II loop early when {{a}}[{{j}}] exceeds remaining {{t}}.",
          chunkTpls: ["if ({{a}}[{{j}}] > {{t}}) ", "break;"]
        },
        {
          id: "pal-part-branch",
          subtopicId: "rec-loop-dedup",
          tier: 2,
          pool: [
            { key: "s_cur_dfs",   s: "s",   cur: "cur",  fn: "dfs" },
            { key: "s_path_sol",  s: "s",   cur: "path", fn: "solve" },
            { key: "str_cur_dfs", s: "str", cur: "cur",  fn: "dfs" }
          ],
          promptTpl: "In Palindrome Partitioning, if isPal({{s}}, idx, i) is true, push substr, recurse on i + 1, and backtrack.",
          chunkTpls: [
            "if (isPal({{s}}, idx, i)) ",
            "{ {{cur}}.push_back({{s}}.substr(idx, i - idx + 1)); ",
            "{{fn}}(i + 1); {{cur}}.pop_back(); }"
          ]
        },
        {
          id: "perm-swap-bt",
          subtopicId: "rec-loop-dedup",
          tier: 3,
          pool: { a: ["a", "nums"], fn: ["dfs", "permute"] },
          promptTpl: "In-place permutation step: swap {{a}}[idx] with {{a}}[i], recurse on idx + 1, and swap back.",
          chunkTpls: ["swap({{a}}[idx], {{a}}[i]); ", "{{fn}}(idx + 1); ", "swap({{a}}[idx], {{a}}[i]);"]
        }
      ]
    },
    {
      id: "rec-grid-bt",
      topicId: "07_recursion",
      title: "Grid Backtracking & 4-Direction DFS",
      flashcard: {
        syntax: "int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1}; | char tmp = g[r][c]; g[r][c] = '#'; ... g[r][c] = tmp;",
        gotcha: "Always check out-of-bounds BEFORE indexing grid[r][c]. Marking the cell in-place ('#') and restoring it on return avoids allocating a separate vis grid.",
        useCase: "Word Search, Rat in a Maze, Flood Fill / Grid DFS foundations."
      },
      blueprints: [
        {
          id: "grid-oob-guard",
          subtopicId: "rec-grid-bt",
          tier: 1,
          pool: [
            { key: "rc_nm",     r: "r",  c: "c",  n: "n",    m: "m" },
            { key: "nrnc_nm",   r: "nr", c: "nc", n: "n",    m: "m" },
            { key: "rc_rowcol", r: "r",  c: "c",  n: "rows", m: "cols" }
          ],
          promptTpl: "Return false if grid coordinates ({{r}}, {{c}}) are out of bounds for an {{n}} x {{m}} grid.",
          chunkTpls: ["if ({{r}} < 0 || {{c}} < 0 || ", "{{r}} >= {{n}} || {{c}} >= {{m}}) ", "return false;"]
        },
        {
          id: "grid-dir-arrays",
          subtopicId: "rec-grid-bt",
          tier: 1,
          pool: [
            { key: "drdc", dr: "dr", dc: "dc" },
            { key: "dxdy", dr: "dx", dc: "dy" }
          ],
          promptTpl: "Declare 4-directional offset arrays {{dr}} and {{dc}} (up, down, left, right).",
          chunkTpls: ["int {{dr}}[4] = {-1, 1, 0, 0}, ", "{{dc}}[4] = {0, 0, -1, 1};"]
        },
        {
          id: "word-search-guard",
          subtopicId: "rec-grid-bt",
          tier: 2,
          pool: { g: ["board", "grid"], w: ["word", "s"] },
          promptTpl: "Return false if {{g}}[r][c] does not match {{w}}[k] (handles already-visited '#' cells too).",
          chunkTpls: ["if ({{g}}[r][c] != {{w}}[k]) ", "return false;"]
        },
        {
          id: "grid-inplace-mark",
          subtopicId: "rec-grid-bt",
          tier: 3,
          pool: { g: ["board", "grid"], mark: ["'#'", "'0'"] },
          promptTpl: "Save {{g}}[r][c] into char tmp and mark the cell visited in-place with {{mark}}.",
          chunkTpls: ["char tmp = {{g}}[r][c]; ", "{{g}}[r][c] = {{mark}};"]
        }
      ]
    },
    {
      id: "rec-constraints",
      topicId: "07_recursion",
      title: "Constraint Backtracking — N-Queens & Sudoku",
      flashcard: {
        syntax: "col[c] || diag1[r - c + n - 1] || diag2[r + c] | int box = (r / 3) * 3 + (c / 3);",
        gotcha: "Main diagonal has constant r - c (shift by + n - 1 for non-negative index); anti-diagonal has constant r + c. In Sudoku, sub-box iteration uses 3 * (r / 3) + i / 3 and 3 * (c / 3) + i % 3.",
        useCase: "N-Queens (O(1) conflict checks), Sudoku Solver, M-Coloring Problem."
      },
      blueprints: [
        {
          id: "nqueen-conflict",
          subtopicId: "rec-constraints",
          tier: 1,
          pool: [
            { key: "short", col: "col",  d1: "d1",    d2: "d2" },
            { key: "long",  col: "cols", d1: "diag1", d2: "diag2" }
          ],
          promptTpl: "Skip column c in N-Queens if column {{col}}, main diagonal {{d1}} (r - c + n - 1), or anti-diagonal {{d2}} (r + c) is occupied.",
          chunkTpls: ["if ({{col}}[c] || ", "{{d1}}[r - c + n - 1] || ", "{{d2}}[r + c]) ", "continue;"]
        },
        {
          id: "nqueen-toggle",
          subtopicId: "rec-constraints",
          tier: 2,
          pool: [
            { key: "mark",   val: "1", word: "mark" },
            { key: "unmark", val: "0", word: "unmark" }
          ],
          promptTpl: "In N-Queens, {{word}} col[c], d1[r - c + n - 1], and d2[r + c] with {{val}} in one chained assignment.",
          chunkTpls: ["col[c] = ", "d1[r - c + n - 1] = ", "d2[r + c] = {{val}};"]
        },
        {
          id: "sudoku-box-coords",
          subtopicId: "rec-constraints",
          tier: 2,
          pool: [
            { key: "rc",     r: "r",   c: "c" },
            { key: "rowcol", r: "row", c: "col" }
          ],
          promptTpl: "Check if digit d already exists at the i-th cell (0..8) of the 3x3 Sudoku sub-box containing ({{r}}, {{c}}).",
          chunkTpls: ["if (board[3 * ({{r}} / 3) + i / 3]", "[3 * ({{c}} / 3) + i % 3] == d) ", "return false;"]
        },
        {
          id: "sudoku-row-col-check",
          subtopicId: "rec-constraints",
          tier: 3,
          pool: { b: ["board", "grid"], d: ["d", "ch"] },
          promptTpl: "In a single 0..8 loop for Sudoku, return false if {{d}} appears in row r or column c of {{b}}.",
          chunkTpls: ["if ({{b}}[r][i] == {{d}} || ", "{{b}}[i][c] == {{d}}) ", "return false;"]
        }
      ]
    }
  ],
  bossTasks: [
    {
      id: "boss-rec-1",
      topicId: "07_recursion",
      subtopicId: "rec-loop-dedup",
      isBoss: true,
      tier: 3,
      promptTpl: "Write the Combination Sum II backtracking loop from j = idx to n - 1: skip duplicates, prune if cand[j] > rem, recurse on j + 1, and backtrack.",
      chunkTpls: [
        "for (int j = idx; j < n; j++) {\n",
        "    if (j > idx && cand[j] == cand[j - 1]) continue;\n",
        "    if (cand[j] > rem) break;\n",
        "    cur.push_back(cand[j]);\n",
        "    dfs(j + 1, rem - cand[j]);\n",
        "    cur.pop_back();\n",
        "}"
      ]
    },
    {
      id: "boss-rec-2",
      topicId: "07_recursion",
      subtopicId: "rec-grid-bt",
      isBoss: true,
      tier: 3,
      promptTpl: "Word Search DFS body after bounds/char check: save board[r][c], mark '#', recurse in 4 directions with dr/dc, restore board[r][c], and return found.",
      chunkTpls: [
        "char tmp = board[r][c];\n",
        "board[r][c] = '#';\n",
        "bool found = false;\n",
        "for (int d = 0; d < 4; d++) ",
        "found |= dfs(r + dr[d], c + dc[d], k + 1);\n",
        "board[r][c] = tmp;\n",
        "return found;"
      ]
    },
    {
      id: "boss-rec-3",
      topicId: "07_recursion",
      subtopicId: "rec-constraints",
      isBoss: true,
      tier: 3,
      promptTpl: "N-Queens placement block for row r, column c: mark board[r][c] = 'Q' and conflict arrays, recurse to r + 1, then restore all state.",
      chunkTpls: [
        "board[r][c] = 'Q';\n",
        "col[c] = d1[r - c + n - 1] = d2[r + c] = 1;\n",
        "solve(r + 1);\n",
        "col[c] = d1[r - c + n - 1] = d2[r + c] = 0;\n",
        "board[r][c] = '.';"
      ]
    },
    {
      id: "boss-rec-4",
      topicId: "07_recursion",
      subtopicId: "rec-pow-base",
      isBoss: true,
      tier: 3,
      promptTpl: "Write the iterative modular exponentiation while loop (base, exp, MOD) accumulating into long long ans = 1.",
      chunkTpls: [
        "long long ans = 1;\n",
        "while (exp > 0) {\n",
        "    if (exp & 1) ans = (ans * base) % MOD;\n",
        "    base = (base * base) % MOD;\n",
        "    exp >>= 1;\n",
        "}"
      ]
    }
  ]
};
