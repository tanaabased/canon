# GitHub-Backed Project Management Model

Use this reference for Tanaab project-management terminology and its GitHub representation. GitHub is the current implementation, while Canon names the domain concepts that should remain meaningful if the provider changes later.

## Canonical Mapping

| Canon concept                                            | GitHub representation              |
| -------------------------------------------------------- | ---------------------------------- |
| [project](../definitions/project.md)                     | repository (`OWNER/REPO`)          |
| project [task](../definitions/task.md)                   | issue                              |
| [project milestone](../definitions/project-milestone.md) | milestone                          |
| [change](../definitions/change.md)                       | pull request                       |
| [validation](../definitions/validation.md)               | check run or GitHub Actions result |
| [release](../definitions/release.md)                     | `git` tag plus GitHub Release      |
| GitHub Projects board                                    | optional planning view             |

Treat **project**, **task**, **project milestone**, **change**, **validation**, and **release** as ordinary lowercase domain nouns, not formal type names. Capitalize them only when grammar requires it or when they appear in a proper skill, product, or document name such as **Project Author** or **GitHub Release**.

Use the domain nouns in provider-neutral Canon guidance. Use **repository**, **issue**, **pull request**, **check**, and other GitHub terms when describing exact provider objects, inputs, API fields, commands, technical configuration, or failure modes. Bridge the layers on first mention when useful, such as "the project's GitHub repository." Always qualify **GitHub Projects board** so it is not confused with the repository-backed project.

A GitHub Projects board is optional. A linked pull request can close its issue when merged into the default branch. A release groups delivered project state. Cross-project strategic goals have no GitHub mapping in this model.

## Task metadata

The organization defines issue types and fields. Each repository manages its forms and labels.

| Canonical concept          | Native representation                | Fallback key  | Initial contract                                                                            |
| -------------------------- | ------------------------------------ | ------------- | ------------------------------------------------------------------------------------------- |
| Task kind                  | Issue type: Task, Bug, or Feature    | `type`        | Required                                                                                    |
| Priority                   | Priority single-select issue field   | `priority`    | Optional human- or policy-controlled sequencing override                                    |
| Work size                  | Work size single-select issue field  | `work-size`   | Optional; `1`, `2`, `3`, `5`, `8`, `13`, or `21`                                            |
| Complexity                 | Complexity single-select issue field | `complexity`  | Optional; stable execution-tier input                                                       |
| Impact                     | Impact single-select issue field     | `impact`      | Optional; local value independent of Work size                                              |
| Planned start              | Start date issue field               | `start-date`  | Optional ISO `YYYY-MM-DD` date                                                              |
| Target completion          | Target date issue field              | `target-date` | Optional ISO `YYYY-MM-DD` commitment                                                        |
| Work state                 | Issue state and state reason         | None          | Do not create a Status field                                                                |
| Responsibility             | Assignees                            | None          | Do not create an Owner or DRI field                                                         |
| Project outcome or timebox | Milestone                            | None          | Keep milestone context separate from task metadata                                          |
| Hierarchy                  | Parent issue and sub-issues          | None          | Use native relationships                                                                    |
| Blocking                   | Dependencies or `blocked` label      | None          | Use dependencies for GitHub task blockers and document external blockers                    |
| Classification and intake  | Canonical repository labels          | None          | Use the approved vocabulary without duplicating issue type, fields, state, or relationships |

### Fallback values

Use the [task estimation criteria](./work-task-estimation.md) and the keys above. Native values take precedence. Keep Work size distinct from GitHub's Effort field. Type, fields and labels are separate from GitHub Projects board configuration.

A change to the meaning or representation of `tanaab/task-metadata/v2` requires a new version. Compare native, partial and fallback cases against the [fixture corpus](./work-task-management-fixtures.md) when changing Task Author or Project Author.

## Organization schema

The [task management schema](./work-task-management-schema.json) specifies the managed fields, options, colors, issue types, and type pinning. Managed fields are visible to organization members and repository collaborators with read access or greater. Single-select option colors project Tanaab brand and status colors onto GitHub’s fixed palette.

Use exact colors from [Theme's portable palette](https://github.com/tanaabased/theme/blob/main/styles/colors.json). The labels use the dark-mode brand and status colors, with `light.status.error` for the deeper `blocked` red and `dark.brand.accentDark` for `needs reproduction`. `good first issue` uses the lighter green, `dark.brand.primaryLight`.
