---
id: skill
tags: [skill, discovery, adoption, metadata, templating, portability]
status: needs-review
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Skills

## Scope

This is how we design, use and distribute skills at Tanaab.

- **Design.** Choose a [type](#types) by the job people ask for and decide [where the instructions belong](#primary-guidance).
- **Use.** Say [what each mode can change](#modes) and what the caller gets back.
- **Distribution.** Decide [who maintains local copies](#repository-materials) and [how hosts discover the skill](#metadata).

These decisions govern Canon skills, their templates, validators and host integrations.

## Types

<!-- canon-section: inventory -->

Use [Choose a skill type](../guides/skill-authoring.md) or [`$tanaab-skill-advisor`](../skills/skill-advisor/README.md) to pick one of these four types. Add new types here before using them. The type sets Canon’s composer icon, Codex color and OpenClaw emoji. Preserve other publishers’ branding.

| Type        | Use                                                         | Codex color     | OpenClaw | Guide                                                              |
| ----------- | ----------------------------------------------------------- | --------------- | -------- | ------------------------------------------------------------------ |
| `advisor`   | Apply a guide to one kind of change.                        | Green `#00c88a` | 🦉       | [Write an advisor skill](../guides/skill-advisor-authoring.md)     |
| `operation` | Deliver a specific result for a target.                     | Pink `#db2777`  | 🤖       | [Write an operation skill](../guides/skill-operation-authoring.md) |
| `review`    | Investigate a question or combine findings across concerns. | Amber `#ffb000` | 🔎       | [Write a review skill](../guides/skill-review-authoring.md)        |
| `generic`   | Handle a reusable job outside the other types.              | Slate `#748a81` | 🧩       | [Write a generic skill](../guides/skill-generic-authoring.md)      |

## Primary guidance

<!-- canon-section: rules -->

- **Give each skill one job.** Keep modes that serve one goal together. Split independently useful jobs when combining them makes discovery, authorization or recovery harder.
- **Make the guide sufficient.** Keep advisors narrow. Use one primary guide across modes for each independently reviewable kind of change. A person can complete and verify the work with that guide and its resources alone. The advisor finds targets, supplies resources and applies the requested mode.
- **Use code where consistency matters.** Keep judgment in the instructions. Use scripts for work that must produce repeatable results, such as applying a set of labels.

### Guided template processing

Guides choose templates and destinations. Skills that use templates directly make those choices themselves. [`$tanaab-render-model-template`](../skills/render-model-template/README.md) interprets `.mtpl.txt` directives. A marker can identify a known template but can’t authorize loading other files.

## Modes

<!-- canon-section: rules -->

**Say what changes.** An operation can inspect, prepare and deliver the same result under different permissions. Open each skill with a **Modes** table linking supported modes to their effects and instructions. Include the modes required by the type template. Prefer these names or a more specific verb such as `publish`.

| Mode        | Effect                                                      |
| ----------- | ----------------------------------------------------------- |
| `write`     | Create or update the requested artifact.                    |
| `review`    | Report findings without changing the target.                |
| `normalize` | Review, apply authorized corrections and verify the result. |

**Respect the requested mode.** Identify modes that support `preview`. Show proposed changes and side effects without applying them. If a mode is unsupported, say so before proceeding. Never substitute a write. Loading a skill never [grants permission](./security.md#access) to act.

Use an advisor to review one kind of artifact, [`$tanaab-project-review`](../skills/project-review/README.md) to combine advisors and [`$tanaab-standards-review`](../skills/standards-review/README.md) to check compliance with owning and global standards.

### Output

- **Keep format independent of effects.** Operations declare the default format and how to request alternatives. Switching formats leaves permissions and effects unchanged.
- **Make findings actionable.** Give evidence, impact and a correction. Count a shared cause once, name every affected target and separate optional improvements from violations.

## Repository materials

<!-- canon-section: rules -->

**Respect local ownership.** Local files govern the work. Get approval for setup and explicit approval for each unmanaged file you replace. A required file can have either owner.

| Ownership | Update policy                                                                                                                                    |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `starter` | The repository takes over after setup. Exclude from managed updates. Use for strict JSON and other formats that can’t carry management metadata. |
| `managed` | Track a Canon baseline. Update only on request and preserve compatible local edits.                                                              |

### Guide adoption

- **Offer adoption explicitly.** Any skill can package guides. Only skills offering adoption can install or refresh [packaged guides](../guides/skill-packaging.md#portable-guides). A single-guide advisor can offer its primary guide. An operation can offer several.
- **Read the nearest guide.** Advisors supporting adoption use the closest applicable `contributors/<subject>.md`. Fall back to the bundled guide when no local guide applies. Reading requires no installation.

### Management metadata

Only managed copies carry `managed-by: tanaab/canon`, the original Canon root-relative `source` even after a rename, and the distributed package `version`. Template markers are independent of ownership. See the [packaging example](../guides/skill-packaging.md#management-metadata).

## Metadata

<!-- canon-section: inventory -->

Document modes in `README.md` and set Codex presentation in `agents/openai.yaml`. All skills share the [project changelog](../templates/CHANGELOG.md.mtpl.txt).

Keep the public namespace in `name`. Use these fields under `metadata` in `SKILL.md`.

| Field      | Meaning                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------- |
| `openclaw` | OpenClaw presentation, source and runtime requirements.                                           |
| `org`      | Publisher, independent of namespace and editorial owner.                                          |
| `owner`    | Domain responsible for maintenance, when assigned.                                                |
| `standard` | Governing standard’s stable ID, when assigned.                                                    |
| `status`   | Editorial status independent of the guide’s status.                                               |
| `tags`     | Unique topics, standard ID first when assigned. Use separate fields for publisher and type.       |
| `type`     | One of the [skill types](#types).                                                                 |
| `version`  | Canon package version shared with bundled resources. The build stamps it. Keep sources unstamped. |

### Tags

Advisors inherit `standard`, `owner` and `tags` only from bundled primary guides. Copy them for one guide. For several, require agreement on `standard` and `owner`, including absence. Combine tags without duplicates, keeping the standard ID first when assigned.
