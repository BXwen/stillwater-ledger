# Stillwater Ledger

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/BXwen/stillwater-ledger/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/BXwen/stillwater-ledger/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

A day on a mountain lake, kept in a ledger. Cast from a wooden dock at dawn, read the water for the dip of the float, fight the fish against the tension line, and write every catch down: species, weight, coins. Sell the day's luck back to the tackle shop — a longer rod, a steadier reel, firefly bait, an amber lantern for after dark — then chase the Moon Koi before the light is gone.

Twelve species, three fishing spots, and a clock that carries the sky from dawn through noon and golden hour into night. Which fish are awake depends on where you stand and what the light is doing. Plain Canvas 2D, no dependencies, no network: every fish, ripple and firefly is drawn by local code, and every sound is synthesized with Web Audio.

## Run it

```sh
node serve.ts
```

Then open the local address it prints in a desktop browser. Any static file server pointed at `game/` works too.

## How to play

- Aim with the mouse or arrow keys. Hold SPACE or the mouse button to charge the cast, release to throw.
- Watch the float. When it dips and the mark flashes, press SPACE or click to hook — too early or too late and the fish is gone.
- Hold to reel, release to ease. Keep the line tension inside the green zone: outside it, strain builds and the line can snap.
- Keys 1 / 2 / 3 move between Dock shallows, Reed bay and Deep ledge.
- L opens the day's ledger (species log and earnings), B opens the tackle shop, H is the field guide, M mutes, R starts a new day after the dusk summary.

## What is in the water

Common Bluegill, Perch, Carp and Catfish; uncommon Rainbow Trout, Pike, Bass and Koi; rare Golden Carp and Sturgeon; and two legendaries that only keep certain hours — the Moon Koi at night, the Storm Eel at dusk over the deep ledge. Each species is drawn with its own silhouette, fins and markings, in the catch portrait and as a shadow under the surface.

## Files

- `game/index.html` and `game/style.css` — the page and its frame.
- `game/src/config.js` — palette, spots, gear table, shared drawing helpers.
- `game/src/species.js` — the twelve species: rarity, weight, price, depth, active hours, spot weights.
- `game/src/state.js` — day state, coins, log, gear, quests, settling a catch.
- `game/src/input.js` — keyboard and mouse, cast charging.
- `game/src/casting.js` — cast arc, float, bite timing.
- `game/src/reeling.js` — the tension fight: stamina, strain, surges.
- `game/src/fish-art.js` — drawing every species, portrait and shadow.
- `game/src/scene.js` — sky, mountains, treeline, lake, dock, angler.
- `game/src/effects.js` — ripples, splashes, sparkles, fireflies.
- `game/src/hud.js` — top bar, spot tabs, tension meter, quest strip.
- `game/src/panels.js` — catch card, ledger, shop, field guide, dusk summary.
- `game/src/audio.js` — Web Audio plinks, splashes and reel clicks.
- `game/src/shots.js` — the four deterministic screenshot scenes.
- `game/src/game.js` — main loop and state machine wiring.
- `shots.json` — the four screenshot entries, cover first.
