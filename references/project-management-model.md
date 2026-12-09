# GitHub-Backed Project Management Model

Use this reference for Tanaab project-management terminology and its GitHub representation. GitHub is the current implementation, while Canon names the domain concepts that should remain meaningful if the provider changes later.

## Canonical Mapping

| Canon concept                                            | GitHub representation              |
| -------------------------------------------------------- | ---------------------------------- |
| [project](../definitions/project.md)                     | repository (`OWNER/REPO`)          |
| [task](../definitions/task.md)                           | issue                              |
| [project milestone](../definitions/project-milestone.md) | milestone                          |
| [change](../definitions/change.md)                       | pull request                       |
| [validation](../definitions/validation.md)               | check run or GitHub Actions result |
| [release](../definitions/release.md)                     | Git tag plus GitHub Release        |
| GitHub Projects board                                    | optional planning view             |

Treat **project**, **task**, **project milestone**, **change**, **validation**, and **release** as ordinary lowercase domain nouns, not formal type names. Capitalize them only when grammar requires it or when they appear in a proper skill, product, or document name such as **Project Author** or **GitHub Release**.

Use the domain nouns in provider-neutral Canon guidance. Use **repository**, **issue**, **pull request**, **check**, and other GitHub terms when describing exact provider objects, inputs, API fields, commands, technical configuration, or failure modes. Bridge the layers on first mention when useful, such as "the project's GitHub repository." Always qualify **GitHub Projects board** so it is not confused with the repository-backed project.

A GitHub Projects board is optional. A linked pull request can close its issue when merged into the default branch. A release groups delivered project state. Cross-project strategic goals have no GitHub mapping in this model.
