# ECHO — the last-letter word chain game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/nowithyouu-pixel/word-game-20261204/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/nowithyouu-pixel/word-game-20261204/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A terminal word game with one rule at its heart: **every word you play must
start with the last letter of the previous word.** Chain words, grow your
combo, and don't run out of letters — or time.

Built for the make.fun bounty *"Build a Word Game People Want to Play"*.

## How to play

```
$ node main.ts
Starter word: lantern

[score 0 · chain 0 words · level 1 · combo x1 · strikes 0/3 · clock 30s]
Need 'n' (30s) > night
  +50 (5 letters x 10 = 50 · combo x1)  → score 50
  chain: lantern → night
Need 't' (30s) > tiger
...
```

## The twist

It's a chain game, not a guessing game — there is no hidden word. The fun is
the squeeze: each word you play *chooses* the letter your next word must
start with, so a great word can paint you into a corner. A long word scores
big but usually ends in a hard letter (`...e` is friendly, `...x` is not —
unless you planned for it, because rare letters pay).

## Rules

- **Chain:** each word must start with the last letter of the previous word.
- **Score:** letters × 10 × combo multiplier.
  - Combo starts at x1 and rises one step every 3 chained words, up to x5.
  - Rare letters **J K Q X Z** pay **+25** each (distinct letters in the word).
  - Words of 6–7 letters pay **+50**; 8+ letters pay **+100**.
- **Levels:** every 5 chained words you level up — **+200** points, and the
  clock gets 2 seconds faster (30s → 28s → … → 10s minimum).
- **Strikes:** a word that breaks the chain rule, repeats a played word, or
  isn't in the word list earns a strike. Answering after the clock runs out
  earns one too. **3 strikes and the chain snaps — game over.**
- **Hints:** type `hint` or `?` to reveal a valid word for the letter you
  need. It costs **50 points** and doesn't advance the chain.
- **Commands:** `help` · `hint` / `?` · `score` · `quit`.
- The word list (~2,100 everyday words, 3+ letters) is built into `main.ts` —
  no network, no files to download.

## Run it

The game is a static web page — serve `game/` and open it in a desktop browser:

```sh
python3 -m http.server 8080 --directory game   # then open http://localhost:8080/
```

No install, no network. `?shot=start`, `?shot=play` and `?shot=end` render
fixed states of the game (used for the screenshots in `screenshots/`).

**Demo vs interactive:** the live page is the interactive game (type a word +
Enter). The `?shot=` states are frozen stills of the same game, built by
driving the real game logic with fixed words — deterministic, same output
every run.

Hand in the entry (copies `game/` + `screenshots/` and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `game/index.html` — the game page (layout + how-to panel)
- `game/src/` — the game, one job per file: `words.js` (word list), `rules.js` (scoring + validation), `state.js` (chain/score/strikes/clock), `render.js` (page drawing), `input.js` (keyboard + mouse), `shots.js` (fixed screenshot states), `main.js` (bootstrap)
- `screenshots/` — 3 renders of the game in a browser (start, mid-game, game over)
- `main.ts` — the hand-in program: copies `game/` + `screenshots/` and writes `dossier.json`
- `vendor/makefun-game.ts` — make.fun's dossier library, unchanged from the kit
- `README.md` — this file
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
