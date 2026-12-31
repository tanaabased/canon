# Pick tests for a change

Canon groups each executable `examples/*/README.md` by its parent directory. This worked example has no `README.md`, so it stays out of the test matrix.

| Change across the whole pull request                                  | Groups to select               | Why                                                         |
| --------------------------------------------------------------------- | ------------------------------ | ----------------------------------------------------------- |
| Fix precedence in the [merge command](../typescript-cli/bin/merge.ts) | `ci:typescript-cli`            | The other commands have independent entrypoints.            |
| Change the [Node launcher build](../typescript-cli-package/build.ts)  | `ci:typescript-cli-package`    | Running TypeScript directly would miss a broken shebang.    |
| Change where the Codex plugin installs                                | `ci:codex`, `ci:codex-upgrade` | Both discovery and repair depend on the installed location. |
| Change only the settings used to disable OpenClaw guidance            | `ci:openclaw-guidance`         | Only this scenario toggles the hook.                        |
| Fix punctuation in release notes                                      | None                           | No example, generated input or runtime changes.             |
| Change shared package assembly with unclear effects                   | Full suite                     | The affected consumers are uncertain.                       |

## Revisit a selection

Start with the merge fix. Apply `ci:typescript-cli`, then `ci:discovery-done` separately. A new push also changes the Node build. The original label only reruns the merge scenario.

Remove the done label, add `ci:typescript-cli-package` and restore the done label. Confirm that both jobs ran against the new revision. If nothing applies, leave the completion label off and record the reason. Required checks still run.

## Run everything

Select all scenario labels and add `ci:discovery-done` last to repeat the full selection on each push. If discovery itself is in doubt, add `ci:full` for a one-time run of the fixed matrices without discovery. Remove it after the run.
