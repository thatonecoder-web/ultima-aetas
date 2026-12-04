import "./styles.css";
import { createGame } from "./app/createGame";

const canvas = document.querySelector<HTMLCanvasElement>("#game-canvas");
const statusText = document.querySelector<HTMLElement>("#status-text");

if (!canvas || !statusText) {
  throw new Error("Required game interface elements were not found.");
}

const game = createGame(canvas);

game.start();
statusText.textContent = "READY";

window.addEventListener("pagehide", () => {
  game.stop();
});
