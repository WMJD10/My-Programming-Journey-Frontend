# Vite Project Flow

## Important folders

```text
project/
├── index.html       HTML entry point
├── src/             application source files
├── public/          files copied as static assets
├── node_modules/    installed local packages
├── package.json     project scripts and dependencies
└── dist/            generated production output
```

## `index.html`

This is the page entry point. Vite reads it and follows the module entry connected to the page.

In Atmos, the TypeScript entry is:

```html
<script type="module" src="/src/main.ts"></script>
```

## `src/`

This is where application source code lives. TypeScript modules, UI functions, services, utilities, and imported CSS belong here.

The browser does not receive this folder exactly as it appears. Vite processes the source files and prepares the browser output.

## `public/`

Files in `public/` are static files. Vite copies them to the root of the build output without bundling them.

Atmos uses this for:

- `public/data/world-cities.csv`;
- `public/sw.js`;
- future local icons.

## `package.json`

This file describes the project and its commands. For example:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build"
  }
}
```

The script name is custom. The command after it tells npm what to execute.

## Development flow

```text
npm run dev
      ↓
Vite starts localhost
      ↓
Browser requests the source entry
      ↓
Vite processes modules as they are needed
      ↓
The browser displays the application
```

## Production flow

```text
npm run build
      ↓
TypeScript checks the source
      ↓
Vite builds the application
      ↓
dist/ is generated
      ↓
GitHub Pages serves the static output
```
