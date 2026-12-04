# ULTIMA AETAS
### *The world ended. History continued.*

ULTIMA AETAS is an independent, single-player survival RPG about endurance, human relationships, and the societies that emerge after civilization collapses.

**Current status:** Pre-production documentation and prototype preparation. A playable build has not yet been implemented.

## Project direction
- Genre: single-player survival RPG.
- Initial presentation: top-down 2D.
- Initial platform: modern desktop browsers, with Chrome as the primary test target.
- Initial technology: TypeScript, HTML5 Canvas 2D, CSS, Vite, and npm.
- Possible future direction: standalone first-person desktop adaptation, subject to a separate feasibility review.
- Multiplayer is outside the initial scope.

## Core pillars
1. Survival through preparation, adaptation, and meaningful resource decisions.
2. Human relationships shaped by history, beliefs, needs, and competing interests.
3. Persistent consequences for important actions.
4. Player agency and more than one reasonable approach where appropriate.
5. Communities and organizations with interests independent of the protagonist.
6. Grounded storytelling built on consistent world rules.

## First browser prototype
The first playable target is a small, self-contained technical prototype, not the full game. It should demonstrate top-down movement, camera tracking, a bounded test map, collision, one environmental interaction, a minimal HUD, a basic day/night presentation cycle, and local save/load for supported state.

Advanced NPC autonomy, large-scale world simulation, full campaign content, complex combat, extensive crafting, multiplayer, and a desktop port are explicitly deferred.

See [Prototype Scope](docs/project-overview/PROTOTYPE_SCOPE.md), the [Game Design Document](docs/project-overview/GAME_DESIGN_DOCUMENT.md), and the [Roadmap](docs/development/ROADMAP.md).

## Documentation
- [Project overview](docs/project-overview/)
- [World and lore](docs/world-&-lore/)
- [Gameplay systems](docs/gameplay-system/)
- [Narratives](docs/narratives/)
- [Technical architecture](docs/technical_architecture/)
- [Development](docs/development/)
- [Community](docs/community/)

## Local development

Requirements, clone instructions, commands, and editor guidance are documented in [Local Development Setup](docs/development/LOCAL_SETUP.md) and [Visual Studio Code](docs/development/VS_CODE.md).

Quick start:

```bash
git clone https://github.com/thatonecoder-web/ultima-aetas.git
cd ultima-aetas
npm install
npm run dev
```

## Development status
The project is currently preparing for its first browser implementation. A feature is not considered implemented until it exists in the repository and has been tested. Long-term concepts are not promises of inclusion in the first prototype.

## Licensing
The source-code license is provided in [LICENSE](LICENSE) and governs permitted use. Branding, narrative content, and assets may have separate rights and restrictions.

## Contributions
The project is currently maintained independently. External code contributions are not being accepted into the main development branch at this stage. See [CONTRIBUTING](docs/community/CONTRIBUTING.md).

---
*ULTIMA AETAS — The world ended. History continued.*
