// ECHO rendering: turns an EchoGame state into the page. Every piece of
// feedback the player sees lives here, so a screenshot and live play
// draw through the same code.
import { MAX_STRIKES } from "./rules.js";

function el(id) {
  return document.getElementById(id);
}

function strikeMarks(game) {
  return "✕".repeat(game.strikes) + "·".repeat(MAX_STRIKES - game.strikes);
}

function chainHtml(game) {
  return game.chain
    .map((word, i) => {
      const cls = i === 0 ? "chip starter" : i === game.chain.length - 1 ? "chip latest" : "chip";
      return `<span class="${cls}">${word}</span>`;
    })
    .join('<span class="arrow">→</span>');
}

function gainHtml(game) {
  const g = game.lastGain;
  if (!g) return "";
  const parts = [`${g.word.length} letters × 10 × combo x${g.combo} = ${g.base}`];
  if (g.rare) parts.push(`rare letters +${g.rare}`);
  if (g.longBonus) parts.push(`long word +${g.longBonus}`);
  return `<div class="gain">Last word: ${parts.join(" · ")} → <b>+${g.total}</b></div>`;
}

/** Draw the whole game state. Call after every play, tick and hint. */
export function render(game) {
  el("score").textContent = game.score;
  el("chain-count").textContent = game.plays;
  el("level").textContent = game.level;
  el("combo").textContent = "x" + game.combo;
  el("clock").textContent = game.secondsLeft + "s";
  el("clock").classList.toggle("low", game.secondsLeft <= 10 && !game.over);
  el("strikes").textContent = strikeMarks(game);
  el("need-letter").textContent = game.over ? "—" : game.neededLetter;
  el("chain").innerHTML = chainHtml(game);
  el("gain").innerHTML = gainHtml(game);
  const msg = el("message");
  msg.textContent = game.message;
  msg.className = "message " + game.messageKind;
  el("play-form").classList.toggle("hidden", game.over);
  el("game-over").classList.toggle("hidden", !game.over);
  if (game.over) {
    el("final-score").textContent = game.score;
    el("final-words").textContent = game.plays;
    el("final-level").textContent = game.level;
  }
}

/** Fill the how-to-play panel from the rules, so the page states them. */
export function renderHowTo() {
  el("howto").innerHTML = `
    <h2>How to play</h2>
    <p><b>The twist:</b> there is no hidden word to guess. Every word you play
    <b>chooses the letter</b> your next word must start with — a great word can
    paint you into a corner.</p>
    <ul>
      <li>Chain words: each word must start with the <b>last letter</b> of the previous word.</li>
      <li>Score: letters × 10 × combo. Combo rises every 3 chained words, up to x5.</li>
      <li>Rare letters <b>J K Q X Z</b> pay +25 each. Words of 6–7 letters pay +50, 8+ pay +100.</li>
      <li>Every 5 chained words you level up: +200 points, and the clock gets 2 seconds faster (30s → 10s).</li>
      <li>3 strikes end the game: wrong letter, repeated word, word not in the list, or too slow.</li>
      <li>Type <b>hint</b> or press Hint to reveal a valid word (−50 points).</li>
    </ul>
    <p class="controls">Controls: type a word + Enter, or click Play. Mouse: Hint, New game.</p>`;
}
