# Technology Stack
**Target:** First browser prototype.

| Technology | Role |
|---|---|
| TypeScript | Game and application logic |
| HTML5 Canvas 2D | World rendering |
| CSS | Interface styling |
| Vite | Development server and build pipeline |
| npm | Dependency and script management |
| Git and GitHub | Version control and project history |

Use vanilla TypeScript initially. A UI framework is not required unless a demonstrated interface need justifies it.

Target a supported Node.js LTS release compatible with the installed Vite version. Consult the official [Vite guide](https://vite.dev/guide/) before changing major versions or scaffolding a fresh project.

The package should eventually expose scripts for development, production build, preview, type checking, and tests. Do not assume bundling alone performs full TypeScript type checking.

Prefer browser APIs and small, maintained dependencies. Pin dependencies through the lockfile and review major upgrades deliberately.

A desktop build is a possible later direction, not a current commitment. Evaluate packaging and migration only after the browser prototype demonstrates the core loop.
