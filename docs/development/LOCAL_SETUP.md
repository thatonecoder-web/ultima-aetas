# Local Development Setup

## Requirements
- Git.
- Node.js LTS compatible with the Vite version in `package.json`.
- npm (included with Node.js).
- Visual Studio Code or another TypeScript-capable editor.
- A modern desktop browser; Chrome is the primary development target.

Check the installed tools:

```bash
node --version
npm --version
git --version
```

## Clone and install

```bash
git clone https://github.com/thatonecoder-web/ultima-aetas.git
cd ultima-aetas
npm install
code .
```

If the `code` command is not available, open the cloned folder through VS Code's File → Open Folder menu.

## Run locally

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://127.0.0.1:5173/`).

## Validate changes

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

The production build is written to `dist/`. Do not commit `node_modules/`, `dist/`, local environment files, or generated coverage output.

## First scaffold controls
- Move with WASD or the arrow keys.
- The placeholder player remains centred while the world grid shifts.
- This scaffold demonstrates input, simulation timing, and Canvas rendering; it is not yet the final map, movement controller, or art direction.

## Troubleshooting
- If port 5173 is occupied, stop the other process. The configured development server uses a strict port to avoid silently opening a different URL.
- If dependencies appear inconsistent, remove `node_modules/` and run `npm install` again. Keep the lockfile committed once generated.
- If the browser shows a blank screen, inspect the developer console and terminal output.
