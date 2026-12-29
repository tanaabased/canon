---
standard: docs
owner: docs
tags: [docs]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Document behavior in code

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

Callers need to know when a function mutates an input, chooses a fallback or rejects a value. A signature alone may leave those decisions unclear.

## Steps

1. Identify the missing information. If the name, types and existing contract already explain the behavior, leave the code alone.
2. Put caller-facing behavior on the public interface. Keep an implementation invariant, extension point or runtime workaround beside the code that depends on it. Keep starter comments sparse.
3. Choose the shortest useful form, from a line comment to a documented API. For generated references, update the source and regenerate the affected output.

## Rules

### Code comment casing

Use [`lower w EMPHACASE`](../definitions/lower-w-emphacase.md) in source comments, including JSDoc. Keep commands, API names, paths, usernames and directives such as `# shellcheck disable=SC2016` intact.

```sh
# use GITHUB_TOKEN when the GITHUB CLI reads tanaabased/canon.
```

### API comments

Use [JSDoc](https://jsdoc.app/) for public JavaScript APIs when callers need more than the signature tells them. Add `@param` for accepted values, shape or defaults, `@returns` for a non-obvious result and `@throws` for intentional errors a caller can handle. Explain side effects such as unexpected mutation. Omit redundant tags and let TypeScript supply static types.

## Examples

```ts
/**
 * resolves a repository slug after validating its externally supplied owner and name.
 *
 * @throws {Error} when either slug segment is empty.
 */
export function repositorySlug(owner: string, name: string): string {
  // ...
}
```

Summary-only is enough for a tiny wrapper:

```js
/**
 * writes one line to the target stream.
 */
export function writeLine(stream, message = '') {
  stream.write(`${message}\n`);
}
```

Use tags when the exported contract has defaults, accepted values, returned reports, or caller-facing failures:

```js
/**
 * parses one optional boolean value from an environment-like object.
 *
 * @param {object | null | undefined} env environment-like object to read from.
 * @param {string} key own-property key to inspect.
 * @param {boolean} [fallback=false] value used when the key is absent or present but blank.
 * @returns {boolean} parsed enablement state.
 * @throws {Error} when the caller supplies an unsupported option value.
 */
export function booleanFromEnv(env, key, fallback = false) {
  // ...
}
```

## Verification

Compare the comment with actual defaults, side effects, return values and failure paths. Check literal casing and required directives. If the comment feeds a published reference, check that the rendered prose follows the [reader-facing style](../standards/documentation.md#style) and preserves identifiers.

## Related material

- To publish API documentation alongside a README, see [Write a README](https://github.com/tanaabased/canon/blob/main/guides/docs-readme.md#generated-api-references).
