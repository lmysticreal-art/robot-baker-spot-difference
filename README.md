# robot-baker-spot-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/lmysticreal-art/robot-baker-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/lmysticreal-art/robot-baker-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**The Robot Baker — Spot the Difference.** A square-headed robot baker hides
eight sneaky changes in each of three hand-drawn scenes: the Midnight Bakery,
the Morning Market and the Lantern Garden at dusk. Twenty-four differences in
all, drawn entirely in code as flat ligne-claire SVG — no image files, no
libraries, no network.

Click a spot that differs between the two pictures (either side works) and a
gold ring pops onto both panels with a chime that climbs with your streak.
Misses shake the picture, flash a red ✕ and add five seconds; hints pulse a
dashed gold ring around an unfound difference for 50 points. A clock counts
up against each scene's par time, difficulty rises from big colour flips to
small quiet details, and clearing all three scenes earns the 24/24 Grand
Baker celebration. Keys: `H` hint, `R` restart, `1`/`2`/`3` scenes.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser — it is plain static
files. Screenshot states live at `?shot=cover`, `?shot=market`,
`?shot=garden` and `?shot=win`; `?selftest=1` clicks all 24 differences and
reports the result in the page.

## Layout

- `game/index.html` — page, warm dark frame, marker and overlay styles
- `game/src/main.js` — game state and flow: guessing, hints, progression
- `game/src/scenes.js` — the three scenes and their 24 differences
- `game/src/paint-bakery.js`, `paint-market.js`, `paint-garden.js` — one
  painter per scene; each draws both variants, flipping only its eight spots
- `game/src/draw.js` — shared SVG primitives and the robot himself
- `game/src/hud.js` — counter, clock, score chips and scene tabs
- `game/src/audio.js` — WebAudio chimes, no audio files
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to the
  output folder and writes `dossier.json` via `vendor/makefun-game.ts`

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
