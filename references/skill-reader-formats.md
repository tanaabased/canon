# Skill Reader Formats

Use these observations when choosing how to ship a resource. Direct reading and command execution exercise different paths.

| Host and Canon version | Use                            | Observed result                                                                                                                                                        |
| ---------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex Cloud, v0.15.3   | Read instructions              | Markdown opened. Linked YAML workflows (`.yml`), PowerShell (`.ps1`), Vue (`.vue`), and `.prettierignore` failed to open.                                              |
| Codex Cloud, v0.15.3   | Run commands                   | Bundled JavaScript, JSON inventories, and text sidecars worked for command execution.                                                                                  |
| Codex Cloud, v0.15.4   | Read starters and run commands | Annotated Markdown replacements opened. Packaged JavaScript commands ran from verified inventories. Skill scaffolding and validation succeeded with SVG and PNG icons. |

## Reader link extensions accepted by Codex Tools 1.1.0

`.c`, `.css`, `.csv`, `.h`, `.htm`, `.html`, `.js`, `.json`, `.md`, `.mjs`, `.py`, `.rst`, `.sh`, `.svg`, `.tsv`, `.txt`, `.xml`.

The package validator checks the final extension of a linked file. A `.yml.txt` alias passes that check.

For current Codex Cloud results, use `tanaab-cloud-reader-format-probe` in an installed Cloud session. Check OpenClaw separately in its own reader.
