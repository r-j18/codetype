// Flexible code matcher for instant zero-latency auto-submission.
// Normalizes spacing around operators/delimiters and optional `std::` prefixes.

export function normalizeCode(code, lang) {
  let s = code.trim();
  if (lang === "cpp") {
    s = s.replace(/\bstd::/g, "");
  }
  // Collapse whitespace
  s = s.replace(/\s+/g, " ");
  // Remove spaces around common punctuation/operators
  s = s.replace(/\s*([\(\)\[\]\{\};,<>=+\-*/&|^!?:.])\s*/g, "$1");
  // Preserve space between template-close `>>` and identifier where needed
  s = s.replace(/>>(?=[a-zA-Z_])/g, ">> ");
  return s;
}

export function isTaskSolved(input, task, lang) {
  if (!input) return false;
  // Exact match (fast path for ghost-text typing)
  if (input === task.target) return true;

  const normInput = normalizeCode(input, lang);
  if (normInput === normalizeCode(task.target, lang)) return true;

  if (Array.isArray(task.variants)) {
    for (const v of task.variants) {
      if (normInput === normalizeCode(v, lang)) return true;
    }
  }
  return false;
}
