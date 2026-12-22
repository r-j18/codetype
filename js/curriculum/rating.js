// Adaptive subtopic difficulty calibration (0–100)
// Updated ONLY by Endless Mode. Blitz, Quick Practice, and Reattempt are unrated.

import { getSubtopicStats, setSubtopicStats, DEFAULT_SUBTOPIC_RATING } from "../storage.js";

export const MASTERED_THRESHOLD = 75;
export const T2_THRESHOLD = 40;
export const FAST_CLEAR_MS = 6500;

export const RATING_DELTAS = {
  blindFast: 18,
  blindSlow: 10,
  rescuedOne: -12,
  rescuedManyOrSkip: -25
};

export function clampRating(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function ratingToTier(rating) {
  if (rating >= MASTERED_THRESHOLD) return 3;
  if (rating >= T2_THRESHOLD) return 2;
  return 1;
}

export function isMastered(rating) {
  return rating >= MASTERED_THRESHOLD;
}

export function getTierLabel(tier) {
  if (tier === 3) return "T3 Mastered";
  if (tier === 2) return "T2";
  return "T1";
}

export function getSubtopicRating(subtopicId) {
  return getSubtopicStats(subtopicId).rating ?? DEFAULT_SUBTOPIC_RATING;
}

export function getSubtopicTier(subtopicId) {
  return ratingToTier(getSubtopicRating(subtopicId));
}

/**
 * Compute and persist immediate between-question rating update for Endless Mode.
 * @param {string} subtopicId
 * @param {{ outcome: "blind"|"rescued"|"skipped", rescuedChunks?: number, durationMs?: number }} result
 * @returns {{ ratingBefore: number, ratingAfter: number, delta: number, droppedFromMastery: boolean, tierAfter: number }}
 */
export function applyEndlessResult(subtopicId, result) {
  const stats = getSubtopicStats(subtopicId);
  const ratingBefore = clampRating(stats.rating);
  const wasMastered = isMastered(ratingBefore);

  let delta = 0;
  if (result.outcome === "blind") {
    const isFast = typeof result.durationMs === "number" && result.durationMs <= FAST_CLEAR_MS;
    delta = isFast ? RATING_DELTAS.blindFast : RATING_DELTAS.blindSlow;
    stats.blindClears += 1;
  } else if (result.outcome === "rescued") {
    const rescuedChunks = Math.max(1, Number(result.rescuedChunks) || 1);
    delta = rescuedChunks >= 2 ? RATING_DELTAS.rescuedManyOrSkip : RATING_DELTAS.rescuedOne;
    stats.rescuedClears += 1;
  } else {
    // skipped
    delta = RATING_DELTAS.rescuedManyOrSkip;
    stats.skips += 1;
  }

  const ratingAfter = clampRating(ratingBefore + delta);
  stats.rating = ratingAfter;
  setSubtopicStats(subtopicId, stats);

  return {
    ratingBefore,
    ratingAfter,
    delta: ratingAfter - ratingBefore,
    droppedFromMastery: wasMastered && !isMastered(ratingAfter),
    tierAfter: ratingToTier(ratingAfter)
  };
}
