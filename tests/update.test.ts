import { describe, expect, it } from "vitest";
import { createInitialState } from "../src/game/state";
import { updateGame } from "../src/game/update";
import type { InputState } from "../src/core/types";

const neutralInput: InputState = {
  up: false,
  down: false,
  left: false,
  right: false,
};

describe("updateGame", () => {
  it("moves the player to the right using elapsed time", () => {
    const state = createInitialState();
    updateGame(state, { ...neutralInput, right: true }, 1);

    expect(state.player.position.x).toBe(180);
    expect(state.player.position.y).toBe(0);
  });

  it("normalizes diagonal movement", () => {
    const state = createInitialState();
    updateGame(state, { ...neutralInput, up: true, right: true }, 1);

    expect(state.player.position.x).toBeCloseTo(180 / Math.sqrt(2));
    expect(state.player.position.y).toBeCloseTo(-180 / Math.sqrt(2));
  });

  it("does not move when no direction is pressed", () => {
    const state = createInitialState();
    updateGame(state, neutralInput, 1);

    expect(state.player.position).toEqual({ x: 0, y: 0 });
  });

  it("ignores invalid or non-positive delta values", () => {
    const state = createInitialState();
    updateGame(state, { ...neutralInput, right: true }, Number.NaN);
    updateGame(state, { ...neutralInput, right: true }, -1);
    updateGame(state, { ...neutralInput, right: true }, 0);

    expect(state.player.position).toEqual({ x: 0, y: 0 });
    expect(state.elapsedSeconds).toBe(0);
  });
});
