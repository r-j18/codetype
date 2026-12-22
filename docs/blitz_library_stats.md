# Blitz Mode, Library, Practice Runner & Stats

## Blitz Mode (`js/blitz/blitzEngine.js`, `js/blitz/matcher.js`)
- `60s` countdown or `infinite` elapsed mode; typebox starts blurred (`#focus-overlay`) until clicked or typed into, and starts `ghost: off` by default (`Ctrl+G` to toggle).
- Custom dark-grey Topic Scope dropdown (`All Topics 1–5`, `Weakest Topics`, or specific Topic 1–5).
- Progressive round difficulty (`Round 1` T1 focus → `Round 2` T2 focus → `Round 3+` T3 focus).
- `Enter` / `Alt+S` skips; `Esc` opens the pause menu (`Resume`, `Restart Run`, `Endless`, `Library`, `Stats`).

## Library & Shared Practice Runner (`js/library/libraryView.js`, `js/practice/practiceRunner.js`)
- `Topic → Subtopic → Flashcards / Attempted Questions` (reopening `library` tab resets to main Topics menu).
- Unseen flashcards are blurred and require **2 clicks with an inline warning** to reveal.
- **`Practice (3 Qs)`** and **`Reattempt`** run unrated via `practiceRunner.js` using the Forgiving Chunk Engine.

## Stats & Analytics (`js/stats/statsView.js`)
- **Rank Hero Card + On-Demand Rank Ladder Modal:** Clicking the rank logo or `Rank` button opens the 9-tier Rank Ladder (`Iron` → `Radiant`) modal.
- **Overview Strip (8 tiles):** Total Attempts, Blind Accuracy %, Avg Solve Time, Total Mistakes, Topics Cleared, Best Blind Streak, Best Blitz WPM, Best Tasks/Min.
- **Overall & Per-Topic Time Buckets:** Avg & Best times for `T1`, `T2`, `T3`, `Light Boss`, `Hard Boss`.
- **3-Level Drill-Down** + bottom **Export JSON / Import JSON / Reset Progress** controls.
