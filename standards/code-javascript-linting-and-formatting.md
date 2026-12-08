# JavaScript Linting and Formatting

- Prefer ESLint for code-quality and static-analysis rules.
- Prefer standalone Prettier for formatting.
- Keep linting and formatting ownership separate instead of embedding formatting rules into ESLint by default.
- In ESM-first repos, prefer `eslint.config.js` and `prettier.config.js` over `.mjs` variants unless the surrounding stack requires another shape.

## Shared Repository Baseline

When standardizing a JavaScript, TypeScript, or Bun repository, apply the shared baseline. Use the same Prettier configuration in editors, CI, and the CLI.

- Use flat ESLint config at the repo root.
- Run Prettier with `prettier --check` or `prettier --write` instead of routing formatting through ESLint.
- Use one shared JS/TS/Bun base, then add narrow overrides for CJS, tests, templates, TS, or Vue only when the repo actually needs them.
- Keep `typecheck` separate from `lint`; a successful Bun execution or build does not replace static type validation.
- Prefer `eslint-config-prettier` over `eslint-plugin-prettier` for shared repo defaults.
- Prefer `.js` config filenames in ESM repos; only fall back to `.mjs` when the repo cannot mark itself as ESM.

## Expected Scripts

```json
{
  "scripts": {
    "lint:eslint": "bun run --bun eslint .",
    "format:check": "bun run --bun prettier . --check --ignore-unknown",
    "format:write": "bun run --bun prettier . --write --ignore-unknown",
    "lint": "bun run lint:eslint && bun run format:check"
  }
}
```

Use this shape by default when standardizing a repo. If an existing repo already exposes equivalent scripts, keep the names aligned unless there is a strong repo-specific reason not to.

When the repo owns TypeScript source, add this separate script without composing it into `lint`:

```json
{
  "scripts": {
    "typecheck": "bun run --bun tsc --noEmit"
  }
}
```
