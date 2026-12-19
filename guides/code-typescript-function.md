---
standard: code
owner: code
tags: [code, typescript, javascript, functions]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
canon-partials: []
-->

# Write a TypeScript or JavaScript function

**STANDARD:** [Coding](../standards/coding.md)

## Why

A caller needs to know what it can pass, what comes back and what might change. Writing a function around one decision makes it easier to handle unexpected inputs and keep existing callers working.

## Steps

1. Read the closest caller, tests and public contract. Identify a normal result, a consequential edge case and any promised effects or failures. Resolve conflicting expectations before changing behavior.
2. Keep the language and conventions of the owning file or package. A new helper in a JavaScript module stays JavaScript. For a new independent implementation, prefer TypeScript unless plain JavaScript better fits the host or avoids an unnecessary build. Convert existing code only on an explicit migration request.
3. Normalize inputs once, handle exceptional cases early and give intermediate decisions meaningful names. Keep the normal path easy to follow. Keep related helpers together until a separate owner would make a change easier.
4. Check the result through a real caller or a focused test. Check the original input too when callers depend on mutation or identity.

## Rules

### Inputs and results

Distinguish missing values from valid values such as `0`, `false` or an empty string. Apply defaults only where the contract allows them. Preserve synchronous and asynchronous failure behavior, including rejection, cancellation and recovery where applicable.

In TypeScript, give public inputs and results explicit types. Narrow uncertain external values from `unknown` before use. Prefer inference for clear locals. In JavaScript, keep the same runtime checks and use JSDoc where the contract would otherwise be unclear. Types alone cannot validate data from a file or request.

### Effects and mutation

Prefer `const` and a short sequence of transformations. Preserve caller-owned values by default. Copy only what must change, including nested values if necessary. If callers rely on an in-place update or a returned reference, preserve that behavior and document it.

Keep filesystem, clock, network and environment access at the edge. Pass the relevant data into a decision when it can be tested independently. A small adapter can perform its own I/O. Introduce an extra abstraction only when it helps isolate an actual dependency.

## Examples

A request limit accepts whole numbers from zero through 100. Missing input uses the default. Invalid input must fail before the request leaves the process.

```ts
export function requestLimit(value: unknown = 20): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0 || value > 100) {
    throw new RangeError('Expected an integer from 0 through 100');
  }
  return value;
}
```

In a JavaScript module that accepts an already validated list, make a sorted copy so another caller can still use the original order.

```js
export function orderedNames(names) {
  return [...names].sort();
}
```

An async adapter can read a file once and pass the text to a separate transformation. The parser accepts ordinary strings in a unit test. Exercise the actual file read only when testing the adapter's filesystem behavior.

```js
import { readFile } from 'node:fs/promises';

export function parseNames(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export async function loadNames(path) {
  return parseNames(await readFile(path, 'utf8'));
}
```

## Violations

`return options.retries || 3` silently enables retries when a caller explicitly asked for zero. If both `null` and `undefined` mean “use the default,” use a nullish fallback.

**Corrected:**

```js
return options.retries ?? 3;
```

## Verification

Exercise normal, missing and invalid inputs where supported. Confirm callers see the promised result, error and side effects. For the limit example, omission gives 20, zero stays zero and the string `"0"` throws.

Run the owning project's focused tests and applicable lint and formatting checks. Run its type checker for TypeScript and for JavaScript included in the checked project. A passing build alone can miss type errors. For example, in a Bun project with Mocha, a combined lint and formatting script and a separate type check, run from the package root with dependencies installed. Substitute the actual spec and use the project's runner if it needs setup.

```sh
# should exercise the function through its focused spec
bun run --bun mocha test/request-limit.spec.ts

# should pass the package's lint and formatting checks
bun run lint

# should check types when this source belongs to a typed project
bun run typecheck
```

Report any unverified behavior or unavailable check. Keep project-wide tooling changes separate from a function edit.
