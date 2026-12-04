import { createGameLoop } from "../core/loop";
import { createInitialState } from "../game/state";
import { updateGame } from "../game/update";
import { createKeyboardInput } from "../input/keyboard";
import { createCanvasRenderer } from "../rendering/canvasRenderer";

export function createGame(canvas: HTMLCanvasElement) {
  const state = createInitialState();
  const input = createKeyboardInput();
  const renderer = createCanvasRenderer(canvas);

  const loop = createGameLoop({
    update: (deltaSeconds) => updateGame(state, input.getState(), deltaSeconds),
    render: () => renderer.render(state),
  });

  return {
    start: (): void => loop.start(),
    stop: (): void => {
      loop.stop();
      input.destroy();
      renderer.destroy();
    },
  };
}
