# Visual Studio Code

## Recommended extensions
- **ESLint** — add only when ESLint configuration is introduced.
- **Prettier** — optional formatting support; project formatting rules should be configured before enforcing it.
- **Vitest** — optional test explorer integration.

The project does not require a VS Code extension to build or run.

## Workspace habits
- Open the repository root, not an individual source folder.
- Use the integrated terminal for npm scripts.
- Keep game rules in `src/game/` or `src/core/`, not in DOM event handlers.
- Keep Canvas drawing in `src/rendering/`.
- Add tests alongside each new pure game rule.
- Avoid committing editor-specific personal settings unless they are useful to the whole project.

## Suggested workflow
1. Pull the latest `main` branch.
2. Make one focused change.
3. Run type checking and tests.
4. Run a production build before a milestone commit.
5. Review the diff before committing and pushing.
