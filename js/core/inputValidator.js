// Forgiving Chunk Engine
// - Free typing & Backspace within active chunkBuffer (mismatches shown in muted red)
// - Damerau-Levenshtein editDist(a, b): 1-edit typos stay red with zero penalty
// - Chunk Rescue triggers on:
//     * editDist >= 2 on a wrong delimiter commit
//     * editDist >= 3 mid-word drift
//     * manual Tab
// - On trigger: auto-clear chunkBuffer, reveal active chunk ghost, max 1 rescue/chunk
// - Multiline Newline + Indent: when the next expected char is `\n`, pressing Space
//   (or Enter) commits `\n` plus all leading indentation spaces on the next line,
//   placing the cursor straight at the first non-space code character.

import { resolveChunks, buildChunkSpans, getActiveChunk } from "../endless/chunker.js";

export const IGNORED_KEYS = new Set([
  "Shift",
  "Control",
  "Alt",
  "Meta",
  "CapsLock",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "Home",
  "End",
  "PageUp",
  "PageDown",
  "Escape",
  "Insert",
  "NumLock",
  "ScrollLock",
  "Pause",
  "ContextMenu",
  "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12"
]);

const DELIMITERS = new Set([";", ")", "}", "]", ",", "\n", "("]);
export const AUTO_FILL_TOKENS = [
  "->", "::", "<<", ">>", "==", "!=", "<=", ">=", "++", "--", "&&", "||",
  "+=", "-=", "*=", "/=", "%=",
  "=", ";", "(", ")", "{", "}", "<", ">", "[", "]", "_", ".", ",",
  "+", "-", "*", "/", "%", "!", "&", "|", "^", "~", "?", ":", "'", '"', "\\"
];

/**
 * Optimal String Alignment / Damerau-Levenshtein distance.
 * Counts adjacent transpositions (e.g. "psuh" vs "push") as 1 edit.
 */
export function editDist(a, b) {
  const n = a.length;
  const m = b.length;
  if (n === 0) return m;
  if (m === 0) return n;

  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 0; i <= n; i++) dp[i][0] = i;
  for (let j = 0; j <= m; j++) dp[0][j] = j;

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        dp[i - 1][j] + 1,       // deletion
        dp[i][j - 1] + 1,       // insertion
        dp[i - 1][j - 1] + cost // substitution
      );
      if (
        i > 1 &&
        j > 1 &&
        a[i - 1] === b[j - 2] &&
        a[i - 2] === b[j - 1]
      ) {
        val = Math.min(val, dp[i - 2][j - 2] + 1); // transposition
      }
      dp[i][j] = val;
    }
  }
  return dp[n][m];
}

