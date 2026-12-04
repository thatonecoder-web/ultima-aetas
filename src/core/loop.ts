export interface GameLoopOptions {
  update: (deltaSeconds: number) => void;
  render: (interpolation: number) => void;
  stepSeconds?: number;
  maxFrameSeconds?: number;
  maxStepsPerFrame?: number;
}

export function createGameLoop(options: GameLoopOptions) {
  const step = options.stepSeconds ?? 1 / 60;
  const maxFrame = options.maxFrameSeconds ?? 0.25;
  const maxSteps = options.maxStepsPerFrame ?? 5;

  let frameId = 0;
  let previousTime: number | null = null;
  let accumulator = 0;
  let running = false;

  function frame(now: number): void {
    if (!running) return;

    if (previousTime === null) previousTime = now;
    const frameSeconds = Math.min((now - previousTime) / 1000, maxFrame);
    previousTime = now;
    accumulator += frameSeconds;

    let steps = 0;
    while (accumulator >= step && steps < maxSteps) {
      options.update(step);
      accumulator -= step;
      steps += 1;
    }

    if (steps === maxSteps && accumulator >= step) {
      accumulator = 0;
    }

    options.render(accumulator / step);
    frameId = requestAnimationFrame(frame);
  }

  return {
    start(): void {
      if (running) return;
      running = true;
      previousTime = null;
      frameId = requestAnimationFrame(frame);
    },
    stop(): void {
      if (!running) return;
      running = false;
      cancelAnimationFrame(frameId);
      previousTime = null;
      accumulator = 0;
    },
    isRunning: (): boolean => running,
  };
}
