# Letter Tide 🌊

[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/nguyenhuong74/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/nguyenhuong74/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Letters drift in a tide pool. Catch them, spell words, and reach **300 points
before the rising tide floods the pool**.

## The twist

- ⭐ One **glowing tide-letter** drifts in the pool — any word using it scores double.
- 🔗 **Chain bonus:** start your next word with the last letter of the previous
  word and your multiplier grows (up to ×5).
- 🌊 The tide rises every second; longer words push it back furthest.
- Every pool is seeded from a real word, so a long word is always hiding in it.
  A hint (H, −15 points) reveals the longest word the pool can spell.

## How to play

- **Click** drifting letter bubbles, or **type** letters, to build a word in the tray.
- **Enter** / SEND scores it (3+ letters). **⌫** undo, **Esc** clear, **H** hint.
- One short round: win at 300 points, lose when the tide reaches 100%.

## Run it

No install, no network, no build step. Serve the `game/` folder with any
static server and open it in desktop Chrome:

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

Hand-in program (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` there with the vendored `vendor/makefun-game.ts` library.

## Layout

- `game/index.html` — page, how-to panel, HUD, tray and overlay
- `game/style.css` — bright seaside look, drifting bubble animation
- `game/src/words.js` — embedded dictionary, word checking, hints
- `game/src/state.js` — round logic: pool, scoring, chain, tide
- `game/src/render.js` — drawing pool, tray, HUD and overlay
- `game/src/input.js` — mouse and keyboard controls
- `game/src/main.js` — entry point, tide clock, screenshot demo states
- `main.ts` — hand-in program that writes the dossier
- `screenshots/` — real browser renders of the game

## License

MIT — see [LICENSE](LICENSE).
