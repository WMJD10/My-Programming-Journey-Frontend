# Vite Commands and Build Output

## Install dependencies

```bash
npm install
```

This reads `package.json` and installs the local packages into `node_modules/`.

## Start development

```bash
npm run dev
```

Use this while writing code. Vite starts the development server and reports the local URL.

## Check TypeScript

```bash
npm run typecheck
```

This runs TypeScript's checker. It checks types but does not create the production website.

## Create a production build

```bash
npm run build
```

In Atmos, the command first runs the TypeScript project check and then runs Vite's production build.

## Preview the production build

```bash
npm run preview
```

This serves the generated `dist/` output locally so it can be inspected before deployment.

## Build output

```text
dist/
├── index.html
├── assets/
├── data/
└── sw.js
```

The exact generated filenames can change because Vite may add hashes to assets for caching.

## Common mistakes

- Opening `index.html` with `file://` instead of using the development server.
- Forgetting the `/Atmos/` base path for GitHub Pages.
- Editing files inside `dist/`; it is generated output.
- Committing `node_modules/`; it belongs in `.gitignore`.
- Expecting `npm run build` to change the original source files.
