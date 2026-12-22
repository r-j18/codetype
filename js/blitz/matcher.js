// Flexible code matcher for instant zero-latency auto-submission in Blitz Mode.
// Normalizes spacing around operators/delimiters and optional `std::` prefixes.

export function normalizeCode(code) {
  let s = String(code || "").trim();
  s = s.replace(/\bstd::/g, "");
  // Collapse whitespace
  s = s.replace(/\s+/g, " ");
  // Remove spaces around common punctuation/operators
  s = s.replace(/\s*([\(\)\[\]\{\};,<>=+\-*/&|^!?:.])\s*/g, "$1");
  // Preserve space between template-close `>>` and identifier where needed
  s = s.replace(/>>(?=[a-zA-Z_])/g, ">> ");
  return s;
}

export function isTaskSolved(input, task) {
  if (!input || !task) return false;
  // Exact match (fast path for ghost-text typing)
  if (input === task.target) return true;

  const normInput = normalizeCode(input);
  if (normInput === normalizeCode(task.target)) return true;

  if (Array.isArray(task.variants)) {
    for (const v of task.variants) {
      if (normInput === normalizeCode(v)) return true;
    }
  }
  return false;
}
