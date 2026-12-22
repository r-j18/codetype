# Personal Rating & Valorant Rank System (`js/core/rankEngine.js`)

## 9 Flat Tiers (`RR_PER_RANK = 200`, `0` to `1600+` RR)
1. `Iron` (`0–199`) `#8b8d91` | 2. `Bronze` (`200–399`) `#b08463` | 3. `Silver` (`400–599`) `#c4ccd4` | 4. `Gold` (`600–799`) `#e2b714` | 5. `Platinum` (`800–999`) `#5fb8c2` | 6. `Diamond` (`1000–1199`) `#b482d9` | 7. `Ascendant` (`1200–1399`) `#4ec082` | 8. `Immortal` (`1400–1599`) `#d15b75` | 9. `Radiant` (`1600+`) `#f4e2a1`.
- Assets: `assets/ranks/{tier}.png` (with `onerror` fallback to muted tinted dot).

## Mode Scope & Scoring
- **Rated:** Endless Mode & Blitz Mode (Blitz updates Personal RR only; subtopic mastery stays Endless-only).
- **Unrated:** Library Quick Practice & Reattempt.
- **Endless Base Delta:** Blind `T1:+8, T2:+10, T3:+12, Light:+16, Hard:+24`; 1 Rescue `+2/+3/+4/+6/+10`; 2 Rescues `-4/-3/-2/-1/+1`; 3 Rescues `-8/-7/-6/-5/0`; 4+ Rescues `-8/-7/-6/-5/-6`; Skip `1–3`: `0`, `4+`: `-5/-6/-7/-8/-10`.
- **Blitz Base Delta:** Blind `T1:+3, T2:+4, T3:+5`; 1 Rescue `+1`; 2 Rescues `-1`; 3+ Rescues `-3`; Skip `1–3`: `0`, `4+`: `-3`; End-of-round bonus `+5 RR` (`>= 5` tasks & `>= 90%` acc).
- **Stacking Bonuses (Blind / `< 2` rescues):**
  - Hot Streak: `3–4` (`+2`), `5–7` (`+4`), `8+` (`+6`).
  - WPM Speed: `35–44` (`+1`), `45–59` (`+2`), `60–79` (`+4`), `80+` (`+6`).
  - **Beat-Best-Time Bonus:** Compares `elapsedMs` (started when Flashcard is visible/unblurred, paused on blur/`visibilitychange`/`Esc`, stopped on right answer) against prior `bestMs` for `(topicId, bucket)`: `t1: +2`, `t2: +3`, `t3: +4`, `lightBoss: +4`, `hardBoss: +5` (`0` if `bestMs === null` or `rescuedChunks >= 2`).
