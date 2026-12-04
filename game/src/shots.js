// ECHO screenshot states: fixed, deterministic games for ?shot=start,
// ?shot=play and ?shot=end, so a screenshot shows the same game every
// time. Built by driving the real EchoGame with fixed words — the stills
// are the game, not a mock of it.
import { EchoGame } from "./state.js";

function playShot() {
  const game = new EchoGame().reset("lantern");
  game.play("night");
  game.play("tiger");
  game.play("river");
  game.play("rocket");
  // One strike, to show the feedback: a slow answer on the last turn.
  game.strikes = 1;
  game.secondsLeft = 24;
  game.message = "Too slow — strike 1 of 3. Still need 't'.";
  game.messageKind = "bad";
  return game;
}

function endShot() {
  const game = new EchoGame().reset("lantern");
  for (const word of ["night", "tiger", "river", "rocket", "tunnel", "lemon", "novel", "lagoon"]) {
    game.play(word);
  }
  game.play("apple"); // wrong letter: strike 1
  game.play("apple"); // wrong letter again: strike 2
  game.play("zzz"); // not in the list: strike 3, game over
  game.secondsLeft = 0;
  return game;
}

/** The game state for a screenshot name, or null for a live game. */
export function shotState(name) {
  if (name === "start") return new EchoGame().reset("lantern");
  if (name === "play") return playShot();
  if (name === "end") return endShot();
  return null;
}
