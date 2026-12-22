// Shared semantic variable bundles & logic/operator-flip dictionaries
// Every bundle pool has 12–16 coherent semantic entries for high drill variety.

export const VEC_INIT_BUNDLES = [
  { key: "v_zero",      type: "int",    name: "v",      size: "n", init: "0" },
  { key: "arr_neg",     type: "int",    name: "arr",    size: "n", init: "-1" },
  { key: "cnt_zero",    type: "int",    name: "cnt",    size: "m", init: "0" },
  { key: "dp_neg",      type: "int",    name: "dp",     size: "n", init: "-1" },
  { key: "dist_inf",    type: "int",    name: "dist",   size: "n", init: "INT_MAX" },
  { key: "pref_zero",   type: "int",    name: "pref",   size: "n", init: "0" },
  { key: "parent_neg",  type: "int",    name: "parent", size: "n", init: "-1" },
  { key: "rank_zero",   type: "int",    name: "rank",   size: "n", init: "0" },
  { key: "vis_false",   type: "bool",   name: "vis",    size: "n", init: "false" },
  { key: "seen_false",  type: "bool",   name: "seen",   size: "m", init: "false" },
  { key: "used_false",  type: "bool",   name: "used",   size: "n", init: "false" },
  { key: "row_dot",     type: "char",   name: "row",    size: "m", init: "'.'" },
  { key: "ans_empty",   type: "string", name: "ans",    size: "k", init: "\"\"" },
  { key: "score_zero",  type: "int",    name: "scores", size: "n", init: "0" }
];

export const VEC_BUNDLES = VEC_INIT_BUNDLES;

export const GRID_BUNDLES = [
  { key: "g_nm",       type: "int",  name: "g",      r: "n", c: "m", init: "0" },
  { key: "mat_rc",     type: "int",  name: "mat",    r: "r", c: "c", init: "-1" },
  { key: "grid_nm",    type: "int",  name: "grid",   r: "n", c: "m", init: "0" },
  { key: "dp_nm",      type: "int",  name: "dp",     r: "n", c: "m", init: "-1" },
  { key: "memo_rc",    type: "int",  name: "memo",   r: "r", c: "c", init: "-1" },
  { key: "dist_nm",    type: "int",  name: "dist",   r: "n", c: "m", init: "INT_MAX" },
  { key: "cost_rc",    type: "int",  name: "cost",   r: "r", c: "c", init: "0" },
  { key: "table_nm",   type: "int",  name: "table",  r: "n", c: "m", init: "0" },
  { key: "vis_nm",     type: "bool", name: "vis",    r: "n", c: "m", init: "false" },
  { key: "seen_rc",    type: "bool", name: "seen",   r: "r", c: "c", init: "false" },
  { key: "mark_nm",    type: "bool", name: "mark",   r: "n", c: "m", init: "false" },
  { key: "board_ch",   type: "char", name: "board",  r: "n", c: "m", init: "'.'" },
  { key: "canvas_ch",  type: "char", name: "canvas", r: "r", c: "c", init: "'#'" }
];

export const PAIR_BUNDLES = [
  { key: "ii_p",      t1: "int",    t2: "int",    name: "p",      a: "x",     b: "y",      vp: "vp" },
  { key: "ii_val",    t1: "int",    t2: "int",    name: "item",   a: "val",   b: "idx",    vp: "nums" },
  { key: "ii_iv",     t1: "int",    t2: "int",    name: "iv",     a: "start", b: "end",    vp: "intervals" },
  { key: "ii_edge",   t1: "int",    t2: "int",    name: "edge",   a: "u",     b: "v",      vp: "edges" },
  { key: "ii_dist",   t1: "int",    t2: "int",    name: "node",   a: "dist",  b: "u",      vp: "nodes" },
  { key: "ii_cell",   t1: "int",    t2: "int",    name: "cell",   a: "r",     b: "c",      vp: "cells" },
  { key: "ii_range",  t1: "int",    t2: "int",    name: "seg",    a: "l",     b: "r",      vp: "ranges" },
  { key: "ii_pt",     t1: "int",    t2: "int",    name: "pt",     a: "x",     b: "y",      vp: "points" },
  { key: "ii_task",   t1: "int",    t2: "int",    name: "job",    a: "profit", b: "dead",  vp: "jobs" },
  { key: "ii_wt",     t1: "int",    t2: "int",    name: "cur",    a: "wt",    b: "to",     vp: "adj" },
  { key: "si_user",   t1: "string", t2: "int",    name: "entry",  a: "name",  b: "score",  vp: "users" },
  { key: "si_word",   t1: "string", t2: "int",    name: "wc",     a: "word",  b: "cnt",    vp: "counts" },
  { key: "is_id",     t1: "int",    t2: "string", name: "rec",    a: "id",    b: "label",  vp: "records" }
];

