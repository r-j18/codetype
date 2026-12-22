// On-device persistence for CodeType v2 (single versioned localStorage key)

export const STORAGE_KEY = "codetype_state_v2";
export const SCHEMA_VERSION = 2;
export const MAX_RECENT_SIGNATURES = 20;
export const MAX_RECENT_BLUEPRINT_IDS = 12;
export const DEFAULT_SUBTOPIC_RATING = 30;

const VALID_VIEWS = new Set(["endless", "blitz", "library", "stats"]);
const VALID_MODES = new Set(["endless", "blitz", "quick_practice", "reattempt"]);
const REQUIRED_TOP_LEVEL_KEYS = [
  "version",
  "endless",
  "subtopicRatings",
  "recentSignatures",
  "blitz",
  "attemptLog"
];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function createDefaultBucketMap() {
  return {
    t1: { totalMs: 0, count: 0, bestMs: null },
    t2: { totalMs: 0, count: 0, bestMs: null },
    t3: { totalMs: 0, count: 0, bestMs: null },
    lightBoss: { totalMs: 0, count: 0, bestMs: null },
    hardBoss: { totalMs: 0, count: 0, bestMs: null }
  };
}

export function createDefaultTimeStats() {
  return {
    byBucket: createDefaultBucketMap(),
    byTopic: {}
  };
}

function normalizeBucketMap(rawMap) {
  const def = createDefaultBucketMap();
  if (!rawMap || typeof rawMap !== "object") return def;
  for (const key of Object.keys(def)) {
    const entry = rawMap[key];
    if (entry && typeof entry === "object") {
      def[key] = {
        totalMs: Math.max(0, Number(entry.totalMs) || 0),
        count: Math.max(0, Number(entry.count) || 0),
        bestMs: entry.bestMs === null || entry.bestMs === undefined ? null : Math.max(0, Number(entry.bestMs) || 0)
      };
    }
  }
  return def;
}

function normalizeTimeStats(raw) {
  const def = createDefaultTimeStats();
  if (!raw || typeof raw !== "object") return def;
  def.byBucket = normalizeBucketMap(raw.byBucket);
  if (raw.byTopic && typeof raw.byTopic === "object") {
    for (const [topicId, map] of Object.entries(raw.byTopic)) {
      def.byTopic[topicId] = normalizeBucketMap(map);
    }
  }
  return def;
}

export function createDefaultState() {
  return {
    version: SCHEMA_VERSION,
    updatedAt: 0,
    ownerUid: null,
    activeView: "endless",
    endless: {
      currentBand: 1,
      bandOrder: {},
      currentTopicId: null,
      currentPhase: "LEARN", // "LEARN" | "BOSS" | "REMEDIATION" | "TOPIC_COMPLETE"
      phaseIndex: 0,
      remediationQueue: [],
      completedTopicIds: [],
      seenFlashcards: [],
      recentBlindWindow: [],
      nextCallbackIn: randomInt(7, 15),
      blindStreak: 0,
      bestBlindStreak: 0
    },
    subtopicRatings: {},
    recentSignatures: {},
    recentBlueprintIds: {},
    blueprintBags: {},
    lastBlueprintByTier: {},
    blitz: {
      pb: { tpm: 0, wpm: 0 },
      selectedTopics: ["all"]
    },
    playerRank: {
      totalRR: 0,
      peakRR: 0,
      blindStreak: 0,
      bestBlindStreak: 0,
      consecutiveSkips: 0,
      recentDeltas: [],
      timeStats: createDefaultTimeStats()
    },
    library: {
      bookmarks: []
    },
    attemptLog: []
  };
}

let memoryState = null;

function hasLocalStorage() {
  try {
    return typeof localStorage !== "undefined" && localStorage !== null;
  } catch {
    return false;
  }
}

