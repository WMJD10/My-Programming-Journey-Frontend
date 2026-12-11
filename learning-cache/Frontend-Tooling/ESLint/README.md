# ESLint

ESLint is a code-quality tool for JavaScript and TypeScript.

It reads source files, applies rules, and reports patterns that may be errors, bugs, or inconsistent code.

## The short definition

> ESLint checks whether code follows the rules we chose.

ESLint does not run the application, replace TypeScript, or format every line like Prettier.

## ESLint and Prettier

```text
ESLint   → code quality and possible mistakes
Prettier → consistent formatting and style
```

They solve different problems and can work together.

## Course map

1. [What ESLint is](./01-what-is-eslint.md)
2. [Configuration and rules](./02-configuration-and-rules.md)
3. [The Atmos workflow](./03-atmos-workflow.md)

## Current scope

The current Atmos setup checks the new TypeScript source and configuration files. The old JavaScript modules and Service Worker are temporarily excluded until they are migrated and can receive proper environment-specific rules.

## TypeScript version compatibility

Atmos uses TypeScript 5.9.x locally because the current `typescript-eslint` parser supports TypeScript versions below 6.1. A newer global TypeScript installation can still be used for separate experiments, but the project's local version controls the npm scripts and keeps the ESLint parser compatible.
