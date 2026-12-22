# Endless Mode & Forgiving Chunk Engine

## Endless State Machine (`js/endless/endlessEngine.js`)
- **Banded Progression:** Shuffles topics within Band 1, then Band 2; lightly shuffles subtopics inside each topic.
- **Entry Gate & 5s Flashcard:** First flashcard starts blurred (`Press Space to start`). Once visible, 5s drain bar runs; **`Space`** toggles pause/resume, any other key skips to recall. Mastered subtopics (`>= 75`) skip the flashcard.
- **Stopwatch Indicator:** Small rotating stopwatch SVG (no numeric text) runs from flashcard reveal until right answer; pauses on blur/`visibilitychange`/`Esc`.
- **`Esc` Pause Menu:** Pauses timers and offers `Resume (Esc)`, `Show Flashcard`, `Restart Topic`, `Blitz`, `Library`, `Stats`.
- **In-Task Help Flashcard (`0 RR`):** Clicking `flashcard (0 RR)` beside `Alt+S skip` (or `Show Flashcard` in the pause menu) brings back the current subtopic's flashcard and returns you to the same question with a `0 RR` pill — Personal RR change is strictly **`0`** whether the question is solved or skipped.
- **Dynamic Boss Scaling (2/3 Blind Rule):** Tracks last 3 rated outcomes in `recentBlindWindow`. If `length === 3 && blindCount >= 2` → **Hard Boss (`5–7` lines)**, else **Light Boss (`2–3` lines)**.
- **Remediation Gate & Callbacks:** Rescued/skipped tasks must be cleared blind on a fresh question before topic completion. Cross-topic callbacks trigger every `7–15` tasks.

## Forgiving Chunk Engine (`js/core/inputValidator.js`)
- Free typing & `Backspace` inside `chunkBuffer`; mismatched chars render in muted red.
- **Damerau-Levenshtein `editDist(a, b)`:** 1-edit typos stay red with zero penalty.
- **Chunk Rescue:** Triggers on `editDist >= 2` wrong delimiter (spaces excluded — spaces never trigger rescue no matter how many are typed), `editDist >= 3` mid-word drift (ignoring spaces), or manual `Tab`. Plays `150ms` red shake, clears `chunkBuffer`, reveals active chunk ghost, counts max 1 rescue/chunk.
- **Multiline Space Newline + Indent:** When the next expected character is `\n`, pressing `Space` (or `Enter`) commits `\n` plus all leading indentation spaces on the next line, moving the cursor straight to the first non-space code character. `activeChunkText` and `ghostText` slice from `state.cursor` so indented lines never double-indent or misalign red highlights.