export const HASH_BUNDLES = [
  { key: "mp_ii",     mp: "mp",      kt: "int",    vt: "int",    k: "x",    v: "val",   st: "seen",    arr: "nums" },
  { key: "freq_ii",   mp: "freq",    kt: "int",    vt: "int",    k: "num",  v: "cnt",   st: "vis",     arr: "arr" },
  { key: "cnt_ii",    mp: "cnt",     kt: "int",    vt: "int",    k: "x",    v: "c",     st: "used",    arr: "a" },
  { key: "pos_ii",    mp: "pos",     kt: "int",    vt: "int",    k: "val",  v: "idx",   st: "seen",    arr: "nums" },
  { key: "idx_ii",    mp: "idxMap",  kt: "int",    vt: "int",    k: "key",  v: "i",     st: "present", arr: "nums" },
  { key: "last_ii",   mp: "lastPos", kt: "int",    vt: "int",    k: "x",    v: "idx",   st: "visited", arr: "a" },
  { key: "memo_ii",   mp: "memo",    kt: "int",    vt: "int",    k: "id",   v: "res",   st: "done",    arr: "ids" },
  { key: "bal_ii",    mp: "balance", kt: "int",    vt: "int",    k: "sum",  v: "ways",  st: "seen",    arr: "nums" },
  { key: "pref_ii",   mp: "prefCnt", kt: "int",    vt: "int",    k: "sum",  v: "cnt",   st: "seen",    arr: "nums" },
  { key: "mp_si",     mp: "mp",      kt: "string", vt: "int",    k: "word", v: "cnt",   st: "seen",    arr: "words" },
  { key: "freq_si",   mp: "freq",    kt: "string", vt: "int",    k: "tok",  v: "c",     st: "vis",     arr: "tokens" },
  { key: "dict_ss",   mp: "dict",    kt: "string", vt: "string", k: "key",  v: "val",   st: "known",   arr: "keys" },
  { key: "scores_si", mp: "scores",  kt: "string", vt: "int",    k: "name", v: "pts",   st: "active",  arr: "names" },
  { key: "cache_ii",  mp: "cache",   kt: "int",    vt: "int",    k: "key",  v: "val",   st: "cached",  arr: "keys" }
];

export const BS_BUNDLES = [
  { key: "lr_mid_ans",    l: "l",    r: "r",     m: "mid", ans: "ans",    a: "nums",   t: "target" },
  { key: "lohi_mid_ans",  l: "lo",   r: "hi",    m: "mid", ans: "ans",    a: "arr",    t: "target" },
  { key: "lr_mid_res",    l: "l",    r: "r",     m: "mid", ans: "res",    a: "a",      t: "x" },
  { key: "left_right",    l: "left", r: "right", m: "mid", ans: "pos",    a: "nums",   t: "val" },
  { key: "lohi_m_first",  l: "lo",   r: "hi",    m: "m",   ans: "first",  a: "nums",   t: "target" },
  { key: "lohi_mid_last", l: "lo",   r: "hi",    m: "mid", ans: "last",   a: "arr",    t: "key" },
  { key: "lr_mid_idx",    l: "l",    r: "r",     m: "mid", ans: "idx",    a: "sorted", t: "target" },
  { key: "lohi_mid_best", l: "lo",   r: "hi",    m: "mid", ans: "best",   a: "vals",   t: "k" },
  { key: "start_end",     l: "st",   r: "en",    m: "mid", ans: "ans",    a: "a",      t: "target" },
  { key: "low_high_ans",  l: "low",  r: "high",  m: "mid", ans: "ans",    a: "nums",   t: "goal" },
  { key: "lr_mid_bound",  l: "l",    r: "r",     m: "mid", ans: "bound",  a: "data",   t: "limit" },
  { key: "lohi_m_ans",    l: "lo",   r: "hi",    m: "m",   ans: "ans",    a: "arr",    t: "x" }
];

