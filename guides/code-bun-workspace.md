---
standard: code
owner: code
tags: [code, bun, typescript, javascript]
status: needs-review
---

<!--
canon-template: guide.md.txt
canon-partials: []
-->

# Set up a Bun workspace

**STANDARD:** [Coding](../standards/coding.md)

## Why

A workspace lets packages change together while keeping each one usable on its own. A consumer can try a local change immediately, and the package manifest records what that consumer will need after publication.

## Before you start

Identify the packages and their callers. A folder of helpers used by one package can stay a [module](./code-typescript-module.md). Use a workspace when you need multiple package boundaries and want to install and test them together.

## Steps

1. Make the coordinator package private. List the package directories in its `workspaces` field. Pin the same Bun version in the root `.bun-version` and `packageManager` (`bun@` followed by the version).
2. Give each child its own `package.json`, name, version, entrypoints and local scripts. Use `@tanaab` for Tanaab packages. Keep third-party names intact. Start with ES modules for a new package.
3. Put shared [development checks](./code-typescript-tooling.md) at the root. Declare runtime dependencies in each consuming package, including siblings. Import siblings by package name through their exports.
4. Keep package tests with their owner. Reserve root tests for behavior that crosses packages. If you need an aggregate package, give it a sibling directory and re-export the public interfaces it needs.
5. For each publishable package, set `exports`, `files`, repository metadata and `publishConfig.access` for its audience. Point runtime and type entries at the files you actually ship. Build those files before inspecting the package.
6. Install from the root and commit the one root `bun.lock` with the manifests.

   ```sh
   # should resolve the local packages and update the root lockfile
   bun install
   ```

## Rules

- Keep dependencies acyclic. A leaf can run its own tests without importing the aggregate.
- Each package declares what it uses even when the root installation makes undeclared imports work.
- Run coordinator checks explicitly. Workspace commands can skip packages without the requested script.
- Add a catalog when several packages need to share version pins. Add a task runner only when Bun's filters and workspace commands leave a concrete need unmet.

## Examples

This root coordinates two packages. Replace the example pin with the project's Bun version.

```json
{
  "name": "@tanaab/tools-workspace",
  "private": true,
  "packageManager": "bun@1.4.4",
  "workspaces": ["packages/*"]
}
```

In `packages/slug/package.json`, expose the leaf's public entrypoint.

```json
{
  "name": "@tanaab/slug",
  "version": "1.0.0",
  "type": "module",
  "exports": "./index.js",
  "scripts": { "test": "bun test" }
}
```

In `packages/tools/package.json`, declare the dependency that the aggregate re-exports.

```json
{
  "name": "@tanaab/tools",
  "version": "1.0.0",
  "type": "module",
  "exports": "./index.js",
  "dependencies": { "@tanaab/slug": "workspace:^" }
}
```

## Violations

This export in `packages/tools/index.js` works in the checkout but reaches outside the installed package.

```js
export { slug } from '../slug/index.js';
```

**Corrected:**

```js
export { slug } from '@tanaab/slug';
```

## Verification

Run these checks from the root using a real package with tests. Check the names in the output against the packages you expect to run. Run the root's own checks separately.

```sh
# should install without changing the lockfile
bun install --frozen-lockfile

# should run the selected package's tests
bun run --filter '@tanaab/slug' test

# should run every workspace's declared test script
bun run --workspaces --if-present test
```

For publication, run this in each publishable package. Inspect the archive for the declared entrypoints, types, README, license and metadata. Check that workspace ranges became usable dependency versions and private files stayed out. Fix missing files or dependencies before release. Packaging alone publishes nothing.

```sh
# should create a local archive for inspection
bun pm pack
```
