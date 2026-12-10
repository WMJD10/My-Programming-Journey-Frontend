# Vite Configuration and GitHub Pages

## `vite.config.ts`

Vite can use a configuration file when the project needs a project-specific setting.

Atmos currently has:

```ts
import { defineConfig } from "vite";

export default defineConfig({
  base: "/Atmos/",
});
```

## What is `base`?

The project is deployed at:

```text
https://wmjd10.github.io/Atmos/
```

It is not deployed at the domain root. The `/Atmos/` part is the project base path.

The `base` setting tells Vite to generate asset URLs that include that path.

Without the correct base path, the browser may request:

```text
/assets/index.js
```

when it should request:

```text
/Atmos/assets/index.js
```

## Source assets and public assets

There are two simple patterns:

```text
src/styles/style.css
```

This is imported by TypeScript and processed by Vite.

```text
public/data/world-cities.csv
```

This is copied as a static file and requested by its public URL.

## GitHub Pages connection

The deployment process is:

```text
GitHub Actions
      ↓
npm run build
      ↓
dist/
      ↓
GitHub Pages
```

Vite does not deploy the project by itself. It only creates the output. GitHub Actions and GitHub Pages handle the hosting.

## Key idea

> Vite prepares the files; GitHub Pages hosts the prepared files.
