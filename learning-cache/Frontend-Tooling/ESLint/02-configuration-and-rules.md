# ESLint Configuration and Rules

## Configuration file

Modern ESLint projects can use a flat configuration file:

```text
eslint.config.js
```

The configuration describes which files ESLint checks, which environments exist, and which rule sets should be used.

## A simple mental model

```text
Files
  ↓
File patterns and ignores
  ↓
Environment globals
  ↓
Rules
  ↓
ESLint report
```

## File patterns

An ESLint configuration can apply settings to specific files:

```js
{
  files: ["**/*.{ts,tsx}"],
}
```

This means the block is intended for TypeScript files.

## Ignore patterns

Generated or temporarily out-of-scope files can be ignored:

```js
{
  ignores: ["dist/**", "node_modules/**"],
}
```

Ignoring a file should have a reason. It should not be used to hide an error in code that is supposed to be checked.

## Browser globals

Browser code uses names such as `window`, `document`, and `navigator`. ESLint needs to know that these names are provided by the browser environment.

Atmos supplies browser globals through the `globals` package for its TypeScript source.

## Recommended rules

ESLint's recommended rules provide a starting set of rules for common mistakes. Additional rules can be added later when they are understood and useful for the project.

## Disable formatting conflicts

`eslint-config-prettier` disables ESLint rules that conflict with Prettier. This keeps the two tools focused on their own responsibilities.

## Rule severity

Rules commonly have one of three levels:

```text
off     → do not report the rule
warn    → report it as a warning
error   → fail the lint command
```

The project should start with understandable rules instead of adding a large configuration that the learner cannot explain.