export const SW_BUNDLES = [
  { key: "lr_winsum",   l: "l",    r: "r",     sum: "winSum", best: "best",   a: "nums",   k: "k",   s: "s" },
  { key: "lr_sum_ans",  l: "l",    r: "r",     sum: "sum",    best: "ans",    a: "arr",    k: "k",   s: "str" },
  { key: "lr_cur_mx",   l: "l",    r: "r",     sum: "cur",    best: "mx",     a: "a",      k: "k",   s: "s" },
  { key: "lr_wsum_len", l: "l",    r: "r",     sum: "wSum",   best: "bestLen", a: "nums",  k: "k",   s: "text" },
  { key: "ij_sum_best", l: "i",    r: "j",     sum: "winSum", best: "best",   a: "nums",   k: "k",   s: "s" },
  { key: "lr_cur_min",  l: "l",    r: "r",     sum: "winSum", best: "minLen", a: "nums",   k: "k",   s: "s" },
  { key: "lr_tot_max",  l: "l",    r: "r",     sum: "total",  best: "maxSum", a: "arr",    k: "k",   s: "word" },
  { key: "ab_sum_ans",  l: "left", r: "right", sum: "winSum", best: "ans",    a: "nums",   k: "len", s: "s" },
  { key: "lr_acc_best", l: "l",    r: "r",     sum: "acc",    best: "best",   a: "a",      k: "m",   s: "s" },
  { key: "ij_cur_ans",  l: "i",    r: "j",     sum: "curSum", best: "ans",    a: "vals",   k: "k",   s: "str" },
  { key: "lr_sum_maxl", l: "l",    r: "r",     sum: "cur",    best: "maxLen", a: "nums",   k: "k",   s: "s" },
  { key: "lr_run_best", l: "l",    r: "r",     sum: "runSum", best: "best",   a: "nums",   k: "w",   s: "s" }
];

export const BIT_MATH_BUNDLES = [
  { key: "n_mask_bit",   n: "n",   x: "x",   mask: "mask",  bit: "bit", rem: "rem", ans: "ans", k: "k" },
  { key: "num_d_res",    n: "num", x: "x",   mask: "mask",  bit: "i",   rem: "d",   ans: "res", k: "pos" },
  { key: "val_flag_b",   n: "val", x: "tmp", mask: "flags", bit: "b",   rem: "rem", ans: "ans", k: "k" },
  { key: "a_bits_pos",   n: "a",   x: "b",   mask: "bits",  bit: "pos", rem: "r",   ans: "res", k: "k" },
  { key: "n_state_i",    n: "n",   x: "y",   mask: "state", bit: "i",   rem: "dig", ans: "rev", k: "b" },
  { key: "m_mask_k",     n: "m",   x: "v",   mask: "mask",  bit: "b",   rem: "rem", ans: "cnt", k: "k" },
  { key: "num_m_bit",    n: "num", x: "cur", mask: "m",     bit: "bit", rem: "d",   ans: "ans", k: "j" },
  { key: "x_mask_p",     n: "x",   x: "n",   mask: "mask",  bit: "bit", rem: "rem", ans: "out", k: "p" },
  { key: "n_bm_bit",     n: "n",   x: "a",   mask: "bm",    bit: "bit", rem: "mod", ans: "sum", k: "k" },
  { key: "val_mask_idx", n: "val", x: "num", mask: "mask",  bit: "bit", rem: "r",   ans: "ans", k: "idx" },
  { key: "t_mask_i",     n: "t",   x: "x",   mask: "vis",   bit: "bit", rem: "rem", ans: "res", k: "i" },
  { key: "n_dp_bit",     n: "n",   x: "k",   mask: "s",     bit: "bit", rem: "d",   ans: "ans", k: "b" },
  { key: "num_f_pos",    n: "num", x: "val", mask: "flag",  bit: "bit", rem: "rem", ans: "rev", k: "pos" },
  { key: "z_mask_k",     n: "z",   x: "x",   mask: "mask",  bit: "bit", rem: "r",   ans: "cnt", k: "k" }
];

