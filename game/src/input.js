// ECHO input: keyboard and mouse, wired to one EchoGame. The form
// never reloads the page; every key press is answered with feedback.
import { render } from "./render.js";

export function wireInput(game) {
  const form = document.getElementById("play-form");
  const input = document.getElementById("word-input");
  const hintButton = document.getElementById("hint-button");
  const newGameButton = document.getElementById("new-game-button");
  const againButton = document.getElementById("again-button");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value;
    input.value = "";
    input.focus();
    if (value.trim().toLowerCase() === "hint" || value.trim() === "?") {
      game.hint();
    } else {
      game.play(value);
    }
    render(game);
  });

  hintButton.addEventListener("click", () => {
    const word = game.hint();
    if (word) input.value = word;
    input.focus();
    render(game);
  });

  const restart = () => {
    game.reset();
    input.value = "";
    input.focus();
    render(game);
  };
  newGameButton.addEventListener("click", restart);
  againButton.addEventListener("click", restart);

  input.focus();
  return input;
}

/** The one-second clock. Returns the timer id (clear it to stop). */
export function startClock(game) {
  return window.setInterval(() => {
    game.tick();
    render(game);
  }, 1000);
}
