import type { InputState } from "../core/types";

const KEY_MAP: Record<string, keyof InputState> = {
  ArrowUp: "up",
  w: "up",
  W: "up",
  ArrowDown: "down",
  s: "down",
  S: "down",
  ArrowLeft: "left",
  a: "left",
  A: "left",
  ArrowRight: "right",
  d: "right",
  D: "right",
};

export function createKeyboardInput(target: Window = window) {
  const state: InputState = {
    up: false,
    down: false,
    left: false,
    right: false,
  };

  function onKeyDown(event: KeyboardEvent): void {
    const action = KEY_MAP[event.key];
    if (!action) return;
    event.preventDefault();
    state[action] = true;
  }

  function onKeyUp(event: KeyboardEvent): void {
    const action = KEY_MAP[event.key];
    if (!action) return;
    event.preventDefault();
    state[action] = false;
  }

  function onBlur(): void {
    state.up = false;
    state.down = false;
    state.left = false;
    state.right = false;
  }

  target.addEventListener("keydown", onKeyDown);
  target.addEventListener("keyup", onKeyUp);
  target.addEventListener("blur", onBlur);

  return {
    getState: (): InputState => ({ ...state }),
    destroy: (): void => {
      target.removeEventListener("keydown", onKeyDown);
      target.removeEventListener("keyup", onKeyUp);
      target.removeEventListener("blur", onBlur);
    },
  };
}
