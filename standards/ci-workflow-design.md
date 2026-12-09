# GitHub Workflow Design

Use these rules when choosing workflow files, jobs, and triggers in GitHub Actions. `tanaab-github-workflow-advisor` applies them when changing the workflow graph.

## Workflow boundaries

Prefer one workflow file per independent pull-request gate. Separate checks when they run different commands, need different runners or matrices, have different failure owners, or supply distinct required status checks. Combine checks when they are operationally inseparable and share a runner, matrix, owner, and status identity. Preserve status-check names used by repository rules when reorganizing workflows.

Use the applicable files under `.github/workflows/` for the surfaces the repository ships.

| File                     | Purpose                                                                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `pr-linter.yml`          | Lint, formatting, type-checking, and repository-specific static checks in JS/TS/Bun repositories.                           |
| `pr-unit-tests.yml`      | Unit tests and their operating-system matrix.                                                                               |
| `pr-component-tests.yml` | Independently gated component tests, including Vue component behavior.                                                      |
| `pr-examples-tests.yml`  | Leia scenarios that exercise the installed product.                                                                         |
| `pr-build-checks.yml`    | Frontend lint and production builds.                                                                                        |
| `release.yml`            | Deployment triggered by a published release. Apply [Release Composition](./release-composition.md) to its publication jobs. |

Give another independent gate a descriptive filename, such as `pr-options-tests.yml` or `pr-sync-tests.yml`, when it needs its own runners, permissions, owner, or status check.

## Manual dispatch

Use the normal event trigger or rerun an existing job when either serves the operation. Add `workflow_dispatch` for a named operator task, such as recovery or maintenance, that those paths cannot serve. Give it the inputs the operation needs, validate them, and scope permissions, trusted source refs, concurrency, and cancellation to that operation.

## Changes to tracked files

When a workflow generates or rewrites tracked files, run the applicable formatter and validation on the resulting files before committing, syncing, or pushing them.