function normalizeState(raw) {
  const def = createDefaultState();
  if (!raw || typeof raw !== "object") return def;

  const merged = {
    version: SCHEMA_VERSION,
    updatedAt: Number(raw.updatedAt) || 0,
    ownerUid: raw.ownerUid || null,
    activeView: VALID_VIEWS.has(raw.activeView) ? raw.activeView : def.activeView,
    endless: {
      ...def.endless,
      ...(raw.endless && typeof raw.endless === "object" ? raw.endless : {})
    },
    subtopicRatings:
      raw.subtopicRatings && typeof raw.subtopicRatings === "object"
        ? { ...raw.subtopicRatings }
        : {},
    recentSignatures:
      raw.recentSignatures && typeof raw.recentSignatures === "object"
        ? Object.fromEntries(
            Object.entries(raw.recentSignatures).map(([k, v]) => [
              k,
              Array.isArray(v) ? v.slice(-MAX_RECENT_SIGNATURES) : []
            ])
          )
        : {},
    recentBlueprintIds:
      raw.recentBlueprintIds && typeof raw.recentBlueprintIds === "object"
        ? Object.fromEntries(
            Object.entries(raw.recentBlueprintIds).map(([k, v]) => [
              k,
              Array.isArray(v) ? v.slice(-MAX_RECENT_BLUEPRINT_IDS) : []
            ])
          )
        : {},
    blueprintBags:
      raw.blueprintBags && typeof raw.blueprintBags === "object"
        ? Object.fromEntries(
            Object.entries(raw.blueprintBags).map(([k, v]) => [
              k,
              Array.isArray(v) ? v.filter((x) => typeof x === "string") : []
            ])
          )
        : {},
    lastBlueprintByTier:
      raw.lastBlueprintByTier && typeof raw.lastBlueprintByTier === "object"
        ? Object.fromEntries(
            Object.entries(raw.lastBlueprintByTier).filter(([, v]) => typeof v === "string")
          )
        : {},
    blitz: {
      pb: {
        tpm: Number(raw.blitz?.pb?.tpm) || 0,
        wpm: Number(raw.blitz?.pb?.wpm) || 0
      },
      selectedTopics: Array.isArray(raw.blitz?.selectedTopics) && raw.blitz.selectedTopics.length > 0
        ? [...raw.blitz.selectedTopics]
        : ["all"]
    },
    playerRank: {
      totalRR: Math.max(0, Number(raw.playerRank?.totalRR) || 0),
      peakRR: Math.max(0, Number(raw.playerRank?.peakRR) || 0),
      blindStreak: Math.max(0, Number(raw.playerRank?.blindStreak) || 0),
      bestBlindStreak: Math.max(0, Number(raw.playerRank?.bestBlindStreak) || 0),
      consecutiveSkips: Math.max(0, Number(raw.playerRank?.consecutiveSkips) || 0),
      recentDeltas: Array.isArray(raw.playerRank?.recentDeltas)
        ? raw.playerRank.recentDeltas.slice(-50)
        : [],
      timeStats: normalizeTimeStats(raw.playerRank?.timeStats)
    },
    library: {
      bookmarks: Array.isArray(raw.library?.bookmarks)
        ? [...new Set(raw.library.bookmarks.filter((id) => typeof id === "string" && id.trim().length > 0))]
        : Array.isArray(raw.bookmarks)
          ? [...new Set(raw.bookmarks.filter((id) => typeof id === "string" && id.trim().length > 0))]
          : []
    },
    attemptLog: Array.isArray(raw.attemptLog) ? [...raw.attemptLog] : []
  };

  if (!Array.isArray(merged.endless.remediationQueue)) merged.endless.remediationQueue = [];
  if (!Array.isArray(merged.endless.completedTopicIds)) merged.endless.completedTopicIds = [];
  if (!Array.isArray(merged.endless.seenFlashcards)) merged.endless.seenFlashcards = [];
  if (!Array.isArray(merged.endless.recentBlindWindow)) {
    merged.endless.recentBlindWindow = [];
  } else {
    merged.endless.recentBlindWindow = merged.endless.recentBlindWindow.slice(-3).map(Boolean);
  }
  if (!merged.endless.bandOrder || typeof merged.endless.bandOrder !== "object") {
    merged.endless.bandOrder = {};
  }

  return merged;
}

