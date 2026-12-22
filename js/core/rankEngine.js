// Personal Rating & Valorant Rank System
// 9 flat tiers (Iron -> Radiant), RR_PER_RANK = 200, Endless + Blitz rated.

import { getPlayerRank, setPlayerRank, createDefaultBucketMap } from "../storage.js";

export const RR_PER_RANK = 200;
export const MAX_RECENT_DELTAS = 50;

export const RANK_TIERS = [
  { index: 0, id: "iron",      name: "Iron",      img: "assets/ranks/iron.png",      tint: "#8b8d91" },
  { index: 1, id: "bronze",    name: "Bronze",    img: "assets/ranks/bronze.png",    tint: "#b08463" },
  { index: 2, id: "silver",    name: "Silver",    img: "assets/ranks/silver.png",    tint: "#c4ccd4" },
  { index: 3, id: "gold",      name: "Gold",      img: "assets/ranks/gold.png",      tint: "#e2b714" },
  { index: 4, id: "platinum",  name: "Platinum",  img: "assets/ranks/platinum.png",  tint: "#5fb8c2" },
  { index: 5, id: "diamond",   name: "Diamond",   img: "assets/ranks/diamond.png",   tint: "#b482d9" },
  { index: 6, id: "ascendant", name: "Ascendant", img: "assets/ranks/ascendant.png", tint: "#4ec082" },
  { index: 7, id: "immortal",  name: "Immortal",  img: "assets/ranks/immortal.png",  tint: "#d15b75" },
  { index: 8, id: "radiant",   name: "Radiant",   img: "assets/ranks/radiant.png",   tint: "#f4e2a1" }
];

const ENDLESS_BASE_TABLE = {
  blind:      { T1: 8,  T2: 10, T3: 12, light: 16, hard: 24 },
  rescue1:    { T1: 2,  T2: 3,  T3: 4,  light: 6,  hard: 10 },
  rescue2:    { T1: -4, T2: -3, T3: -2, light: -1, hard: 1 },
  rescue3:    { T1: -8, T2: -7, T3: -6, light: -5, hard: 0 },
  rescue4:    { T1: -8, T2: -7, T3: -6, light: -5, hard: -6 },
  skipPenalty:{ T1: -5, T2: -6, T3: -7, light: -8, hard: -10 }
};

const BLITZ_BASE_TABLE = {
  blind:       { T1: 3, T2: 4, T3: 5 },
  rescue1:     1,
  rescue2:     -1,
  rescue3:     -3,
  skipPenalty: -3
};

export function getRankInfo(totalRR = 0) {
  const safeRR = Math.max(0, Math.round(totalRR));
  const rankIndex = Math.min(8, Math.floor(safeRR / RR_PER_RANK));
  const rrInTier = rankIndex === 8 ? safeRR - 8 * RR_PER_RANK : safeRR % RR_PER_RANK;
  const tier = RANK_TIERS[rankIndex];
  return {
    ...tier,
    rankIndex,
    totalRR: safeRR,
    rrInTier,
    isRadiant: rankIndex === 8
  };
}

export function getHotStreakBonus(streak) {
  if (streak >= 8) return 6;
  if (streak >= 5) return 4;
  if (streak >= 3) return 2;
  return 0;
}

export function getWpmSpeedBonus(wpm) {
  if (wpm >= 80) return 6;
  if (wpm >= 60) return 4;
  if (wpm >= 45) return 2;
  if (wpm >= 35) return 1;
  return 0;
}

export function getTimeBucket(tier = 1, bossType = null) {
  if (bossType === "hard") return "hardBoss";
  if (bossType === "light") return "lightBoss";
  const t = Math.min(3, Math.max(1, tier || 1));
  return `t${t}`;
}

const BEAT_BEST_BONUS = {
  t1: 2,
  t2: 3,
  t3: 4,
  lightBoss: 4,
  hardBoss: 5
};

export function getBeatBestTimeBonus(timeStats, elapsedMs, topicId, bucket, rescuedChunks = 0) {
  if (!elapsedMs || elapsedMs <= 0 || rescuedChunks >= 2 || !topicId) return 0;
  const topicEntry = timeStats?.byTopic?.[topicId]?.[bucket];
  if (!topicEntry || topicEntry.bestMs === null || topicEntry.bestMs === undefined) return 0;

  return elapsedMs < topicEntry.bestMs ? (BEAT_BEST_BONUS[bucket] || 0) : 0;
}

function recordTimeSample(timeStats, topicId, bucket, elapsedMs) {
  if (!elapsedMs || elapsedMs <= 0) return;
  const ms = Math.round(elapsedMs);

  const globalB = timeStats.byBucket[bucket];
  if (globalB) {
    globalB.totalMs += ms;
    globalB.count += 1;
    globalB.bestMs = globalB.bestMs === null ? ms : Math.min(globalB.bestMs, ms);
  }

  if (topicId) {
    if (!timeStats.byTopic[topicId]) {
      timeStats.byTopic[topicId] = createDefaultBucketMap();
    }
    const topicB = timeStats.byTopic[topicId][bucket];
    if (topicB) {
      topicB.totalMs += ms;
      topicB.count += 1;
      topicB.bestMs = topicB.bestMs === null ? ms : Math.min(topicB.bestMs, ms);
    }
  }
}

/**
 * Apply RR update for a single completed or skipped task.
 * Only "endless" and "blitz" are rated; "quick_practice" and "reattempt" are no-ops.
 */
