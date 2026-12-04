# Technical Architecture
**Status:** Baseline for the first browser prototype.

## Goals
- Separate game rules from drawing and DOM presentation.
- Keep modules small, typed, and explicit about ownership.
- Make important logic testable without a browser renderer.
- Avoid abstractions without a demonstrated use case.

## Layers
| Layer | Responsibility |
|---|---|
| Application | Startup, lifecycle, configuration |
| Game | State, entities, rules, simulation orchestration |
| Input | Translate keyboard and pointer state into game intent |
| Rendering | Draw current state; do not own game rules |
| UI | HUD, menus, prompts, accessible interface |
| Persistence | Versioned serialization and local storage |
| Content | Map data, definitions, and configuration |

Dependencies should point toward stable game concepts. Simulation code must not depend on DOM elements or Canvas objects.

## Runtime flow
1. Initialize configuration and browser capabilities.
2. Create game state and load the initial scene.
3. Collect input.
4. Advance simulation using a fixed time step and capped catch-up.
5. Render the current state.
6. Update interface presentation.
7. Save through the persistence boundary.

## Suggested source layout
    src/
      app/
      core/
      game/entities/
      game/systems/
      game/world/
      input/
      rendering/
      ui/
      persistence/
      content/
      styles/
      main.ts
    tests/

Create directories when needed; this is a guide, not a demand to create empty folders.

## State and errors
Each system owns the state it changes. Avoid hidden global mutable state and circular imports. Validate external and persisted data at boundaries. Fail clearly during development; production-facing errors should be recoverable where possible.

## Architecture changes
Record significant changes with context, options, decision, trade-offs, and conditions that would justify revisiting the decision.