export function loadState() {
  if (hasLocalStorage()) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === SCHEMA_VERSION) {
          memoryState = normalizeState(parsed);
          return memoryState;
        }
      }
    } catch {
      // Corrupt JSON falls back cleanly to default state
    }
  }
  memoryState = createDefaultState();
  saveState(memoryState);
  return memoryState;
}

export function getState() {
  if (!memoryState) return loadState();
  return memoryState;
}

let onSaveListener = null;

export function setSaveListener(fn) {
  onSaveListener = typeof fn === "function" ? fn : null;
}

export function saveState(nextState = memoryState, options = {}) {
  const { silentCloud = false, preserveUpdatedAt = false } = options;
  memoryState = normalizeState(nextState);
  if (!preserveUpdatedAt) {
    memoryState.updatedAt = Date.now();
  }
  if (hasLocalStorage()) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState));
    } catch {
      // Ignore quota errors gracefully
    }
  }
  if (!silentCloud && onSaveListener) {
    onSaveListener(memoryState);
  }
  return memoryState;
}

export function setActiveView(view) {
  const s = getState();
  if (VALID_VIEWS.has(view)) {
    s.activeView = view;
    saveState(s);
  }
}

export function getSubtopicStats(subtopicId) {
  const s = getState();
  if (!s.subtopicRatings[subtopicId]) {
    s.subtopicRatings[subtopicId] = {
      rating: DEFAULT_SUBTOPIC_RATING,
      blindClears: 0,
      rescuedClears: 0,
      skips: 0
    };
  }
  return { ...s.subtopicRatings[subtopicId] };
}

export function setSubtopicStats(subtopicId, stats) {
  const s = getState();
  s.subtopicRatings[subtopicId] = {
    rating: Math.max(0, Math.min(100, Math.round(stats.rating))),
    blindClears: Math.max(0, stats.blindClears || 0),
    rescuedClears: Math.max(0, stats.rescuedClears || 0),
    skips: Math.max(0, stats.skips || 0)
  };
  saveState(s);
  return { ...s.subtopicRatings[subtopicId] };
}

export function markFlashcardSeen(subtopicId) {
  const s = getState();
  if (!s.endless.seenFlashcards.includes(subtopicId)) {
    s.endless.seenFlashcards.push(subtopicId);
    saveState(s);
  }
}

export function getLibraryBookmarks() {
  const s = getState();
  return Array.isArray(s.library?.bookmarks) ? [...s.library.bookmarks] : [];
}

export function setLibraryBookmarks(ids) {
  const s = getState();
  if (!s.library || typeof s.library !== "object") s.library = { bookmarks: [] };
  s.library.bookmarks = Array.isArray(ids)
    ? [...new Set(ids.filter((id) => typeof id === "string" && id.trim().length > 0))]
    : [];
  saveState(s);
  return [...s.library.bookmarks];
}

export function toggleLibraryBookmark(bookId) {
  if (!bookId || typeof bookId !== "string") return { bookmarked: false, bookmarks: getLibraryBookmarks() };
  const s = getState();
  if (!s.library || typeof s.library !== "object") s.library = { bookmarks: [] };
  const cur = new Set(Array.isArray(s.library.bookmarks) ? s.library.bookmarks : []);
  let bookmarked;
  if (cur.has(bookId)) {
    cur.delete(bookId);
    bookmarked = false;
  } else {
    cur.add(bookId);
    bookmarked = true;
  }
  s.library.bookmarks = [...cur];
  saveState(s);
  return { bookmarked, bookmarks: [...s.library.bookmarks] };
}

export function hasSeenFlashcard(subtopicId) {
  const s = getState();
  return s.endless.seenFlashcards.includes(subtopicId);
}

export function getRecentSignatures(subtopicId) {
  const s = getState();
  const list = s.recentSignatures[subtopicId];
  return Array.isArray(list) ? [...list] : [];
}

