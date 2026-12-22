// Parametric Blueprint Question Generator with Matched Slot Tuples,
// Strict Chunk Integrity Assertion, Optional `given` & Per-Chunk `alts`,
// Shuffle Bag per (subtopic + tier) with No Back-to-Back Repeat Across Reshuffle,
// and FIFO-20 `recentSignatures` Parameter Cooldown.

import { POOLS } from "./pools.js";
import {
  getRecentSignatures,
  recordSignature,
  getBlueprintBagState,
  setBlueprintBagState
} from "../storage.js";

const TEMPLATE_RE = /\{\{([a-zA-Z0-9_]+)\}\}/g;

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function refillBag(bpIds, lastId) {
  const fresh = shuffle(bpIds);
  if (fresh.length > 1 && lastId && fresh[0] === lastId) {
    const swapIdx = 1 + Math.floor(Math.random() * (fresh.length - 1));
    [fresh[0], fresh[swapIdx]] = [fresh[swapIdx], fresh[0]];
  }
  return fresh;
}

/**
 * Replace `{{slot}}` placeholders in a template string using `vars`.
 * Throws if a placeholder has no matching value so malformed blueprints fail loudly.
 */
export function fillTemplate(tpl, vars) {
  if (typeof tpl !== "string") {
    throw new Error(`Expected template string, got ${typeof tpl}`);
  }
  return tpl.replace(TEMPLATE_RE, (_, key) => {
    if (!(key in vars)) {
      throw new Error(`Missing template slot "{{${key}}}" in template: ${tpl}`);
    }
    return String(vars[key]);
  });
}

function getPoolArray(poolRef) {
  if (!poolRef) return null;
  if (Array.isArray(poolRef)) return poolRef;
  if (typeof poolRef === "string") {
    const resolved = POOLS[poolRef];
    if (!resolved) {
      throw new Error(`Unknown named pool "${poolRef}"`);
    }
    return resolved;
  }
  return null;
}

/**
 * Expand an inline `pool` definition:
 * - If it is an Array of objects: treat as MATCHED slot tuples (never Cartesian!).
 * - If it is a plain Object mapping keys -> Arrays: compute Cartesian product.
 */
function expandInlinePool(poolObj) {
  if (!poolObj) return [{ key: "default" }];
  if (Array.isArray(poolObj)) {
    return poolObj.map((tuple, idx) => ({
      ...tuple,
      key: tuple.key || `t${idx}`
    }));
  }
  if (typeof poolObj === "object") {
    const entries = Object.entries(poolObj);
    if (entries.length === 0) return [{ key: "default" }];
    let combos = [{}];
    for (const [slotName, values] of entries) {
      if (!Array.isArray(values)) {
        throw new Error(`Inline pool slot "${slotName}" must be an array`);
      }
      const next = [];
      for (const base of combos) {
        for (const val of values) {
          next.push({ ...base, [slotName]: val });
        }
      }
      combos = next;
    }
    return combos.map((combo, idx) => ({
      ...combo,
      key: combo.key || `c${idx}`
    }));
  }
  throw new Error(`Unsupported inline pool type: ${typeof poolObj}`);
}

/**
 * Expand a single blueprint into all valid `{ blueprint, bundleKey, flipKey, vars, signature }` candidates.
 * Respects matched slot tuples strictly.
 */
export function expandBlueprint(blueprint) {
  if (!blueprint || !blueprint.id) {
    throw new Error("Blueprint must have an id");
  }

  let bundles;
  if (blueprint.bundlePool) {
    bundles = getPoolArray(blueprint.bundlePool);
  } else if (blueprint.pool) {
    bundles = expandInlinePool(blueprint.pool);
  } else {
    bundles = [{ key: "default" }];
  }

  const flips = blueprint.flipPool
    ? getPoolArray(blueprint.flipPool)
    : [{ key: "default" }];

  const candidates = [];
  for (let bi = 0; bi < bundles.length; bi++) {
    const bundle = bundles[bi];
    const bundleKey = bundle.key || bundle.id || `b${bi}`;
    for (let fi = 0; fi < flips.length; fi++) {
      const flip = flips[fi];
      const flipKey = flip.key || flip.id || `f${fi}`;
      const { key: _bk, ...bundleSlots } = bundle;
      const { key: _fk, ...flipSlots } = flip;
      const vars = { ...bundleSlots, ...flipSlots };
      const signature = `${blueprint.id}|${bundleKey}|${flipKey}`;
      candidates.push({
        blueprint,
        bundleKey,
        flipKey,
        vars,
        signature
      });
    }
  }
  return candidates;
}

/**
 * Materialize a candidate into a concrete question object and assert chunk integrity.
 * Supports optional per-chunk `alts` via either:
 *   - `blueprint.chunkAltsTpls`: parallel array of `string[] | null`
 *   - object entries `{ text, alts }` inside `blueprint.chunkTpls`
 */