export function applyTaskRR({
  mode,
  tier = 1,
  bossType = null, // "light" | "hard" | null
  topicId = "",
  outcome,         // "blind" | "rescued" | "skipped"
  rescuedChunks = 0,
  wpm = 0,
  elapsedMs = 0
}) {
  if (mode !== "endless" && mode !== "blitz") {
    return { rated: false, delta: 0 };
  }

  const rankState = getPlayerRank();
  const oldInfo = getRankInfo(rankState.totalRR);

  // Update streak & skip counters
  if (outcome === "skipped") {
    rankState.consecutiveSkips += 1;
    rankState.blindStreak = 0;
  } else {
    rankState.consecutiveSkips = 0;
    if (outcome === "blind") {
      rankState.blindStreak += 1;
      if (rankState.blindStreak > rankState.bestBlindStreak) {
        rankState.bestBlindStreak = rankState.blindStreak;
      }
    } else {
      rankState.blindStreak = 0;
    }
  }

  // Base delta
  let base = 0;
  const tierKey = bossType === "hard" ? "hard" : bossType === "light" ? "light" : `T${Math.min(3, Math.max(1, tier || 1))}`;

  if (mode === "endless") {
    if (outcome === "blind") {
      base = ENDLESS_BASE_TABLE.blind[tierKey];
    } else if (outcome === "rescued") {
      if (rescuedChunks >= 4) base = ENDLESS_BASE_TABLE.rescue4[tierKey];
      else if (rescuedChunks === 3) base = ENDLESS_BASE_TABLE.rescue3[tierKey];
      else if (rescuedChunks === 2) base = ENDLESS_BASE_TABLE.rescue2[tierKey];
      else base = ENDLESS_BASE_TABLE.rescue1[tierKey];
    } else {
      base = rankState.consecutiveSkips > 3 ? ENDLESS_BASE_TABLE.skipPenalty[tierKey] : 0;
    }
  } else {
    // Blitz
    const bTier = `T${Math.min(3, Math.max(1, tier || 1))}`;
    if (outcome === "blind") {
      base = BLITZ_BASE_TABLE.blind[bTier];
    } else if (outcome === "rescued") {
      if (rescuedChunks >= 3) base = BLITZ_BASE_TABLE.rescue3;
      else if (rescuedChunks === 2) base = BLITZ_BASE_TABLE.rescue2;
      else base = BLITZ_BASE_TABLE.rescue1;
    } else {
      base = rankState.consecutiveSkips > 3 ? BLITZ_BASE_TABLE.skipPenalty : 0;
    }
  }

  // Stacking bonuses
  const streakBonus = outcome === "blind" ? getHotStreakBonus(rankState.blindStreak) : 0;
  const speedBonus = outcome === "blind" ? getWpmSpeedBonus(wpm) : 0;
  const bucket = getTimeBucket(tier, bossType);
  const timeBonus =
    outcome !== "skipped"
      ? getBeatBestTimeBonus(rankState.timeStats, elapsedMs, topicId, bucket, rescuedChunks)
      : 0;
  const bossBonus = bossType ? base : 0;

  if (outcome !== "skipped" && elapsedMs > 0) {
    recordTimeSample(rankState.timeStats, topicId, bucket, elapsedMs);
  }

  const delta = base + streakBonus + speedBonus + timeBonus;
  const nextTotalRR = Math.max(0, rankState.totalRR + delta);
  rankState.totalRR = nextTotalRR;
  if (nextTotalRR > rankState.peakRR) {
    rankState.peakRR = nextTotalRR;
  }

  rankState.recentDeltas.push({
    ts: Date.now(),
    mode,
    delta,
    totalRR: nextTotalRR,
    breakdown: {
      base,
      streak: streakBonus,
      speed: speedBonus,
      time: timeBonus,
      boss: bossBonus
    }
  });
  if (rankState.recentDeltas.length > MAX_RECENT_DELTAS) {
    rankState.recentDeltas.splice(0, rankState.recentDeltas.length - MAX_RECENT_DELTAS);
  }

  const saved = setPlayerRank(rankState);
  const newInfo = getRankInfo(saved.totalRR);

  return {
    rated: true,
    delta,
    oldRank: oldInfo,
    newRank: newInfo,
    rankUp: newInfo.rankIndex > oldInfo.rankIndex,
    derank: newInfo.rankIndex < oldInfo.rankIndex,
    breakdown: { base, streak: streakBonus, speed: speedBonus, time: timeBonus, boss: bossBonus }
  };
}

/**
 * End-of-round Blitz bonus: +5 RR if >= 5 tasks cleared with >= 90% accuracy.
 */
export function applyBlitzRoundBonus({ solvedCount, accuracy }) {
  if (solvedCount < 5 || accuracy < 90) {
    return { awarded: false, delta: 0 };
  }
  const rankState = getPlayerRank();
  const oldInfo = getRankInfo(rankState.totalRR);
  const delta = 5;
  const nextTotalRR = Math.max(0, rankState.totalRR + delta);
  rankState.totalRR = nextTotalRR;
  if (nextTotalRR > rankState.peakRR) rankState.peakRR = nextTotalRR;

  rankState.recentDeltas.push({
    ts: Date.now(),
    mode: "blitz_bonus",
    delta,
    totalRR: nextTotalRR,
    breakdown: { base: 5, streak: 0, speed: 0, boss: 0 }
  });
  if (rankState.recentDeltas.length > MAX_RECENT_DELTAS) {
    rankState.recentDeltas.splice(0, rankState.recentDeltas.length - MAX_RECENT_DELTAS);
  }

  const saved = setPlayerRank(rankState);
  const newInfo = getRankInfo(saved.totalRR);

  return {
    awarded: true,
    delta,
    oldRank: oldInfo,
    newRank: newInfo,
    rankUp: newInfo.rankIndex > oldInfo.rankIndex,
    derank: false
  };
}
