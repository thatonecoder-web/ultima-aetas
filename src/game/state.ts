import type { GameState } from "../core/types";

export function createInitialState(): GameState {
  return {
    player: {
      position: { x: 0, y: 0 },
      speed: 180,
    },
    elapsedSeconds: 0,
  };
}
