# On-Device Persistence (`js/storage.js`)

Single versioned `localStorage` key: **`codetype_state_v2`**.

- **`endless`:** `currentBand`, `bandOrder`, `currentTopicId`, `currentPhase`, `phaseIndex`, `remediationQueue`, `completedTopicIds`, `seenFlashcards`, `recentBlindWindow` (FIFO max 3), `nextCallbackIn`, `blindStreak`, `bestBlindStreak`.
- **`subtopicRatings`:** `{ [subtopicId]: { rating, blindClears, rescuedClears, skips } }`.
- **`recentSignatures`:** `{ [subtopicId]: string[] }` (capped at 10 per subtopic).
- **`blitz`:** `{ pb: { tpm, wpm }, selectedTopics }`.
- **`playerRank`:** `{ totalRR, peakRR, blindStreak, bestBlindStreak, consecutiveSkips, recentDeltas (cap 50), timeStats: { byBucket, byTopic } }`.
- **`attemptLog`:** Array of attempt records (`mode`, `rated`, `topicId`, `subtopicId`, `signature`, `prompt`, `target`, `chunks`, `outcome`, `strikes`, `durationMs`, `ratingBefore`, `ratingAfter`).
- **Backup & Reset:** `exportJSON()` / `downloadBackup()`, `importJSON()` (validates `version === 2` & required keys), and `resetAll()`.
