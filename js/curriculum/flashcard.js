// Shared flashcard normalization helper with legacy fallback and blueprint mapping.
// Card schema:
//   { title: string, rows: Array<{ code: string, note: string }>, gotchas: string[], blueprintIds?: string[] }
// Subtopic schema: prefers `flashcards: Card[]`, falls back to legacy single `flashcard`.

export function normalizeFlashcard(fc, fallbackTitle = "") {
  const safe = fc && typeof fc === "object" ? fc : {};

  const title =
    typeof safe.title === "string" && safe.title.trim()
      ? safe.title.trim()
      : fallbackTitle;

  let rows = [];
  if (Array.isArray(safe.rows) && safe.rows.length > 0) {
    rows = safe.rows
      .map((r) => ({
        code: r && typeof r.code === "string" ? r.code : String(r ?? ""),
        note: r && typeof r.note === "string" ? r.note : ""
      }))
      .filter((r) => r.code.trim().length > 0);
  } else if (typeof safe.syntax === "string" && safe.syntax.trim()) {
    rows = safe.syntax
      .split("|")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((code) => ({ code, note: "" }));
  }

  let gotchas = [];
  if (Array.isArray(safe.gotchas) && safe.gotchas.length > 0) {
    gotchas = safe.gotchas
      .map((g) => (typeof g === "string" ? g.trim() : String(g ?? "")))
      .filter(Boolean);
  } else if (typeof safe.gotcha === "string" && safe.gotcha.trim()) {
    gotchas = [safe.gotcha.trim()];
  }

  const blueprintIds = Array.isArray(safe.blueprintIds)
    ? safe.blueprintIds.filter((id) => typeof id === "string" && id.trim().length > 0)
    : [];

  return { title, rows, gotchas, blueprintIds };
}

export function normalizeFlashcards(subtopic) {
  const safe = subtopic && typeof subtopic === "object" ? subtopic : {};
  const fallbackTitle = typeof safe.title === "string" ? safe.title : "";

  if (Array.isArray(safe.flashcards) && safe.flashcards.length > 0) {
    return safe.flashcards.map((fc) => normalizeFlashcard(fc, fallbackTitle));
  }
  if (safe.flashcard) {
    return [normalizeFlashcard(safe.flashcard, fallbackTitle)];
  }
  return [];
}

/**
 * Returns the index of the flashcard linked to `blueprintId`, or -1 if none matches.
 */
export function findCardIndexForBlueprint(subtopic, blueprintId) {
  if (!blueprintId) return -1;
  const cards = normalizeFlashcards(subtopic);
  return cards.findIndex((c) => c.blueprintIds.includes(blueprintId));
}

/**
 * Returns card indices in `subtopic` that cover at least one blueprint at `tier`.
 * Falls back to all card indices if none match the exact tier.
 */
export function getCardIndicesForTier(subtopic, tier) {
  const cards = normalizeFlashcards(subtopic);
  if (cards.length === 0) return [];
  const bps = Array.isArray(subtopic?.blueprints) ? subtopic.blueprints : [];
  if (bps.length === 0 || typeof tier !== "number") {
    return cards.map((_, i) => i);
  }
  const tierBpIds = new Set(bps.filter((b) => (b.tier || 1) === tier).map((b) => b.id));
  const matched = [];
  cards.forEach((c, idx) => {
    if (c.blueprintIds.some((id) => tierBpIds.has(id))) {
      matched.push(idx);
    }
  });
  return matched.length > 0 ? matched : cards.map((_, i) => i);
}
