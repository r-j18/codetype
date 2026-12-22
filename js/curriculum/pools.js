// Shared semantic variable bundles & logic/operator-flip dictionaries
// Aligned with curriculum.md (v1 Redesigned)

export const VEC_INIT_BUNDLES = [
  { key: "v_zero",    type: "int",  name: "v",   size: "n", init: "0" },
  { key: "arr_neg",   type: "int",  name: "arr", size: "n", init: "-1" },
  { key: "cnt_zero",  type: "int",  name: "cnt", size: "m", init: "0" },
  { key: "vis_false", type: "bool", name: "vis", size: "n", init: "false" },
  { key: "row_dot",   type: "char", name: "row", size: "m", init: "'.'" }
];

export const VEC_BUNDLES = VEC_INIT_BUNDLES;

export const GRID_BUNDLES = [
  { key: "g_nm",     type: "int",  name: "g",     r: "n", c: "m", init: "0" },
  { key: "mat_rc",   type: "int",  name: "mat",   r: "r", c: "c", init: "-1" },
  { key: "vis_nm",   type: "bool", name: "vis",   r: "n", c: "m", init: "false" },
  { key: "board_ch", type: "char", name: "board", r: "n", c: "m", init: "'.'" }
];

export const PAIR_BUNDLES = [
  { key: "ii_p",    t1: "int",    t2: "int", name: "p",     a: "x",     b: "y",     vp: "vp" },
  { key: "ii_val",  t1: "int",    t2: "int", name: "item",  a: "val",   b: "idx",   vp: "nums" },
  { key: "ii_iv",   t1: "int",    t2: "int", name: "iv",    a: "start", b: "end",   vp: "intervals" },
  { key: "si_user", t1: "string", t2: "int", name: "entry", a: "name",  b: "score", vp: "users" }
];

export const ORDER_FLIPS = [
  { key: "asc",  op: "<", dirWord: "ascending" },
  { key: "desc", op: ">", dirWord: "descending" }
];

export const EXIST_FLIPS = [
  { key: "exists",  op: "!=", stateWord: "is in" },
  { key: "missing", op: "==", stateWord: "is NOT in" }
];

export const POOLS = {
  VEC_INIT_BUNDLES,
  VEC_BUNDLES,
  GRID_BUNDLES,
  PAIR_BUNDLES,
  ORDER_FLIPS,
  EXIST_FLIPS
};