export function createValidator(target, explicitChunks = null, options = {}) {
  const chunks = resolveChunks(target, explicitChunks);
  const spans = buildChunkSpans(chunks);
  const initialSpan = getActiveChunk(spans, 0);

  const state = {
    target,
    chunks,
    spans,
    cursor: 0, // exact index in `target` of next uncommitted character
    typed: "", // exact prefix `target.slice(0, cursor)`
    chunkBuffer: "",
    activeChunkIndex: initialSpan ? initialSpan.index : 0,
    totalStrikes: 0,
    showGhost: false,
    wasRescued: false,
    rescuedChunks: new Set(),
    symbolAutoFill: Boolean(options.symbolAutoFill),
    complete: target.length === 0
  };

  function syncActiveChunk() {
    const nextSpan = getActiveChunk(state.spans, state.cursor);
    state.activeChunkIndex = nextSpan ? nextSpan.index : Math.max(0, state.spans.length - 1);
    if (state.cursor >= state.target.length) {
      state.complete = true;
    }
  }

  /**
   * Commit `\n` plus any consecutive leading spaces on the next line.
   */
  function commitNewlineAndIndent(fromIndex) {
    let nextCursor = fromIndex + 1;
    while (nextCursor < state.target.length && state.target[nextCursor] === " ") {
      nextCursor += 1;
    }
    const committed = state.target.slice(state.cursor, nextCursor);
    state.typed += committed;
    state.cursor = nextCursor;
    state.chunkBuffer = "";
    state.showGhost = false;
    syncActiveChunk();
    return committed;
  }

  function matchAutoFillToken(pos) {
    for (const tok of AUTO_FILL_TOKENS) {
      if (state.target.startsWith(tok, pos)) {
        return tok;
      }
    }
    return null;
  }

  /**
   * Space-triggered Smart Symbol Auto-Fill:
   * Consumes contiguous symbol tokens, optionally chaining `\n + indent`
   * or a single trailing `' '` after `,` or `;`.
   */
  function commitSymbolAutoFill(fromIndex) {
    let pos = fromIndex;
    let lastTok = null;
    while (pos < state.target.length) {
      const tok = matchAutoFillToken(pos);
      if (!tok) break;
      lastTok = tok;
      pos += tok.length;
    }

    if (pos === fromIndex) return null;

    // Chain 1: If the filled run lands directly on `\n`, commit `\n` + leading spaces
    if (pos < state.target.length && state.target[pos] === "\n") {
      pos += 1;
      while (pos < state.target.length && state.target[pos] === " ") {
        pos += 1;
      }
    } else if ((lastTok === "," || lastTok === ";") && state.target[pos] === " ") {
      // Chain 2: Consume single post-punctuation space after `,` or `;`
      pos += 1;
    }

    const committed = state.target.slice(state.cursor, pos);
    state.typed += committed;
    state.cursor = pos;
    state.chunkBuffer = "";
    state.showGhost = false;
    syncActiveChunk();
    return committed;
  }

  function triggerRescue() {
    state.chunkBuffer = "";
    state.showGhost = true;
    state.wasRescued = true;
    if (!state.rescuedChunks.has(state.activeChunkIndex)) {
      state.rescuedChunks.add(state.activeChunkIndex);
      state.totalStrikes += 1;
    }
    return {
      action: "rescue",
      revealedGhost: true,
      totalStrikes: state.totalStrikes
    };
  }

  return {
    strategyName: "forgiving_chunk",

    setSymbolAutoFill(enabled) {
      state.symbolAutoFill = Boolean(enabled);
    },

    processKey(key) {
      if (state.complete) {
        return { action: "ignore", reason: "complete" };
      }

      if (IGNORED_KEYS.has(key)) {
        return { action: "ignore", reason: "modifier" };
      }

      const activeSpan = getActiveChunk(state.spans, state.cursor);
      if (!activeSpan) {
        return { action: "ignore", reason: "no-chunk" };
      }

      // Manual Tab triggers Chunk Rescue immediately
      if (key === "Tab") {
        return triggerRescue();
      }

      // Backspace edits only within active chunkBuffer
      if (key === "Backspace") {
        if (state.chunkBuffer.length === 0) {
          return { action: "ignore", reason: "empty-buffer" };
        }
        state.chunkBuffer = state.chunkBuffer.slice(0, -1);
        return { action: "buffer", chunkBuffer: state.chunkBuffer };
      }

      // Space or Enter triggers newline + leading indentation whenever the next expected char is `\n`
      const expectedRemainder = activeSpan.text.slice(state.cursor - activeSpan.start);
      const bufferAbsEnd = state.cursor + state.chunkBuffer.length;
      const nextChar = state.target[bufferAbsEnd];
      const bufferMatchesPrefix =
        state.chunkBuffer === state.target.slice(state.cursor, bufferAbsEnd);

      if (bufferMatchesPrefix && nextChar === "\n" && (key === " " || key === "Enter")) {
        const committed = commitNewlineAndIndent(bufferAbsEnd);
        return {
          action: "commit",
          autoFlow: true,
          committed,
          crossedChunk: true,
          complete: state.complete
        };
      }

      // Space-triggered Smart Symbol Auto-Fill (only when chunkBuffer has zero errors and nextChar !== ' ')
      if (
        key === " " &&
        state.symbolAutoFill &&
        bufferMatchesPrefix &&
        nextChar !== " "
      ) {
        const committed = commitSymbolAutoFill(bufferAbsEnd);
        if (committed !== null) {
          return {
            action: "commit",
            autoFlow: true,
            symbolAutoFill: true,
            committed,
            crossedChunk: true,
            complete: state.complete
          };
        }
      }

      if (key.length !== 1 && key !== "Enter") {
        return { action: "ignore", reason: "non-char" };
      }

      const ch = key === "Enter" ? "\n" : key;
      state.chunkBuffer += ch;

      // Exact remainder of active chunk -> commit cleanly (no double-indent!)
      if (state.chunkBuffer === expectedRemainder) {
        state.typed += expectedRemainder;
        state.cursor = activeSpan.end;
        state.chunkBuffer = "";
        state.showGhost = false;
        syncActiveChunk();
        let autoCommitted = "";
        if (!state.complete && state.symbolAutoFill) {
          const filled = commitSymbolAutoFill(state.cursor);
          if (filled) autoCommitted = filled;
        }
        return {
          action: "commit",
          autoFlow: Boolean(autoCommitted),
          symbolAutoFill: Boolean(autoCommitted),
          committed: expectedRemainder + autoCommitted,
          crossedChunk: true,
          complete: state.complete
        };
      }

      // Compare buffer against expected prefix of active chunk remainder
      // Spaces never trigger Chunk Rescue no matter how many are typed.
      const expectedPrefix = expectedRemainder.slice(0, state.chunkBuffer.length);
      const dist = editDist(state.chunkBuffer, expectedPrefix);
      const nonSpaceDist = editDist(
        state.chunkBuffer.replace(/ /g, ""),
        expectedPrefix.replace(/ /g, "")
      );
      const expectedChar = expectedRemainder[state.chunkBuffer.length - 1];
      const isWrongDelimiter = DELIMITERS.has(ch) && ch !== expectedChar;

      // Trigger Chunk Rescue on real mismatches (never on space keystrokes):
      // - nonSpaceDist >= 2 on a wrong delimiter commit
      // - nonSpaceDist >= 3 mid-word drift
      if (ch !== " " && ((isWrongDelimiter && nonSpaceDist >= 2) || nonSpaceDist >= 3)) {
        return triggerRescue();
      }

      // Auto-fill: if the typed buffer matches the expected prefix with zero errors
      // and the very next expected char starts a symbol token, fill the contiguous symbol run automatically.
      const newBufferAbsEnd = state.cursor + state.chunkBuffer.length;
      if (
        state.symbolAutoFill &&
        state.chunkBuffer === expectedPrefix &&
        !state.complete &&
        matchAutoFillToken(newBufferAbsEnd) !== null
      ) {
        const committed = commitSymbolAutoFill(newBufferAbsEnd);
        if (committed !== null) {
          return {
            action: "commit",
            autoFlow: true,
            symbolAutoFill: true,
            committed,
            crossedChunk: true,
            complete: state.complete
          };
        }
      }

      return {
        action: "buffer",
        chunkBuffer: state.chunkBuffer,
        editDistance: dist
      };
    },

    getState() {
      const activeSpan = getActiveChunk(state.spans, state.cursor);
      const expectedRemainder =
        activeSpan && !state.complete
          ? activeSpan.text.slice(state.cursor - activeSpan.start)
          : "";
      const remainingGhost =
        state.showGhost && expectedRemainder
          ? expectedRemainder.slice(state.chunkBuffer.length)
          : "";

      const bufferAbsEnd = state.cursor + state.chunkBuffer.length;
      const bufferMatchesPrefix =
        state.chunkBuffer === state.target.slice(state.cursor, bufferAbsEnd);

      return {
        target: state.target,
        chunks: state.chunks,
        cursor: bufferAbsEnd,
        typed: state.typed,
        chunkBuffer: state.chunkBuffer,
        activeChunkText: expectedRemainder,
        activeChunkIndex: state.activeChunkIndex,
        totalStrikes: state.totalStrikes,
        showGhost: state.showGhost,
        ghostText: remainingGhost,
        wasRescued: state.wasRescued,
        rescuedChunkCount: state.rescuedChunks.size,
        complete: state.complete,
        waitingForNewline:
          !state.complete &&
          bufferMatchesPrefix &&
          state.target[bufferAbsEnd] === "\n"
      };
    }
  };
}
