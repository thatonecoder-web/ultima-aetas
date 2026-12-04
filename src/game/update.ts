import type { GameState, InputState } from "../core/types";

export function updateGame(state: GameState, input: InputState, deltaSeconds: number): void {
  if (!Number.isFinite(deltaSeconds) || deltaSeconds <= 0) return;

  let horizontal = Number(input.right) - Number(input.left);
  let vertical = Number(input.down) - Number(input.up);

  if (horizontal !== 0 && vertical !== 0) {
    const normalization = Math.SQRT1_2;
    horizontal *= normalization;
    vertical *= normalization;
  }

  state.player.position.x += horizontal * state.player.speed * deltaSeconds;
  state.player.position.y += vertical * state.player.speed * deltaSeconds;
  state.elapsedSeconds += deltaSeconds;
}
