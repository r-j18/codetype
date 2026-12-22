// Forgiving Chunk Engine with Optional Per-Chunk `alts` and Free Mid-Buffer Cursor
// - Free typing, Arrow/Home/End navigation, Backspace & Delete within active chunkBuffer
// - Damerau-Levenshtein editDist(a, b) evaluated across primary + alt variants of active chunk
// - Chunk Rescue triggers on:
//     * minNonSpaceDist >= 2 on a wrong delimiter commit (wrong for every variant)
//     * minNonSpaceDist >= 3 mid-word drift from every variant
//     * manual Tab
// - Navigation keys & Delete never count as typos or trigger Chunk Rescue
// - On trigger or commit: auto-clear chunkBuffer & reset cursorPos = 0

import { resolveChunks, buildChunkSpans, getActiveChunk } from "../endless/chunker.js";

export const IGNORED_KEYS = new Set([
  "Shift",
  "Control",
  "Alt",
  "Meta",
  "CapsLock",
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

export function lineStartOf(text, pos) {
  if (pos <= 0) return 0;
  const nl = text.lastIndexOf("\n", pos - 1);
  return nl === -1 ? 0 : nl + 1;
}

export function lineEndOf(text, pos) {
  const nl = text.indexOf("\n", pos);
  return nl === -1 ? text.length : nl;
}

export function moveCursorVertical(text, pos, dir) {
  const curStart = lineStartOf(text, pos);
  const col = pos - curStart;
  if (dir < 0) {
    if (curStart === 0) return 0;
    const prevEnd = curStart - 1;
    const prevStart = lineStartOf(text, prevEnd);
    return prevStart + Math.min(col, prevEnd - prevStart);
  }
  const curEnd = lineEndOf(text, pos);
  if (curEnd >= text.length) return text.length;
  const nextStart = curEnd + 1;
  const nextEnd = lineEndOf(text, nextStart);
  return nextStart + Math.min(col, nextEnd - nextStart);
}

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
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
    }
  }
  return dp[n][m];
}

function getChunkVariants(activeSpan, cursor, chunkAlts) {
  const offset = cursor - activeSpan.start;
  const primary = activeSpan.text.slice(offset);
  const variants = [primary];
  if (offset === 0 && Array.isArray(chunkAlts?.[activeSpan.index])) {
    for (const alt of chunkAlts[activeSpan.index]) {
      if (typeof alt === "string" && alt.length > 0 && !variants.includes(alt)) {
        variants.push(alt);
      }
    }
  }
  return variants;
}

function pickBestVariant(variants, buffer) {
  for (const v of variants) {
    if (v.startsWith(buffer)) return v;
  }
  let best = variants[0];
  let bestDist = Infinity;
  for (const v of variants) {
    const d = editDist(buffer, v.slice(0, buffer.length));
    if (d < bestDist) {
      bestDist = d;
      best = v;
    }
  }
  return best;
}

