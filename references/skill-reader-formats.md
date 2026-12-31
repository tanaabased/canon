# Skill reader formats

## Link extensions accepted by Codex Tools 1.2.1

| Content            | Accepted final extensions                       |
| ------------------ | ----------------------------------------------- |
| Prose and markup   | `.md`, `.txt`, `.rst`, `.htm`, `.html`          |
| Data               | `.csv`, `.tsv`, `.json`, `.xml`                 |
| Source and scripts | `.c`, `.h`, `.css`, `.js`, `.mjs`, `.py`, `.sh` |
| Graphics           | `.svg`                                          |

Markdown links can point to directories inside the packaged skill. Images and icons must point to files. For linked files, the package validator checks the final extension. A link ending in `.yml.mtpl.txt` passes this check. Verify actual reading in each host separately.

## Observed behavior

| Host and Canon version | Use                            | Observed result                                                                                                                                                        |
| ---------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex Cloud, v0.15.3   | Read instructions              | Markdown opened. Linked YAML workflows (`.yml`), PowerShell (`.ps1`), Vue (`.vue`), and `.prettierignore` failed to open.                                              |
| Codex Cloud, v0.15.3   | Run commands                   | Bundled JavaScript, JSON inventories, and text sidecars worked for command execution.                                                                                  |
| Codex Cloud, v0.15.4   | Read starters and run commands | Annotated Markdown replacements opened. Packaged JavaScript commands ran from verified inventories. Skill scaffolding and validation succeeded with SVG and PNG icons. |

For current Codex Cloud results, use `tanaab-cloud-reader-format-probe` in an installed Cloud session. Check OpenClaw separately in its own reader.
