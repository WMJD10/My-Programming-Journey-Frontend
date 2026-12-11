# ESLint in Atmos

## The command

Atmos runs ESLint with:

```bash
npm run lint
```

The command is defined in `package.json`:

```json
{
  "scripts": {
    "lint": "eslint ."
  }
}
```

The dot means the current project directory.

## Current scope

The current configuration checks the TypeScript source and project configuration files. It temporarily ignores:

- `node_modules/`, because it contains installed third-party packages;
- `dist/`, because it is generated output;
- old `JS/` files, because they still depend on shared browser globals and will be migrated;
- `public/sw.js`, because a Service Worker has a different global environment.

This is a temporary migration decision, not a permanent way to avoid checking application code.

The TypeScript parser is provided by the local `typescript-eslint` package. It allows ESLint to understand TypeScript syntax such as `interface`, type annotations, and `type` declarations.

## Migration goal

As each JavaScript module becomes a TypeScript module:

1. move the file into `src/`;
2. give it explicit types and imports;
3. configure the correct browser or Service Worker environment;
4. include it in the lint scope;
5. run `npm run lint` again.

## Full local quality check

```bash
npm run typecheck
npm run lint
npm run build
```

Each command has a different responsibility:

```text
typecheck → TypeScript types
lint      → code-quality rules
build     → production output
```

## Key idea

> ESLint is part of the development feedback loop, not a replacement for understanding the code.
