// ECHO scoring and validation: pure functions, no DOM, no timers.
// One rule drives everything: the next word must start with the last
// letter of the previous word, so every word you play chooses the
// letter your next word must start with.

export const RARE_LETTERS = new Set(["j", "k", "q", "x", "z"]);
export const MAX_STRIKES = 3;
export const HINT_COST = 50;

/** Combo multiplier for a chain of `chain` played words (starter excluded). */
export function comboFor(chain) {
  return Math.min(5, 1 + Math.floor(chain / 3));
}

/** Level for a chain of `chain` played words: up every 5 words. */
export function levelFor(chain) {
  return 1 + Math.floor(chain / 5);
}

/** Seconds on the clock at `level`: 30s, shrinking 2s a level, floor 10s. */
export function clockForLevel(level) {
  return Math.max(10, 30 - 2 * (level - 1));
}

/**
 * Points for playing `word` as the (chain+1)-th chained word, with a
 * breakdown so the game can show its working. `chain` counts the words
 * already played after the starter.
 */
export function scoreWord(word, chain) {
  const combo = comboFor(chain);
  const base = word.length * 10 * combo;
  const rare = [...new Set(word.split(""))].filter((ch) => RARE_LETTERS.has(ch)).length * 25;
  const longBonus = word.length >= 8 ? 100 : word.length >= 6 ? 50 : 0;
  return { base, rare, longBonus, combo, total: base + rare + longBonus };
}

/**
 * Why a word cannot be played, or null when it can. Checks run in the
 * order the game reports them: too short, wrong letter, repeat, unknown.
 */
export function validatePlay(word, neededLetter, played, wordSet) {
  if (word.length < 3) return "short";
  if (word[0] !== neededLetter) return "letter";
  if (played.has(word)) return "repeat";
  if (!wordSet.has(word)) return "unknown";
  return null;
}

/** Human words for each validation failure, shown as game feedback. */
export const REJECT_REASON = {
  short: "Too short — words need 3 letters or more.",
  letter: "Wrong letter — your word must start with the letter shown.",
  repeat: "Already played — that word is in the chain already.",
  unknown: "Not in the word list — try another word.",
};
