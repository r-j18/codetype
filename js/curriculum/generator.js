// Parametric Blueprint Question Generator with Matched Slot Tuples,
// Strict Chunk Integrity Assertion, and 8–10 Anti-Repeat Cooldown.

import { POOLS } from "./pools.js";
import { getRecentSignatures, recordSignature } from "../storage.js";

const TEMPLATE_RE = /\{\{([a-zA-Z0-9_]+)\}\}/g;

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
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
 *   (Only for independent value pools.)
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
    // Validate that every value is an array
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
      // Merge slots; flip overrides bundle only if same key (excluding `key`)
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
 */
export function materializeCandidate(candidate, meta = {}) {
  const { blueprint, bundleKey, flipKey, vars, signature } = candidate;
  const prompt = fillTemplate(blueprint.promptTpl, vars);
  const rawChunks = blueprint.chunkTpls.map((tpl) => fillTemplate(tpl, vars));
  const target = blueprint.targetTpl
    ? fillTemplate(blueprint.targetTpl, vars)
    : rawChunks.join("");

  // Mandatory integrity invariant
  if (rawChunks.join("") !== target) {
    throw new Error(
      `Chunk integrity violation for signature "${signature}": ` +
        `chunks.join("")="${rawChunks.join("")}" !== target="${target}"`
    );
  }

  return {
    id: `${signature}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    signature,
    blueprintId: blueprint.id,
    bundleKey,
    flipKey,
    topicId: meta.topicId || blueprint.topicId || "",
    subtopicId: meta.subtopicId || blueprint.subtopicId || "",
    tier: blueprint.tier || 1,
    isBoss: Boolean(blueprint.isBoss || meta.isBoss),
    prompt,
    target,
    chunks: rawChunks
  };
}

/**
 * Select a question from an array of blueprints while enforcing:
 * 1. Optional target tier preference (falls back to nearest available tier)
 * 2. Per-subtopic 8–10 question anti-repeat cooldown via `recentSignatures`
 * 3. Preference for a different `blueprintId` or `flipKey` vs the immediately preceding signature
 * 4. Deadlock-free fallback to the least-recently-seen signature when pool < cooldown window
 */
export function generateFromBlueprints(blueprints, options = {}) {
  const {
    topicId = "",
    subtopicId = "",
    preferredTier = null,
    excludeSignatures = [],
    record = true,
    isBoss = false
  } = options;

  if (!Array.isArray(blueprints) || blueprints.length === 0) {
    throw new Error(`No blueprints available for subtopic "${subtopicId}"`);
  }

  // Filter by preferred tier if any blueprint matches; otherwise use all
  let poolBlueprints = blueprints;
  if (preferredTier !== null) {
    const exactTier = blueprints.filter((b) => (b.tier || 1) === preferredTier);
    if (exactTier.length > 0) {
      poolBlueprints = exactTier;
    } else {
      // Closest tier fallback
      const sorted = [...blueprints].sort(
        (a, b) =>
          Math.abs((a.tier || 1) - preferredTier) -
          Math.abs((b.tier || 1) - preferredTier)
      );
      const bestDist = Math.abs((sorted[0].tier || 1) - preferredTier);
      poolBlueprints = sorted.filter(
        (b) => Math.abs((b.tier || 1) - preferredTier) === bestDist
      );
    }
  }

  const allCandidates = blueprints.flatMap((bp) => expandBlueprint(bp));
  const tierCandidates = poolBlueprints.flatMap((bp) => expandBlueprint(bp));

  const persistedRecent = subtopicId ? getRecentSignatures(subtopicId) : [];
  const blockedList = [...persistedRecent, ...excludeSignatures];
  const blockedSet = new Set(blockedList);

  const lastSig = persistedRecent.length > 0
    ? persistedRecent[persistedRecent.length - 1]
    : null;
  const lastParts = lastSig ? lastSig.split("|") : null;
  const lastBpId = lastParts ? lastParts[0] : null;
  const lastFlipKey = lastParts ? lastParts[2] : null;

  // 1. Fresh candidates inside preferred tier
  let available = tierCandidates.filter((c) => !blockedSet.has(c.signature));

  // 2. If preferred tier exhausted, widen to all tiers of this subtopic
  if (available.length === 0) {
    available = allCandidates.filter((c) => !blockedSet.has(c.signature));
  }

  let chosen;
  if (available.length > 0) {
    // Prefer different blueprint or flip over immediately preceding question
    const varied = lastBpId
      ? available.filter((c) => c.blueprint.id !== lastBpId || c.flipKey !== lastFlipKey)
      : available;
    chosen = pickRandom(varied.length > 0 ? varied : available);
  } else {
    // 3. Combinatorial pool smaller than cooldown window:
    //    pick least-recently-seen signature so generation never deadlocks.
    const recencyIndex = new Map();
    blockedList.forEach((sig, idx) => recencyIndex.set(sig, idx));

    const sortedByAge = [...allCandidates].sort((a, b) => {
      const idxA = recencyIndex.has(a.signature) ? recencyIndex.get(a.signature) : -1;
      const idxB = recencyIndex.has(b.signature) ? recencyIndex.get(b.signature) : -1;
      return idxA - idxB;
    });
    chosen = sortedByAge[0];
  }

  const question = materializeCandidate(chosen, { topicId, subtopicId, isBoss });

  if (record && subtopicId) {
    recordSignature(subtopicId, question.signature);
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
  const usedInBatch = [];
  for (let i = 0; i < count; i++) {
    const q = generateQuestion(subtopic, {
      ...options,
      excludeSignatures: [...(options.excludeSignatures || []), ...usedInBatch]
    });
    usedInBatch.push(q.signature);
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
  return {
    id: attempt.id || `reattempt-${Date.now()}`,
    signature: attempt.signature || "",
    topicId: attempt.topicId || "",
    subtopicId: attempt.subtopicId || "",
    tier: attempt.tier || 1,
    isBoss: Boolean(attempt.isBoss),
    prompt: attempt.prompt,
    target,
    chunks
  };
}