export function createValidator(target, explicitChunks = null, options = {}) {
  const chunks = resolveChunks(target, explicitChunks);
  const spans = buildChunkSpans(chunks);
  const initialSpan = getActiveChunk(spans, 0);
  const chunkAlts = Array.isArray(options.chunkAlts) ? options.chunkAlts : null;

  const state = {
    target,
    chunks,
    spans,
    chunkAlts,
    cursor: 0, // canonical index in `target`
    typed: "", // actual accepted text displayed to the user
    chunkBuffer: "",
    cursorPos: 0, // caret position within `chunkBuffer` (0..chunkBuffer.length)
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

  function commitNewlineAndIndent(fromIndex) {
    let nextCursor = fromIndex + 1;
    while (nextCursor < state.target.length && state.target[nextCursor] === " ") {
      nextCursor += 1;
    }
    const committed = state.target.slice(state.cursor, nextCursor);
    state.typed += committed;
    state.cursor = nextCursor;
    state.chunkBuffer = "";
    state.cursorPos = 0;
    state.showGhost = false;
    syncActiveChunk();
    return committed;
  }

  function matchAutoFillTokenIn(str, pos) {
    for (const tok of AUTO_FILL_TOKENS) {
      if (str.startsWith(tok, pos)) return tok;
    }
    return null;
  }

  function matchAutoFillToken(pos) {
    return matchAutoFillTokenIn(state.target, pos);
  }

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

    if (pos < state.target.length && state.target[pos] === "\n") {
      pos += 1;
      while (pos < state.target.length && state.target[pos] === " ") pos += 1;
    } else if ((lastTok === "," || lastTok === ";") && state.target[pos] === " ") {
      pos += 1;
    }

    const committed = state.target.slice(state.cursor, pos);
    state.typed += committed;
    state.cursor = pos;
    state.chunkBuffer = "";
    state.cursorPos = 0;
    state.showGhost = false;
    syncActiveChunk();
    return committed;
  }

  function tryVariantSymbolAutoFill(variant, activeSpan) {
    const startPos = state.chunkBuffer.length;
    let pos = startPos;
    let lastTok = null;
    while (pos < variant.length) {
      const tok = matchAutoFillTokenIn(variant, pos);
      if (!tok) break;
      lastTok = tok;
      pos += tok.length;
    }
    if (pos === startPos) return null;

    if ((lastTok === "," || lastTok === ";") && variant[pos] === " ") {
      pos += 1;
    }

    const newBuf = variant.slice(0, pos);
    if (newBuf === variant) {
      state.typed += variant;
      state.cursor = activeSpan.end;
      state.chunkBuffer = "";
      state.cursorPos = 0;
      state.showGhost = false;
      syncActiveChunk();
      let extra = "";
      if (!state.complete) {
        if (state.target[state.cursor] === "\n") {
          extra = commitNewlineAndIndent(state.cursor);
        } else if ((lastTok === "," || lastTok === ";") && state.target[state.cursor] === " ") {
          state.typed += " ";
          state.cursor += 1;
          extra = " ";
          syncActiveChunk();
        }
      }
      return {
        action: "commit",
        autoFlow: true,
        symbolAutoFill: true,
        acceptedAlt: true,
        committed: variant + extra,
        crossedChunk: true,
        complete: state.complete
      };
    }

    state.chunkBuffer = newBuf;
    state.cursorPos = newBuf.length;
    return {
      action: "buffer",
      autoFlow: true,
      symbolAutoFill: true,
      chunkBuffer: state.chunkBuffer,
      cursorPos: state.cursorPos,
      editDistance: 0
    };
  }

  function triggerRescue() {
    state.chunkBuffer = "";
    state.cursorPos = 0;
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

    setCursorPos(pos) {
      const n = Number(pos);
      if (!Number.isFinite(n)) return state.cursorPos;
      state.cursorPos = Math.max(0, Math.min(state.chunkBuffer.length, Math.round(n)));
      return state.cursorPos;
    },

    processKey(key) {
      if (state.complete) return { action: "ignore", reason: "complete" };
      if (IGNORED_KEYS.has(key)) return { action: "ignore", reason: "modifier" };

      const activeSpan = getActiveChunk(state.spans, state.cursor);
      if (!activeSpan) return { action: "ignore", reason: "no-chunk" };

      // Navigation within active chunkBuffer (never counts as typo or triggers rescue)
      if (key === "ArrowLeft") {
        state.cursorPos = Math.max(0, state.cursorPos - 1);
        return { action: "nav", cursorPos: state.cursorPos };
      }
      if (key === "ArrowRight") {
        state.cursorPos = Math.min(state.chunkBuffer.length, state.cursorPos + 1);
        return { action: "nav", cursorPos: state.cursorPos };
      }
      if (key === "ArrowUp") {
        state.cursorPos = moveCursorVertical(state.chunkBuffer, state.cursorPos, -1);
        return { action: "nav", cursorPos: state.cursorPos };
      }
      if (key === "ArrowDown") {
        state.cursorPos = moveCursorVertical(state.chunkBuffer, state.cursorPos, 1);
        return { action: "nav", cursorPos: state.cursorPos };
      }
      if (key === "Home") {
        state.cursorPos = lineStartOf(state.chunkBuffer, state.cursorPos);
        return { action: "nav", cursorPos: state.cursorPos };
      }
      if (key === "End") {
        state.cursorPos = lineEndOf(state.chunkBuffer, state.cursorPos);
        return { action: "nav", cursorPos: state.cursorPos };
      }

      if (key === "Tab") return triggerRescue();

      if (key === "Backspace") {
        if (state.cursorPos === 0) return { action: "ignore", reason: "start-of-buffer" };
        state.chunkBuffer =
          state.chunkBuffer.slice(0, state.cursorPos - 1) +
          state.chunkBuffer.slice(state.cursorPos);
        state.cursorPos -= 1;
        return { action: "buffer", chunkBuffer: state.chunkBuffer, cursorPos: state.cursorPos };
      }

      if (key === "Delete") {
        if (state.cursorPos >= state.chunkBuffer.length) {
          return { action: "ignore", reason: "end-of-buffer" };
        }
        state.chunkBuffer =
          state.chunkBuffer.slice(0, state.cursorPos) +
          state.chunkBuffer.slice(state.cursorPos + 1);
        return { action: "buffer", chunkBuffer: state.chunkBuffer, cursorPos: state.cursorPos };
      }

      const variants = getChunkVariants(activeSpan, state.cursor, state.chunkAlts);
      const primaryRemainder = variants[0];
      const bufferAbsEnd = state.cursor + state.chunkBuffer.length;
      const nextChar = state.target[bufferAbsEnd];
      const primaryMatchesPrefix =
        state.chunkBuffer === state.target.slice(state.cursor, bufferAbsEnd);
      const atBufferEnd = state.cursorPos === state.chunkBuffer.length;

      // Newline + indent (when canonical next char is `\n` and caret is at end of buffer)
      if (atBufferEnd && primaryMatchesPrefix && nextChar === "\n" && (key === " " || key === "Enter")) {
        const committed = commitNewlineAndIndent(bufferAbsEnd);
        return {
          action: "commit",
          autoFlow: true,
          committed,
          crossedChunk: true,
          complete: state.complete
        };
      }

      // Space-triggered Smart Symbol Auto-Fill on primary prefix (at end of buffer)
      if (atBufferEnd && key === " " && state.symbolAutoFill && primaryMatchesPrefix && nextChar !== " ") {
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

      if (key.length !== 1 && key !== "Enter") return { action: "ignore", reason: "non-char" };

      const ch = key === "Enter" ? "\n" : key;
      state.chunkBuffer =
        state.chunkBuffer.slice(0, state.cursorPos) +
        ch +
        state.chunkBuffer.slice(state.cursorPos);
      state.cursorPos += 1;

      // Exact completion against primary OR any valid per-chunk alt
      const exactVariant = variants.find((v) => state.chunkBuffer === v);
      if (exactVariant !== undefined) {
        const isAlt = exactVariant !== primaryRemainder;
        state.typed += exactVariant;
        state.cursor = activeSpan.end;
        state.chunkBuffer = "";
        state.cursorPos = 0;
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
          acceptedAlt: isAlt,
          committed: exactVariant + autoCommitted,
          crossedChunk: true,
          complete: state.complete
        };
      }

      // Compute minimum edit distance across primary + all alts (spaces never trigger rescue)
      const bufNoSpace = state.chunkBuffer.replace(/ /g, "");
      let minDist = Infinity;
      let minNonSpaceDist = Infinity;
      let expectedCharMatchesAny = false;

      for (const v of variants) {
        const prefix = v.slice(0, state.chunkBuffer.length);
        const d = editDist(state.chunkBuffer, prefix);
        if (d < minDist) minDist = d;
        const ns = editDist(bufNoSpace, prefix.replace(/ /g, ""));
        if (ns < minNonSpaceDist) minNonSpaceDist = ns;
        if (v[state.cursorPos - 1] === ch) {
          expectedCharMatchesAny = true;
        }
      }

      const isWrongDelimiter = DELIMITERS.has(ch) && !expectedCharMatchesAny;
      if (ch !== " " && ((isWrongDelimiter && minNonSpaceDist >= 2) || minNonSpaceDist >= 3)) {
        return triggerRescue();
      }

      // Auto-fill contiguous symbol runs when typing at end of buffer and cleanly matching a prefix
      if (state.symbolAutoFill && !state.complete && state.cursorPos === state.chunkBuffer.length) {
        const primaryPrefix = primaryRemainder.slice(0, state.chunkBuffer.length);
        if (state.chunkBuffer === primaryPrefix) {
          const newAbsEnd = state.cursor + state.chunkBuffer.length;
          if (matchAutoFillToken(newAbsEnd) !== null) {
            const committed = commitSymbolAutoFill(newAbsEnd);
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
        } else {
          const matchingAlt = variants.slice(1).find((v) => v.startsWith(state.chunkBuffer));
          if (matchingAlt && matchAutoFillTokenIn(matchingAlt, state.chunkBuffer.length) !== null) {
            const altFillRes = tryVariantSymbolAutoFill(matchingAlt, activeSpan);
            if (altFillRes) return altFillRes;
          }
        }
      }

      return {
        action: "buffer",
        chunkBuffer: state.chunkBuffer,
        cursorPos: state.cursorPos,
        editDistance: minDist
      };
    },

    getState() {
      const activeSpan = getActiveChunk(state.spans, state.cursor);
      const variants =
        activeSpan && !state.complete
          ? getChunkVariants(activeSpan, state.cursor, state.chunkAlts)
          : [""];
      const primaryRemainder = variants[0] || "";
      const activeChunkText =
        state.chunkBuffer.length > 0 && !state.showGhost
          ? pickBestVariant(variants, state.chunkBuffer)
          : primaryRemainder;

      const remainingGhost =
        state.showGhost && primaryRemainder
          ? primaryRemainder.slice(state.chunkBuffer.length)
          : "";

      const bufferAbsEnd = state.cursor + state.chunkBuffer.length;
      const primaryMatchesPrefix =
        state.chunkBuffer === state.target.slice(state.cursor, bufferAbsEnd);

      return {
        target: state.target,
        chunks: state.chunks,
        chunkAlts: state.chunkAlts,
        cursor: bufferAbsEnd,
        typed: state.typed,
        chunkBuffer: state.chunkBuffer,
        cursorPos: state.cursorPos,
        activeChunkText,
        activeChunkIndex: state.activeChunkIndex,
        totalStrikes: state.totalStrikes,
        showGhost: state.showGhost,
        ghostText: remainingGhost,
        wasRescued: state.wasRescued,
        rescuedChunkCount: state.rescuedChunks.size,
        complete: state.complete,
        waitingForNewline:
          !state.complete &&
          state.cursorPos === state.chunkBuffer.length &&
          primaryMatchesPrefix &&
          state.target[bufferAbsEnd] === "\n"
      };
    }
  };
}
