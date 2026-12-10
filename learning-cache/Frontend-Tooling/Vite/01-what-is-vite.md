# What Is Vite?

## Definition

Vite is a tool used to develop and build frontend projects.

The word “tool” is important. Vite does not define how a weather dashboard, form, or page should work. That remains the responsibility of HTML, CSS, JavaScript, and TypeScript.

## The problem it solves

A browser understands HTML, CSS, and JavaScript. It does not understand TypeScript syntax such as:

```ts
const temperature: number = 25;
```

It also cannot automatically understand a complete development project with many imported files, source folders, and production assets.

Vite creates the connection between the source project and the browser:

```text
TypeScript source
        ↓
       Vite
        ↓
JavaScript the browser can run
```

## Development mode

When the project runs with:

```bash
npm run dev
```

Vite starts a local development server. The browser opens a local URL such as:

```text
http://localhost:5173/Atmos/
```

The project is now served through HTTP instead of being opened with `file://`. This matters for `fetch`, modules, and Service Workers.

## Build mode

When the project runs with:

```bash
npm run build
```

Vite prepares the source files for deployment and writes the result to:

```text
dist/
```

GitHub Pages can then serve the files inside `dist` as a static website.

## Vite is not a framework

React controls a component model. Vue controls a component model. Vite does not control the application model.

With Vite, we still write normal HTML, CSS, JavaScript, and TypeScript. Vite only supports the development and build process around those files.

## Key idea

> Vite is the bridge between the source code we write and the files the browser or hosting service receives.
