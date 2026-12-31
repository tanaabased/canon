# Bun CLI Template Notes

Use these notes when applying the local Bun CLI starter bundled with `tanaab-typescript-cli-advisor`.

## Starter Shape

- `bun-cli.js` is the JavaScript starter for true Bun CLI entrypoints that need consistent `-h`, `--help`, `--version`, and `--debug` handling plus shared stdout, stderr, and debug logging helpers.
- The starter uses `ansis` for `bold(text)`, `dim(text)`, `green(text)`, `red(text)`, `yellow(text)`, and extended `tp(text)` / `ts(text)` Tanaab colors so built-in and branded styles come from one library.
- The starter also includes generic `note()` and `success()` helpers so the branded pink and semantic green styles are exercised in a reusable way.
- The starter follows the same precedence model as the shell CLI templates: explicit CLI option, then environment variable, then hardcoded default.
- The starter includes a repeatable `--item` example backed by `TANAAB_ITEM=a,b` so multi-value option handling is scaffolded from the start.
- Keep the [help layout](../guides/code-cli-output.md#help-output) when replacing the item example. Only list inputs the handler uses.

## Version Surface

- Stamp the single `const SCRIPT_VERSION = '';` in the release copy before building. Read it without reassignment.
- Only the source entrypoint runs `git describe` in its own checkout. Print exactly one leading `v`, including `v0.0.0-unreleased` for an unstamped copy outside that checkout.
- Treat `SCRIPT_VERSION` as internal release metadata rather than a documented environment contract unless a repo intentionally opts into that behavior.

## Usage Notes

- Copy the starter into `bin/` once per command. Point the `npm` `bin` mapping at the shipped file.
- For a TypeScript CLI, preserve the starter's observable contract while adding types at parser, environment, and runtime boundaries; do not maintain a separate copy of the full starter.
- Keep the Bun source shebang and commit the copied entrypoint executable. Follow [Distribution](../guides/typescript-cli.md#distribution) for the build target and launcher.
- Keep the entrypoint and its dependencies friendly to `bun build` when the CLI is meant to ship as a built artifact.
- Install helper dependencies such as `ansis` and `debug` only when the CLI surface actually justifies them.
- Adapt `DEBUG_NAMESPACE`, `resolveInvocation()`, `showHelp()` and `runCli()` together. Use the project’s own environment prefix.
- Use attached switch values so `--debug` cannot consume a command name. Parse only options before `--`. Retain only supported options. Use `--auto` when the command prompts. Keep the starter’s `node:util` parser for simple commands.
- `ansis` respects `NO_COLOR` and `FORCE_COLOR`. Explain color controls in full help when callers need them.
- Prefer static imports and validate Leia scenarios against the built CLI artifact when that artifact is the real shipped surface.
- Run the repo's type-check command separately for TypeScript source because a successful Bun build does not replace static type validation.
