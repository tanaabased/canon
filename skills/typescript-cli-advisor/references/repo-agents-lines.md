# Repo `AGENTS.md` Lines

Use these lines only when the target repo wants JS/TS CLI product rules as durable ambient policy in its own `AGENTS.md`.

- Keep one executable Bun source entrypoint per command in `bin/`. Build each distribution from it and point `npm` `bin` at the shipped file.
- Match the built script’s shebang to the consumer runtime. Standalone native executables need no shebang.
- When a built CLI artifact is the shipped surface, keep the entrypoint friendly to `bun build` by preferring static imports and avoiding source-tree-only loading patterns.
- Type-check TypeScript CLI source separately before treating a successful Bun build as complete validation.
- Validate Leia-backed CLI scenarios against the built CLI artifact rather than `bun run` or a source entrypoint when the built artifact is what users actually consume; execute it under its declared runtime.
- Use `@tanaab/clikit` for standalone commands with custom option handling. Preserve existing frameworks and host registration. Generate published references from full help.
