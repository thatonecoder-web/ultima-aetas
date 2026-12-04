# Performance Guidelines
**Status:** Initial prototype baseline.

## Principles
- Measure before optimizing.
- Use a fixed simulation step and render independently.
- Cap accumulated time after tab suspension.
- Avoid unbounded loops and unnecessary per-frame allocations.
- Pause or reduce nonessential work when the page is hidden.
- Draw only the scene needed by the current camera.
- Cache static data only when profiling shows a benefit.

## Simulation budgets
Only systems relevant to the active scene need regular updates in the first prototype. Distant populations and complex background simulation are deferred. Add spatial partitioning only when map size or entity count justifies it.

## Measurement
Record browser, hardware class, test map, active entity count, observed frame rate, and frame-time spikes. Compare the same scenario before and after an optimization.

## Acceptance
Controls should remain responsive and rendering visually stable during the defined prototype test scenario. Establish numerical performance targets after measuring the actual development hardware.
