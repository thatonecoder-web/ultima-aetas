# World Simulation
**Status:** Prototype principles; full simulation deferred.

## Time
Use one central simulation clock. Systems receive elapsed simulation time rather than inventing independent clocks. The first prototype needs only a basic day/night presentation cycle; calendar scale remains undecided.

## Update tiers
- **Active:** Current scene and relevant entities receive regular updates.
- **Nearby:** Relevant off-screen entities may receive simplified updates later.
- **Abstract:** Distant regions use summarized state changes, not frame-by-frame simulation.
- **Paused:** No world progression while the single-player game is suspended or closed.

Only the active tier is required for the first prototype.

## Events and reproducibility
Prefer meaningful state transitions over constantly polling every condition. Centralize random variation and allow a development seed to be recorded so test scenarios can be reproduced.

## Scope
Autonomous communities, characters, organizations, and environmental changes are long-term goals. Introduce them in stages with explicit performance budgets. Offline progression is not planned for the initial single-player experience.
