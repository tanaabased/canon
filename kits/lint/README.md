<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-standard.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center"><code>lintkit</code></h1>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./lintkit-dark.png" />
    <img src="./lintkit-light.png" alt="LINTKIT" width="180" />
  </picture>
</p>

<p align="center">
  Share Canon’s ESLint and Prettier defaults without copying rules between projects.
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/releases/latest"><img src="https://img.shields.io/github/v/release/tanaabased/canon?label=STABLE&amp;color=blue" alt="Latest stable release" /></a>
</p>

## Overview

Use either configuration independently. Both work without a plugin host. Keep exceptions in your project and pick up shared changes by updating `@tanaab/canon`.

## Installation

Use Canon 1.1.0 or later, ESLint 10 and Prettier 3.5 or later in major 3. For an ES module project, run:

```sh
bun add -d @tanaab/canon eslint@10 prettier@3
```

If you only format files, omit ESLint from the command. Canon still installs the shared parser and plugin dependencies. Keep your own test runner.

### TypeScript and Vue

`lintkit` includes TypeScript 6 for linting. If your project also compiles or checks TypeScript, install the compiler directly:

```sh
bun add -d typescript@6
bunx --no-install tsc --noEmit
```

For Vue projects, include `.vue` files in `tsconfig.json` and run [Vue type checking](../../guides/code-vue-component.md) separately from ESLint. With TypeScript 6 installed, use:

```sh
bun add -d vue-tsc@3.4.5
bunx --no-install vue-tsc --noEmit
```

Stay on TypeScript 6 until [#173](https://github.com/tanaabased/canon/issues/173) is resolved. With TypeScript 7.1.2, `typescript-eslint` 8.79.0 rejects the compiler when the config loads, before linting starts. Separately, `vue-tsc` 3.4.5 cannot load `typescript/lib/tsc`.

<!-- model-template-partial: readme-standard.md.mtpl.txt -->

## Usage

Create `eslint.config.js`:

```js
export { default } from '@tanaab/canon/lint/eslint';
```

Create `prettier.config.js`:

```js
export { default } from '@tanaab/canon/lint/prettier';
```

Use `.mjs` for these files in a CommonJS package.

### Included rules and defaults

- JavaScript uses recommended checks and Node globals. Use ES modules by default and `.cjs` or `.cts` for CommonJS. Use `node:` for built-ins, including literal dynamic imports, re-exports and `require` calls. Use `node:assert/strict` for assertions.
- Use `const` unless you reassign the binding. Avoid `var`, duplicate imports and `debugger`. Console calls warn. CI decides which checks block a change.
- TypeScript gets recommended checks and type-only imports in `.ts`, `.tsx`, `.mts` and `.cts`. Separate value and type imports are fine. Run `tsc` or `vue-tsc` separately.
- Vue components get recommended checks, browser globals and JavaScript or TypeScript parsing. Match declared names to PascalCase filenames. Unnamed `<script setup>` works. Order blocks as template, script, style.
- Test files under `test/` or named `*.spec.*` or `*.test.*` get Mocha globals. Remove focused tests such as `it.only`. Skips are allowed.
- Prettier uses 100 columns, semicolons, single quotes, trailing commas, arrow parameter parentheses, bracket spacing, preserved prose wrapping and LF. JavaScript and TypeScript config files under any `.vitepress/` use 140 columns and collapse objects that fit.

## Configuration

Append local ESLint rules after the shared array. For example, restrict imports at a module boundary without changing how other files import dependencies:

```js
import canon from '@tanaab/canon/lint/eslint';

export default [
  ...canon,
  { ignores: ['generated/**'] },
  {
    files: ['src/ui/**/*.js'],
    rules: { 'no-restricted-imports': ['error', { paths: ['node:fs'] }] },
  },
];
```

Use narrow file patterns for framework-required component names or alternate test runners. Check the effective rules and globals before replacing an existing configuration.

Append Prettier exceptions without replacing the VitePress override:

```js
import canon from '@tanaab/canon/lint/prettier';

export default {
  ...canon,
  overrides: [
    ...(canon.overrides ?? []),
    { files: '.agent-system/agent.yaml', options: { singleQuote: false } },
  ],
};
```

### Ignoring files

ESLint skips `.temp/`, `.tmp/` and `.scratch/` at any depth. Ordinary `cache/` and `temp/` directories remain in scope. ESLint also skips dependencies, `dist/`, `coverage/`, `_site/` and VitePress cache and build output. Add project-specific formatting exclusions such as `generated/` to `.prettierignore`.

## Advanced

### Verification

```sh
bun run --bun eslint .
bun run --bun prettier . --check --ignore-unknown
```

Both commands should exit successfully. Compare files before and after adoption with ESLint’s JSON output and Prettier’s debug log. Use `eslint --print-config` on a source file and a test. Check nested sites, generated files and any local exceptions.

### Updating

Read the [changelog](../../CHANGELOG.md), update `@tanaab/canon` and rerun the checks. Preserve custom scripts. Remove direct dependencies only when nothing else uses them. Review unexplained changes in coverage before accepting them. Applying the same migration twice should produce no further changes.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
