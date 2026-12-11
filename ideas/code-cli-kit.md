# CLI Kit

`@tanaab/cli-kit` could give JavaScript and TypeScript command authors a common implementation of Tanaab’s [CLI conventions](../guides.old/code-cli-style.md). A command could use the kit to write human status messages to the appropriate stream and keep JSON output free of color and status text. Each CLI would still own its verbs, flags, help examples, and exit behavior.

Start with color handling. [Canon’s CLI helpers](../lib/bun-cli-support.js) and [Agent System](https://github.com/tanaabased/openclaw-agent-system/blob/main/cli/output.ts) check whether `NO_COLOR` exists. [Codex Tools](https://github.com/tanaabased/codex-tools/blob/main/cli/presentation.ts) checks its value. Decide what an empty value should do, then try the same helper in two callers. Compare terminal, piped, and JSON output. Removing both local implementations while preserving the intended output would justify sharing the helper. Shell CLIs can follow the same conventions independently.
