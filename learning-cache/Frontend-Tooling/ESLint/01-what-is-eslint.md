# What Is ESLint?

## Definition

ESLint is a static-analysis tool. It reads code without running the application and checks it against rules.

Static analysis means:

```text
Source code
    ↓
ESLint reads the code
    ↓
Rules report possible problems
```

## Why it is useful

Some problems can be found before opening the browser. For example:

- a variable is declared but never used;
- a variable is referenced but does not exist;
- a rule requires a safer or clearer pattern;
- code contains a mistake that TypeScript or the browser may not explain clearly.

ESLint does not prove that an application is perfect. It is a second pair of eyes for source code.

## ESLint is not TypeScript

TypeScript checks types:

```ts
const temperature: number = "hot";
```

ESLint checks code-quality rules such as unused variables or suspicious patterns.

They complement each other:

```text
TypeScript → are the types valid?
ESLint     → does the code follow quality rules?
Prettier   → is the formatting consistent?
```

## ESLint is not Prettier

Prettier decides how code is laid out. ESLint decides which code patterns are allowed or discouraged.

For example, Prettier may place a line break in a long function call, while ESLint may report that a variable is never used.

## What ESLint does not do

- It does not replace testing.
- It does not replace TypeScript.
- It does not replace the browser.
- It does not decide the application's architecture.
- It does not automatically fix every possible bug.