export function recordSignature(subtopicId, signature) {
  if (!subtopicId || !signature) return [];
  const s = getState();
  const existing = Array.isArray(s.recentSignatures[subtopicId])
    ? s.recentSignatures[subtopicId]
    : [];
  // Keep sliding queue of most recent MAX_RECENT_SIGNATURES (20) unique-ordered entries
  const filtered = existing.filter((sig) => sig !== signature);
  filtered.push(signature);
  if (filtered.length > MAX_RECENT_SIGNATURES) {
    filtered.splice(0, filtered.length - MAX_RECENT_SIGNATURES);
  }
  s.recentSignatures[subtopicId] = filtered;
  saveState(s);
  return [...filtered];
}

export function getRecentBlueprintIds(subtopicId) {
  const s = getState();
  const list = s.recentBlueprintIds?.[subtopicId];
  return Array.isArray(list) ? [...list] : [];
}

export function recordBlueprintId(subtopicId, blueprintId, cap = MAX_RECENT_BLUEPRINT_IDS) {
  if (!subtopicId || !blueprintId) return [];
  const s = getState();
  if (!s.recentBlueprintIds || typeof s.recentBlueprintIds !== "object") {
    s.recentBlueprintIds = {};
  }
  const limit = Math.max(1, Number(cap) || MAX_RECENT_BLUEPRINT_IDS);
  const existing = Array.isArray(s.recentBlueprintIds[subtopicId])
    ? s.recentBlueprintIds[subtopicId]
    : [];
  const filtered = existing.filter((id) => id !== blueprintId);
  filtered.push(blueprintId);
  if (filtered.length > limit) {
    filtered.splice(0, filtered.length - limit);
  }
  s.recentBlueprintIds[subtopicId] = filtered;
  saveState(s);
  return [...filtered];
}

export function updateEndlessState(patch) {
  const s = getState();
  s.endless = { ...s.endless, ...patch };
  saveState(s);
  return { ...s.endless };
}

export function updateBlitzState(patch) {
  const s = getState();
  s.blitz = {
    ...s.blitz,
    ...patch,
    pb: patch.pb ? { ...s.blitz.pb, ...patch.pb } : { ...s.blitz.pb }
  };
  saveState(s);
  return { ...s.blitz };
}

export function getPlayerRank() {
  const s = getState();
  return {
    ...s.playerRank,
    recentDeltas: [...(s.playerRank?.recentDeltas || [])],
    timeStats: normalizeTimeStats(s.playerRank?.timeStats)
  };
}

export function setPlayerRank(nextRank) {
  const s = getState();
  s.playerRank = {
    totalRR: Math.max(0, Math.round(nextRank.totalRR || 0)),
    peakRR: Math.max(0, Math.round(nextRank.peakRR || 0)),
    blindStreak: Math.max(0, nextRank.blindStreak || 0),
    bestBlindStreak: Math.max(0, nextRank.bestBlindStreak || 0),
    consecutiveSkips: Math.max(0, nextRank.consecutiveSkips || 0),
    recentDeltas: Array.isArray(nextRank.recentDeltas) ? nextRank.recentDeltas.slice(-50) : [],
    timeStats: normalizeTimeStats(nextRank.timeStats ?? s.playerRank?.timeStats)
  };
  saveState(s);
  return getPlayerRank();
}

export function saveBlitzPB(tpm, wpm) {
  const s = getState();
  const prev = s.blitz.pb;
  if (tpm > prev.tpm || (tpm === prev.tpm && wpm > prev.wpm)) {
    s.blitz.pb = { tpm, wpm };
    saveState(s);
    return true;
  }
  return false;
}

export function getBlueprintBagState(bagKey) {
  const s = getState();
  const bag = s.blueprintBags?.[bagKey];
  const lastId = s.lastBlueprintByTier?.[bagKey] || null;
  return {
    bag: Array.isArray(bag) ? [...bag] : [],
    lastId
  };
}

