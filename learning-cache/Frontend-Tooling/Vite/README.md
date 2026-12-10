# Vite

Vite is a frontend development and build tool.

It supports projects written with HTML, CSS, JavaScript, and TypeScript by providing a local development server and preparing a production build.

## The short definition

> Vite runs the project during development and builds the project for deployment.

Vite is not a programming language, UI framework, backend, or replacement for JavaScript and TypeScript.

## Why Atmos uses Vite

Atmos is moving from separate browser JavaScript files to organized TypeScript modules. The browser does not execute TypeScript directly, so the project needs a tool that can:

- serve the project through `localhost`;
- process TypeScript modules during development;
- process imported CSS and local assets;
- create a production-ready `dist` folder;
- prepare the static files for GitHub Pages.

## Course map

1. [What Vite is](./01-what-is-vite.md)
2. [The project flow](./02-project-flow.md)
3. [Configuration and GitHub Pages](./03-configuration-and-github-pages.md)
4. [Commands and build output](./04-commands-and-build-output.md)

## Mental model

```text
Source files
HTML + CSS + JS + TS
          ↓
        Vite
   development server
   module processing
   production build
          ↓
Browser during development
or dist/ during deployment
```

## What Vite does not do

- It does not replace HTML, CSS, JavaScript, or TypeScript.
- It does not create the application logic.
- It does not become part of the browser at runtime.
- It does not turn the project into React or another framework.
