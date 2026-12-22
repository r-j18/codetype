// Flexible code matcher for instant zero-latency auto-submission in Blitz Mode.
// Normalizes spacing around operators/delimiters, optional `std::` prefixes,
// and optional per-chunk `chunkAlts` via deduplicated prefix matching.

export function normalizeCode(code) {
  let s = String(code || "").trim();
  s = s.replace(/\bstd::/g, "");
  s = s.replace(/\s+/g, " ");
  s = s.replace(/\s*([\(\)\[\]\{\};,<>=+\-*/&|^!?:.])\s*/g, "$1");
  s = s.replace(/>>(?=[a-zA-Z_])/g, ">> ");
  return s;
}

function matchesChunkAlts(normInput, chunks, chunkAlts) {
  if (!Array.isArray(chunks) || !Array.isArray(chunkAlts)) return false;
  // Map normalized prefix -> raw prefix so spaces between chunks (e.g. "int " + "n") are preserved
  let states = new Map([["", ""]]);
  for (let i = 0; i < chunks.length; i++) {
    const options = [chunks[i], ...(Array.isArray(chunkAlts[i]) ? chunkAlts[i] : [])];
    const nextStates = new Map();
    for (const [, rawPrefix] of states) {
      for (const opt of options) {
        const rawCand = rawPrefix + opt;
        const normCand = normalizeCode(rawCand);
        if (normInput.startsWith(normCand) && !nextStates.has(normCand)) {
          nextStates.set(normCand, rawCand);
        }
      }
    }
    if (nextStates.size === 0) return false;
    states = nextStates;
  }
  return states.has(normInput);
}

export function isTaskSolved(input, task) {
  if (!input || !task) return false;
  if (input === task.target) return true;

  const normInput = normalizeCode(input);
  if (normInput === normalizeCode(task.target)) return true;

  if (Array.isArray(task.chunkAlts) && matchesChunkAlts(normInput, task.chunks, task.chunkAlts)) {
    return true;
  }

  if (Array.isArray(task.variants)) {
    for (const v of task.variants) {
      if (normInput === normalizeCode(v)) return true;
    }
  }
  return false;
}
