// ECHO game state: the chain, the score, the strikes and the clock.
// No DOM here — render.js turns a state into pixels, input.js turns
// key presses into calls here. Shots (screenshots) build states
// directly, so the same render path draws live play and stills.
import { clockForLevel, comboFor, levelFor, scoreWord, validatePlay } from "./rules.js";
import { MAX_STRIKES, HINT_COST } from "./rules.js";
import { WORD_SET, hintFor, starterWord } from "./words.js";

export class EchoGame {
  constructor() {
    this.reset();
  }

  reset(starter = starterWord()) {
    this.starter = starter;
    this.chain = [starter]; // chain[0] is the starter; the rest are plays
    this.played = new Set([starter]);
    this.plays = 0; // words played after the starter
    this.score = 0;
    this.strikes = 0;
    this.level = 1;
    this.clock = clockForLevel(1);
    this.secondsLeft = this.clock;
    this.over = false;
    this.lastGain = null; // breakdown of the last scored word
    this.message = `Starter word: ${starter}. Your first word must start with '${starter.slice(-1)}'.`;
    this.messageKind = "info";
    return this;
  }

  /** The letter the next word must start with. */
  get neededLetter() {
    return this.chain[this.chain.length - 1].slice(-1);
  }

  get combo() {
    return comboFor(this.plays);
  }

  /** One clock tick (called once a second while playing). */
  tick() {
    if (this.over) return "over";
    this.secondsLeft -= 1;
    if (this.secondsLeft <= 0) {
      this.strikes += 1;
      this.lastGain = null;
      if (this.strikes >= MAX_STRIKES) {
        this.over = true;
        this.message = "Time ran out — and that was strike 3. The chain snaps.";
        this.messageKind = "bad";
        return "over";
      }
      this.secondsLeft = this.clock;
      this.message = `Too slow — strike ${this.strikes} of ${MAX_STRIKES}. Still need '${this.neededLetter}'.`;
      this.messageKind = "bad";
      return "strike";
    }
    return "tick";
  }

  /** Play a word. Returns "ok", "strike" or "over". */
  play(raw) {
    if (this.over) return "over";
    const word = raw.trim().toLowerCase();
    const problem = validatePlay(word, this.neededLetter, this.played, WORD_SET);
    if (problem) {
      this.strikes += 1;
      this.lastGain = null;
      if (this.strikes >= MAX_STRIKES) {
        this.over = true;
        this.message = `Strike ${MAX_STRIKES} of ${MAX_STRIKES} — the chain snaps. Game over.`;
        this.messageKind = "bad";
        return "over";
      }
      const reasons = {
        short: `Too short — words need 3 letters or more. Strike ${this.strikes} of ${MAX_STRIKES}.`,
        letter: `'${word}' starts with '${word[0]}', but you need '${this.neededLetter}'. Strike ${this.strikes} of ${MAX_STRIKES}.`,
        repeat: `'${word}' is already in the chain. Strike ${this.strikes} of ${MAX_STRIKES}.`,
        unknown: `'${word}' is not in the word list. Strike ${this.strikes} of ${MAX_STRIKES}.`,
      };
      this.message = reasons[problem];
      this.messageKind = "bad";
      return "strike";
    }
    const gain = scoreWord(word, this.plays);
    this.score += gain.total;
    this.plays += 1;
    this.chain.push(word);
    this.played.add(word);
    this.lastGain = { word, ...gain };
    const newLevel = levelFor(this.plays);
    if (newLevel > this.level) {
      this.level = newLevel;
      this.score += 200;
      this.clock = clockForLevel(newLevel);
      this.message = `Level ${newLevel}! +200 bonus, and the clock drops to ${this.clock}s.`;
    } else {
      this.message = `+${gain.total} — '${word}' chains onto '${this.chain[this.chain.length - 2]}'.`;
    }
    this.messageKind = "good";
    this.secondsLeft = this.clock;
    return "ok";
  }

  /** Reveal a valid word for the needed letter. Costs 50 points. */
  hint() {
    if (this.over) return null;
    const word = hintFor(this.neededLetter);
    if (!word) return null;
    this.score = Math.max(0, this.score - HINT_COST);
    this.message = `Hint: '${word}' starts with '${this.neededLetter}'. (−${HINT_COST} points)`;
    this.messageKind = "info";
    return word;
  }
}