export function setBlueprintBagState(bagKey, { bag, lastId }) {
  if (!bagKey) return;
  const s = getState();
  if (!s.blueprintBags || typeof s.blueprintBags !== "object") s.blueprintBags = {};
  if (!s.lastBlueprintByTier || typeof s.lastBlueprintByTier !== "object") s.lastBlueprintByTier = {};
  s.blueprintBags[bagKey] = Array.isArray(bag) ? [...bag] : [];
  if (typeof lastId === "string" && lastId.length > 0) {
    s.lastBlueprintByTier[bagKey] = lastId;
  }
  saveState(s);
}

export function logAttempt(entry) {
  const s = getState();
  const mode = VALID_MODES.has(entry.mode) ? entry.mode : "endless";
  const rated = mode === "endless" && entry.rated !== false;
  const now = Date.now();
  const record = {
    id: entry.id || `att-${now}-${Math.floor(Math.random() * 10000)}`,
    ts: entry.ts || now,
    mode,
    rated,
    topicId: entry.topicId || "",
    subtopicId: entry.subtopicId || "",
    signature: entry.signature || "",
    given: entry.given || "",
    prompt: entry.prompt || "",
    target: entry.target || "",
    chunks: Array.isArray(entry.chunks) ? [...entry.chunks] : [entry.target || ""],
    chunkAlts: Array.isArray(entry.chunkAlts)
      ? entry.chunkAlts.map((a) => (Array.isArray(a) ? [...a] : null))
      : null,
    outcome: entry.outcome || "blind", // "blind" | "rescued" | "skipped"
    strikes: Math.max(0, Number(entry.strikes) || 0),
    durationMs: Math.max(0, Math.round(Number(entry.durationMs) || 0)),
    ratingBefore: rated ? entry.ratingBefore ?? null : null,
    ratingAfter: rated ? entry.ratingAfter ?? null : null
  };
  s.attemptLog.push(record);
  saveState(s);
  return record;
}

export function exportJSON() {
  const s = getState();
  return JSON.stringify(s, null, 2);
}

export function downloadBackup() {
  if (typeof document === "undefined") return exportJSON();
  const dateStr = new Date().toISOString().slice(0, 10);
  const blob = new Blob([exportJSON()], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `codetype-backup-${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function importJSON(input) {
  let parsed;
  if (typeof input === "string") {
    try {
      parsed = JSON.parse(input);
    } catch {
      return { ok: false, error: "Invalid JSON file." };
    }
  } else {
    parsed = input;
  }

  if (!parsed || typeof parsed !== "object") {
    return { ok: false, error: "Backup must be a JSON object." };
  }

  if (parsed.version !== SCHEMA_VERSION) {
    return { ok: false, error: `Unsupported backup version (expected ${SCHEMA_VERSION}).` };
  }

  for (const key of REQUIRED_TOP_LEVEL_KEYS) {
    if (!(key in parsed)) {
      return { ok: false, error: `Missing required key: "${key}".` };
    }
  }

  if (typeof parsed.endless !== "object" || parsed.endless === null) {
    return { ok: false, error: 'Invalid "endless" section.' };
  }
  if (typeof parsed.subtopicRatings !== "object" || parsed.subtopicRatings === null) {
    return { ok: false, error: 'Invalid "subtopicRatings" section.' };
  }
  if (typeof parsed.recentSignatures !== "object" || parsed.recentSignatures === null) {
    return { ok: false, error: 'Invalid "recentSignatures" section.' };
  }
  if (typeof parsed.blitz !== "object" || parsed.blitz === null) {
    return { ok: false, error: 'Invalid "blitz" section.' };
  }
  if (!Array.isArray(parsed.attemptLog)) {
    return { ok: false, error: '"attemptLog" must be an array.' };
  }

  const normalized = saveState(parsed);
  return { ok: true, state: normalized };
}

export function resetAll() {
  if (hasLocalStorage()) {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  memoryState = createDefaultState();
  saveState(memoryState);
  return memoryState;
}
