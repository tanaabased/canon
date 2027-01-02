# Repo `AGENTS.md` Lines

Use these lines only when the target repo wants shell CLI rules as durable ambient policy in its own `AGENTS.md`.

- Adapt native `clikit` starters for standalone Bash and PowerShell commands with custom option handling. Preserve native wrappers and framework-owned commands.
- Commit shebang-bearing shell entrypoints executable and keep non-shebang files non-executable.
- Use Leia-backed scenarios when the main risk is observable shell CLI contract behavior rather than helper internals.
- Do not run machine-mutating Leia scenarios locally by default; keep those suites CI-first unless the user explicitly asks for local execution or the suite is clearly non-mutating.
- Run narrow local validators such as `shellcheck`, PowerShell parse checks, or `PSScriptAnalyzer` when those surfaces are available.