export const LL_BUNDLES = [
  { key: "head_cur",     head: "head",  cur: "cur",   prev: "prev", nxt: "nxt",  slow: "slow", fast: "fast", dummy: "dummy", val: "val" },
  { key: "h_p_q",        head: "h",     cur: "p",     prev: "pre",  nxt: "tmp",  slow: "s",    fast: "f",    dummy: "dum",   val: "x" },
  { key: "list_node",    head: "head",  cur: "node",  prev: "prev", nxt: "next", slow: "slow", fast: "fast", dummy: "dummy", val: "target" },
  { key: "root_curr",    head: "head",  cur: "curr",  prev: "prev", nxt: "nxt",  slow: "slow", fast: "fast", dummy: "sentinel", val: "v" },
  { key: "l1_cur",       head: "l1",    cur: "cur",   prev: "prev", nxt: "nxt",  slow: "slow", fast: "fast", dummy: "dummy", val: "x" },
  { key: "l2_ptr",       head: "l2",    cur: "ptr",   prev: "prev", nxt: "nxt",  slow: "slow", fast: "fast", dummy: "head0", val: "val" },
  { key: "head_it",      head: "head",  cur: "it",    prev: "back", nxt: "fwd",  slow: "slow", fast: "fast", dummy: "dummy", val: "key" },
  { key: "list_runner",  head: "list",  cur: "cur",   prev: "prev", nxt: "nxt",  slow: "slow", fast: "fast", dummy: "dummy", val: "val" },
  { key: "head_tmp",     head: "head",  cur: "tmp",   prev: "prev", nxt: "nxt",  slow: "slow", fast: "fast", dummy: "dummy", val: "k" },
  { key: "start_cur",    head: "start", cur: "cur",   prev: "prev", nxt: "nxt",  slow: "tort", fast: "hare", dummy: "dummy", val: "val" },
  { key: "head_tail",    head: "head",  cur: "tail",  prev: "prev", nxt: "nxt",  slow: "slow", fast: "fast", dummy: "dummy", val: "x" },
  { key: "h_walker",     head: "head",  cur: "p",     prev: "prev", nxt: "q",    slow: "slow", fast: "fast", dummy: "base",  val: "val" },
  { key: "head_a",       head: "headA", cur: "a",     prev: "prev", nxt: "nxt",  slow: "slow", fast: "fast", dummy: "dummy", val: "v" },
  { key: "head_b",       head: "headB", cur: "b",     prev: "prev", nxt: "nxt",  slow: "slow", fast: "fast", dummy: "dummy", val: "val" }
];

export const ORDER_FLIPS = [
  { key: "asc",  op: "<", dirWord: "ascending" },
  { key: "desc", op: ">", dirWord: "descending" }
];

export const EXIST_FLIPS = [
  { key: "exists",  op: "!=", stateWord: "is in" },
  { key: "missing", op: "==", stateWord: "is NOT in" }
];

export const MINMAX_FLIPS = [
  { key: "max", fn: "max", word: "maximum" },
  { key: "min", fn: "min", word: "minimum" }
];

export const BOUND_FLIPS = [
  { key: "lower", fn: "lower_bound", cmpWord: "first element >= " },
  { key: "upper", fn: "upper_bound", cmpWord: "first element > " }
];

export const BIT_VAL_FLIPS = [
  { key: "set",   op: "!=", word: "IS set (1)" },
  { key: "clear", op: "==", word: "is CLEAR (0)" }
];

export const POOLS = {
  VEC_INIT_BUNDLES,
  VEC_BUNDLES,
  GRID_BUNDLES,
  PAIR_BUNDLES,
  HASH_BUNDLES,
  BS_BUNDLES,
  SW_BUNDLES,
  BIT_MATH_BUNDLES,
  LL_BUNDLES,
  ORDER_FLIPS,
  EXIST_FLIPS,
  MINMAX_FLIPS,
  BOUND_FLIPS,
  BIT_VAL_FLIPS
};
