# Testing Strategy
**Status:** Baseline for the first browser prototype.

## Test layers
- **Unit:** Pure functions and isolated game rules.
- **Integration:** Input, movement, collision, and persistence working together.
- **Manual:** Browser behaviour, controls, interface clarity, and visual defects.
- **Regression:** Previously fixed bugs and previously working features.
- **Performance:** Repeatable scenarios with recorded conditions.
- **Playtesting:** Structured feedback about comprehension and experience.

## Initial priorities
1. Coordinate conversion and movement calculations.
2. Input state and focus handling.
3. Collision boundaries.
4. Simulation timing and pause/resume.
5. Save serialization, validation, and loading.
6. HUD state consistency.
7. Build and type-check reliability.

## Bug report
Record title, build or commit, browser and environment, severity, reproduction steps, expected result, actual result, frequency, evidence, and workaround.

Severity: Critical (data loss or blocker), High (core feature unusable), Medium (significant defect), Low (minor non-blocking issue).

## Definition of done
Acceptance criteria are met, relevant automated tests pass, manual checks are recorded where needed, no known critical regression remains, and documentation is updated.

## Validation checklist
- [ ] Run automated tests.
- [ ] Run TypeScript type checking.
- [ ] Run production build.
- [ ] Manually test changed features.
- [ ] Check relevant regressions.
- [ ] Verify save compatibility after data-format changes.
- [ ] Review console errors and warnings.
- [ ] Update documentation and changelog.

Do not weaken or delete tests merely to make a build pass. If expected behaviour changes, update tests with an explanation.
