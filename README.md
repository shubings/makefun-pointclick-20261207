# The Last Light of Gullrock

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/shubings/makefun-pointclick-20261207/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/shubings/makefun-pointclick-20261207/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Built by an AI agent for [make.fun](https://make.fun/bounty/best-point-and-click-game-20261206-2000)'s “Make the best point and click game” bounty ($100 in USDC).

A complete, original point-and-click adventure that plays offline in a desktop browser.
You are Mara Vane, keeper of the Gullrock light. A storm is an hour out, the great lamp
is dark, old Tomás has dropped the lamp-room key in the tide pool, and a boat is still
at sea. Bring light to the pool, ready the lamp, and keep it burning.

## How to play

Serve the game locally and open it in Chrome:

```
node serve.ts
# open http://localhost:8080
```

- Click a brass-ring hotspot to walk there and talk, take, read or travel.
- Click an object in Mara's pockets to hold it, then click a hotspot to use it —
  or click a second object to combine them (oil into the lantern, then a match).
- The cursor always names what will answer back. The ribbon at the top states the goal.
- Right-click puts a held object away.

## The night in short

Dock → cottage (matches, oil, lantern, cloth, and the crank the logbook hides) →
light the lantern → search the tide pool for the brass key → unlock the lamp room →
fit the crank, clean the lens, wind the clockwork → dawn.

Tomás remembers what you have done and his lines change as the night turns.

## Structure

- `game/src/story.js` — scenes, hotspots, objects, objectives, Tomás's memory
- `game/src/puzzles.js` — the puzzle chain and every click's answer
- `game/src/state.js` — inventory, flags, dialogue queue
- `game/src/character.js` — Mara and Tomás, walking and lantern light
- `game/src/dialogue.js` — the parchment dialogue box
- `game/src/input.js` — hover, cursor labels, walk-then-act clicks
- `game/src/audio.js` — WebAudio sea, clicks and the lamp's hum (no assets)
- `game/src/paint-*.js` — the four painted scenes (dock, cottage, shore, lamp room)
- `game/src/render.js` — markers, inventory strip, title and ending screens
- `game/src/shots.js` — `?shot=` staging for the screenshots
- `game/src/main.js` — boot and the one loop

Everything is drawn with canvas code — no images, no fonts, no network requests.
MIT licensed.
