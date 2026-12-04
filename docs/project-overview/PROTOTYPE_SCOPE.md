# First Browser Prototype Scope
**Status:** Scope baseline; implementation not started.

## Purpose
Prove that the project can run reliably in a browser and that its core technical loop is understandable, testable, and expandable. This is not the complete game.

## Required outcomes
1. Open the game in a supported modern desktop browser.
2. Move a visible character around a bounded test map.
3. Follow the character with a camera while keeping world and screen coordinates distinct.
4. Detect solid obstacles consistently.
5. Interact with at least one clearly identified environmental object.
6. Display a minimal HUD.
7. Show a basic day/night presentation change.
8. Save and reload supported prototype state locally.
9. Handle invalid save data without silently overwriting valid data.

## Excluded
A complete country map, full campaign, branching endings, advanced faction diplomacy, autonomous settlement economies, companion autonomy, complex crafting, multiplayer, online accounts, cloud saves, and desktop packaging are not prototype requirements.

## Content baseline
Use a small test map and clearly labelled placeholder art. Placeholder names, dialogue, and locations do not become canon merely because they appear in a test build.

## Technical acceptance
- Development server starts using documented commands.
- Production build succeeds.
- TypeScript checking runs separately from bundling.
- Core game logic can be tested without Canvas or DOM dependencies.
- Simulation updates are not tied directly to display refresh rate.
- Invalid or incompatible saves are handled safely.

## Completion gate
The prototype is complete when all required outcomes can be demonstrated in a clean browser session, automated checks pass, known limitations are documented, and a reproducible build exists.

## Scope control
A feature enters this milestone only if it supports a required outcome or resolves a blocking technical question. Other ideas are recorded for later review.