export function materializeCandidate(candidate, meta = {}) {
  const { blueprint, bundleKey, flipKey, vars, signature } = candidate;
  const givenSrc = blueprint.givenTpl ?? blueprint.given ?? "";
  const given = givenSrc ? fillTemplate(givenSrc, vars).trim() : "";
  const prompt = fillTemplate(blueprint.promptTpl, vars);

  const rawChunks = [];
  const rawAlts = [];
  let hasAnyAlt = false;

  for (let i = 0; i < blueprint.chunkTpls.length; i++) {
    const entry = blueprint.chunkTpls[i];
    const isObj = entry && typeof entry === "object" && typeof entry.text === "string";
    const chunkText = fillTemplate(isObj ? entry.text : entry, vars);
    rawChunks.push(chunkText);

    const altTplList = isObj
      ? entry.alts
      : (Array.isArray(blueprint.chunkAltsTpls) ? blueprint.chunkAltsTpls[i] : null);

    if (Array.isArray(altTplList) && altTplList.length > 0) {
      const filled = [];
      const seen = new Set([chunkText]);
      for (const altTpl of altTplList) {
        const altStr = fillTemplate(altTpl, vars);
        if (!seen.has(altStr)) {
          seen.add(altStr);
          filled.push(altStr);
        }
      }
      if (filled.length > 0) {
        hasAnyAlt = true;
        rawAlts.push(filled);
      } else {
        rawAlts.push(null);
      }
    } else {
      rawAlts.push(null);
    }
  }

  const target = blueprint.targetTpl
    ? fillTemplate(blueprint.targetTpl, vars)
    : rawChunks.join("");

  if (rawChunks.join("") !== target) {
    throw new Error(
      `Chunk integrity violation for signature "${signature}": ` +
        `chunks.join("")="${rawChunks.join("")}" !== target="${target}"`
    );
  }

  const question = {
    id: `${signature}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    signature,
    blueprintId: blueprint.id,
    bundleKey,
    flipKey,
    topicId: meta.topicId || blueprint.topicId || "",
    subtopicId: meta.subtopicId || blueprint.subtopicId || "",
    tier: blueprint.tier || 1,
    isBoss: Boolean(blueprint.isBoss || meta.isBoss),
    given,
    prompt,
    target,
    chunks: rawChunks
  };
  if (hasAnyAlt) {
    question.chunkAlts = rawAlts;
  }
  return question;
}

function pickCandidateForBlueprint(bp, blockedSigSet, sigRecency) {
  const candidates = expandBlueprint(bp);
  const fresh = candidates.filter((c) => !blockedSigSet.has(c.signature));
  if (fresh.length > 0) {
    return pickRandom(fresh);
  }
  const sorted = [...candidates].sort((a, b) => {
    const idxA = sigRecency.has(a.signature) ? sigRecency.get(a.signature) : -1;
    const idxB = sigRecency.has(b.signature) ? sigRecency.get(b.signature) : -1;
    return idxA - idxB;
  });
  return sorted[0];
}

/**
 * Select a question from an array of blueprints using:
 * 1. Optional target tier preference (falls back to nearest available tier)
 * 2. Persistent shuffle bag per `(subtopicId, tier)`:
 *    every blueprint in the tier is drawn once in random order, then reshuffled
 *    with a guaranteed no-back-to-back repeat across the reshuffle boundary.
 * 3. Per-subtopic `recentSignatures` FIFO cooldown (cap = 20) for parameter selection,
 *    with LRU fallback only if every combo of the drawn blueprint is in cooldown.
 */
export function generateFromBlueprints(blueprints, options = {}) {
  const {
    topicId = "",
    subtopicId = "",
    preferredTier = null,
    allowedBlueprintIds = null,
    excludeSignatures = [],
    excludeBlueprintIds = [],
    record = true,
    isBoss = false
  } = options;

  if (!Array.isArray(blueprints) || blueprints.length === 0) {
    throw new Error(`No blueprints available for subtopic "${subtopicId}"`);
  }

  let poolBlueprints = blueprints;
  if (Array.isArray(allowedBlueprintIds) && allowedBlueprintIds.length > 0) {
    const allowedSet = new Set(allowedBlueprintIds);
    const scoped = blueprints.filter((b) => allowedSet.has(b.id));
    if (scoped.length > 0) {
      poolBlueprints = scoped;
    }
  }

  let effectiveTier = "all";
  if (preferredTier !== null) {
    const exactTier = poolBlueprints.filter((b) => (b.tier || 1) === preferredTier);
    if (exactTier.length > 0) {
      poolBlueprints = exactTier;
      effectiveTier = String(preferredTier);
    } else {
      const sorted = [...poolBlueprints].sort(
        (a, b) =>
          Math.abs((a.tier || 1) - preferredTier) -
          Math.abs((b.tier || 1) - preferredTier)
      );
      const bestDist = Math.abs((sorted[0].tier || 1) - preferredTier);
      poolBlueprints = sorted.filter(
        (b) => Math.abs((b.tier || 1) - preferredTier) === bestDist
      );
      effectiveTier = String(poolBlueprints[0].tier || 1);
    }
  }

  const bpById = new Map(poolBlueprints.map((b) => [b.id, b]));
  const validBpIds = poolBlueprints.map((b) => b.id);
  const excludeBpSet = new Set(excludeBlueprintIds);

  const bagKey = subtopicId && !isBoss
    ? `${subtopicId}|T${effectiveTier}${Array.isArray(allowedBlueprintIds) && allowedBlueprintIds.length > 0 ? "|C" + [...allowedBlueprintIds].sort().join(",") : ""}`
    : "";
  const stored = bagKey ? getBlueprintBagState(bagKey) : { bag: [], lastId: null };
  let bag = stored.bag.filter((id) => bpById.has(id));
  const lastId = stored.lastId;

  if (bag.length === 0) {
    bag = refillBag(validBpIds, lastId);
  }

  // Pick the first id in the bag not excluded (keeps excluded ids in the bag for later draws)
  let pickIdx = bag.findIndex((id) => !excludeBpSet.has(id));
  if (pickIdx === -1) {
    const fresh = refillBag(validBpIds, lastId);
    const nonExcludedIdx = fresh.findIndex((id) => !excludeBpSet.has(id));
    if (nonExcludedIdx !== -1) {
      bag = fresh;
      pickIdx = nonExcludedIdx;
    } else {
      pickIdx = 0;
    }
  }

  // Extra safety against immediate repeat when > 1 blueprint exists
  if (validBpIds.length > 1 && bag[pickIdx] === lastId) {
    const altIdx = bag.findIndex((id, idx) => idx !== pickIdx && id !== lastId && !excludeBpSet.has(id));
    if (altIdx !== -1) {
      [bag[pickIdx], bag[altIdx]] = [bag[altIdx], bag[pickIdx]];
    } else {
      const otherIds = validBpIds.filter((id) => id !== lastId && !excludeBpSet.has(id));
      if (otherIds.length > 0) {
        const chosenId = pickRandom(otherIds);
        bag.splice(pickIdx, 1);
        const existingOther = bag.indexOf(chosenId);
        if (existingOther !== -1) bag.splice(existingOther, 1);
        bag.unshift(chosenId);
        pickIdx = 0;
      }
    }
  }

  const [chosenBpId] = bag.splice(pickIdx, 1);
  const chosenBp = bpById.get(chosenBpId) || poolBlueprints[0];

  const persistedRecentSigs = subtopicId ? getRecentSignatures(subtopicId) : [];
  const blockedSigList = [...persistedRecentSigs, ...excludeSignatures];
  const blockedSigSet = new Set(blockedSigList);
  const sigRecency = new Map();
  blockedSigList.forEach((sig, idx) => sigRecency.set(sig, idx));

  const chosen = pickCandidateForBlueprint(chosenBp, blockedSigSet, sigRecency);
  const question = materializeCandidate(chosen, { topicId, subtopicId, isBoss });

  if (record && subtopicId) {
    recordSignature(subtopicId, question.signature);
    if (bagKey) {
      setBlueprintBagState(bagKey, { bag, lastId: chosenBp.id });
    }
  }

  return question;
}

/**
 * Convenience wrapper to generate a question directly from a subtopic object.
 */
export function generateQuestion(subtopic, options = {}) {
  return generateFromBlueprints(subtopic.blueprints, {
    ...options,
    topicId: options.topicId || subtopic.topicId || "",
    subtopicId: options.subtopicId || subtopic.id || ""
  });
}

/**
 * Generate a batch of distinct questions (used by Library Quick Practice: 3 Qs).
 */
export function generateBatch(subtopic, count = 3, options = {}) {
  const results = [];
  const usedSigs = [];
  const usedBps = [];
  for (let i = 0; i < count; i++) {
    const q = generateQuestion(subtopic, {
      ...options,
      excludeSignatures: [...(options.excludeSignatures || []), ...usedSigs],
      excludeBlueprintIds: [...(options.excludeBlueprintIds || []), ...usedBps]
    });
    usedSigs.push(q.signature);
    usedBps.push(q.blueprintId);
    results.push(q);
  }
  return results;
}

/**
 * Create an exact unmutated question object for Reattempt (Library & Stats).
 */
export function cloneExactQuestion(attempt) {
  const chunks = Array.isArray(attempt.chunks) && attempt.chunks.length > 0
    ? [...attempt.chunks]
    : [attempt.target];
  const target = attempt.target;
  if (chunks.join("") !== target) {
    throw new Error(`Reattempt chunk integrity violation for "${attempt.signature}"`);
  }
  const cloned = {
    id: attempt.id || `reattempt-${Date.now()}`,
    signature: attempt.signature || "",
    blueprintId: attempt.blueprintId || (attempt.signature ? attempt.signature.split("|")[0] : ""),
    topicId: attempt.topicId || "",
    subtopicId: attempt.subtopicId || "",
    tier: attempt.tier || 1,
    isBoss: Boolean(attempt.isBoss),
    given: attempt.given || "",
    prompt: attempt.prompt,
    target,
    chunks
  };
  if (Array.isArray(attempt.chunkAlts)) {
    cloned.chunkAlts = attempt.chunkAlts.map((a) => (Array.isArray(a) ? [...a] : null));
  }
  return cloned;
}
