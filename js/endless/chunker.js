// Explicit chunk loader + fallback tokenizer with span helpers

/**
 * Normalize chunks for a task. Uses explicit chunks when provided and valid,
 * asserting exact join equality. Falls back to simple token chunking otherwise.
 * @param {string} target
 * @param {string[]|null|undefined} explicitChunks
 * @returns {string[]}
 */
export function resolveChunks(target, explicitChunks) {
  if (typeof target !== "string") {
    throw new Error("resolveChunks requires a string target");
  }

  if (Array.isArray(explicitChunks) && explicitChunks.length > 0) {
    const joined = explicitChunks.join("");
    if (joined !== target) {
      throw new Error(
        `Chunk mismatch: explicitChunks.join("")="${joined}" !== target="${target}"`
      );
    }
    return [...explicitChunks];
  }

  return fallbackTokenize(target);
}

/**
 * Fallback tokenizer splitting code on whitespace/punctuation boundaries while
 * preserving every character verbatim so `chunks.join("") === target`.
 */
export function fallbackTokenize(target) {
  if (!target) return [];
  const tokens = target.match(/\n[ \t]*|[A-Za-z0-9_]+(?:->|\.|::)?\s*|[^\sA-Za-z0-9_]+\s*|\s+/g);
  if (!tokens) return [target];
  return tokens.join("") === target ? tokens : [target];
}

/**
 * Compute character index spans `{ index, start, end, text }` for each chunk.
 */
export function buildChunkSpans(chunks) {
  const spans = [];
  let cursor = 0;
  for (let i = 0; i < chunks.length; i++) {
    const text = chunks[i];
    spans.push({
      index: i,
      start: cursor,
      end: cursor + text.length,
      text
    });
    cursor += text.length;
  }
  return spans;
}

/**
 * Find the active chunk span containing `cursor` (or the last span at EOF).
 */
export function getActiveChunk(spans, cursor) {
  if (!spans || spans.length === 0) return null;
  for (let i = 0; i < spans.length; i++) {
    if (cursor < spans[i].end) return spans[i];
  }
  return spans[spans.length - 1];
}
