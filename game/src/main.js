// ECHO entry point: a live game, or one frozen screenshot state.
// Open index.html for a live game; ?shot=start, ?shot=play or ?shot=end
// (with any seed) renders a fixed state for a screenshot instead.
import { EchoGame } from "./state.js";
import { render, renderHowTo } from "./render.js";
import { wireInput, startClock } from "./input.js";
import { shotState } from "./shots.js";

renderHowTo();

const params = new URLSearchParams(location.search);
const shot = shotState(params.get("shot"));
const game = shot ?? new EchoGame();
wireInput(game);
if (!shot) startClock(game);
render(game);
