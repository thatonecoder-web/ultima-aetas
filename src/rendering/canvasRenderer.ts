import type { GameState } from "../core/types";

const WORLD_BACKGROUND = "#202a22";
const GRID_COLOR = "rgba(194, 207, 183, 0.055)";
const PLAYER_COLOR = "#d5dfc8";

export function createCanvasRenderer(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D is not available in this browser.");

  let width = 0;
  let height = 0;
  let pixelRatio = 1;

  function resize(): void {
    const rect = canvas.getBoundingClientRect();
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function render(state: GameState): void {
    context.clearRect(0, 0, width, height);
    context.fillStyle = WORLD_BACKGROUND;
    context.fillRect(0, 0, width, height);

    const gridSize = 48;
    const offsetX = ((-state.player.position.x % gridSize) + gridSize) % gridSize;
    const offsetY = ((-state.player.position.y % gridSize) + gridSize) % gridSize;

    context.strokeStyle = GRID_COLOR;
    context.lineWidth = 1;
    context.beginPath();
    for (let x = offsetX; x < width; x += gridSize) {
      context.moveTo(x, 0);
      context.lineTo(x, height);
    }
    for (let y = offsetY; y < height; y += gridSize) {
      context.moveTo(0, y);
      context.lineTo(width, y);
    }
    context.stroke();

    const screenX = width / 2;
    const screenY = height / 2;
    context.fillStyle = "rgba(0, 0, 0, 0.25)";
    context.beginPath();
    context.ellipse(screenX, screenY + 11, 11, 5, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = PLAYER_COLOR;
    context.fillRect(screenX - 7, screenY - 10, 14, 20);
    context.fillStyle = "#83977d";
    context.fillRect(screenX - 3, screenY - 13, 6, 5);
  }

  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  return {
    render,
    destroy(): void {
      observer.disconnect();
    },
  };
}
