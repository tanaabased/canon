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

A skill’s name, instructions and installed resources must describe the same job.

- **Discovery.** The [type](#types), [metadata](#metadata) and [companion files](#companion-files) tell hosts and readers what the skill does.
- **Invocation.** [Modes](#modes) define the permitted effects. [Output](#output) defines how the result is presented.
- **Guidance.** Advisors apply [primary guidance](#primary-guidance) and use [templates](#guided-template-processing) to produce artifacts.
- **Distribution.** [Repository materials](#repository-materials), [guide adoption](#guide-adoption) and [versions](#versions) determine what a skill can install or refresh.

These decisions govern Canon skills, their templates, validators and host integrations.

## Types

<!-- canon-section: inventory -->

Choose one of these four types by the job the user requests. The type sets Canon’s composer icon, Codex brand color and OpenClaw emoji. Preserve other publishers’ branding.

| Type        | Use                                                         | Canon color     | OpenClaw emoji | Skills                                                                         | Guides                                                                               |
| ----------- | ----------------------------------------------------------- | --------------- | -------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `advisor`   | Apply a guide to one kind of change.                        | Green `#00c88a` | 🦉             | <ul><li>[`$tanaab-skill-advisor`](../skills/skill-advisor/README.md)</li></ul> | <ul><li>[Write an advisor skill](../guides/skill-advisor-authoring.md)</li></ul>     |
| `operation` | Deliver a result for a specific target.                     | Pink `#db2777`  | 🤖             | <ul><li>[`$tanaab-skill-advisor`](../skills/skill-advisor/README.md)</li></ul> | <ul><li>[Write an operation skill](../guides/skill-operation-authoring.md)</li></ul> |
| `review`    | Investigate a question or combine findings across concerns. | Amber `#ffb000` | 🔎             | <ul><li>[`$tanaab-skill-advisor`](../skills/skill-advisor/README.md)</li></ul> | <ul><li>[Write a review skill](../guides/skill-review-authoring.md)</li></ul>        |
| `generic`   | Handle a reusable job outside the other types.              | Slate `#748a81` | 🧩             | <ul><li>[`$tanaab-skill-advisor`](../skills/skill-advisor/README.md)</li></ul> | <ul><li>[Write a generic skill](../guides/skill-generic-authoring.md)</li></ul>      |

## Modes

<!-- canon-section: rules -->

**Make effects explicit.** Open each skill with a **Modes** table linking every supported mode to its effect and instructions. The type template sets required modes. Prefer these names when they fit. Use a specific verb such as `publish` when it clarifies the effect.

| Mode        | Effect                                                      |
| ----------- | ----------------------------------------------------------- |
| `write`     | Create or update the requested artifact.                    |
| `review`    | Inspect the target and report findings without changing it. |
| `normalize` | Review, apply authorized corrections and verify the result. |

Identify modes that support `preview`. A preview shows proposed changes and side effects without making them. Report unsupported modes before proceeding. Never substitute a write for a read-only request.

Use an advisor’s `review` mode for one kind of artifact. Use [`$tanaab-project-review`](../skills/project-review/README.md) to combine advisor checks across a project and [`$tanaab-standards-review`](../skills/standards-review/README.md) to check consumers against their governing and global standards.

## Output

<!-- canon-section: rules -->

**Keep permissions independent of format.** Operations declare their default output and how to request alternatives. Changing formats never changes a mode’s permissions or effects.

**Make findings actionable.** Report the evidence, impact and proposed correction. Count a shared cause once and name all affected targets. Separate optional improvements from violations.

## Companion files

<!-- canon-section: inventory -->

These are the common files for a Canon skill. Add supporting resources as the task requires.

| File                                                 | Scope   | Purpose                                                                       |
| ---------------------------------------------------- | ------- | ----------------------------------------------------------------------------- |
| `README.md`                                          | Skill   | Invocation and supported modes.                                               |
| `agents/openai.yaml`                                 | Skill   | Codex presentation and invocation.                                            |
| `SKILL.md`                                           | Skill   | Instructions, metadata and OpenClaw settings.                                 |
| [`CHANGELOG.md`](../templates/CHANGELOG.md.mtpl.txt) | Project | Shared release history for the project’s skills when using `prepare-release`. |

## Guided template processing

<!-- canon-section: rules -->

**Separate selection from rendering.** Guides select templates and destinations. [`$tanaab-render-model-template`](../skills/render-model-template/README.md) applies the directives in `.mtpl.txt` files. A skill using templates directly makes those choices itself. Markers suggest a template among known resources and grant no authority to load other files.

## Primary guidance

<!-- canon-section: rules -->

- **Keep each advisor focused.** An advisor owns one independently useful change. Split jobs with different triggers, permissions or recovery steps. Shared checks alone do not require another advisor.
- **Make the guide sufficient.** Use one existing primary guide per target type across all modes. A human must be able to complete and verify the task with that guide and its resources alone. The advisor finds targets, supplies resources and applies the requested mode.

## Repository materials

<!-- canon-section: rules -->

**Respect local ownership.** Local files govern the work. A review grants no permission to change them. Setup requires approval, including explicit approval for each replacement of an unmanaged file. Whether a file is required is independent of who maintains it.

| Ownership | Update policy                                                                                                                                                |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `starter` | The repository owns the file after setup. Exclude it from managed updates. Use this for strict JSON and other formats that cannot carry management metadata. |
| `managed` | Track a Canon baseline. Update only on request and preserve compatible local edits.                                                                          |

### Management metadata

Only managed copies carry all three fields. Use `managed-by: tanaab/canon`, the original Canon root-relative path as `source` even after a rename, and the distributed package version as `version`.

Append them to existing Markdown front matter. Otherwise use an HTML comment for Markdown or `#` comments for YAML after any template marker. Preserve template markers independently of management. See the [packaging example](../guides/skill-packaging.md#management-metadata).

## Guide adoption

<!-- canon-section: rules -->

- **Separate packaging from adoption.** Any skill can package portable guides. Only skills explicitly offering adoption can install them. A single-guide advisor can offer its primary guide. An operation can offer several.
- **Use the nearest applicable guide.** For advisors supporting adoption, the closest applicable `contributors/<subject>.md` in the repository governs the target. Use the bundled guide only when the local guide is absent. Reading a guide requires no installation.

The installed skill’s `portable/<subject>.md` is the [managed source](#repository-materials) for adoption and refresh.

## Versions

<!-- canon-section: rules -->

**Stamp at build time.** The build stamps `metadata.version` in `SKILL.md` with the Canon package version. Bundled resources share it. Keep source files unstamped. Only managed distribution copies carry [management metadata](#management-metadata).

## Metadata

<!-- canon-section: inventory -->

Keep the public namespace in `name`. Store the following fields under `metadata` in `SKILL.md`.

| Field      | Shared meaning                                                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------- |
| `type`     | One of the [skill types](#types).                                                                             |
| `org`      | Publisher, independent of the public namespace and the editorial owner.                                       |
| `standard` | Primary governing standard's stable ID, when assigned.                                                        |
| `owner`    | Domain responsible for maintaining the material, when assigned.                                               |
| `tags`     | Unique topic IDs, starting with the standard ID when assigned. Select publisher and type by their own fields. |
| `status`   | The skill's editorial status, tracked independently of its guide.                                             |
| `version`  | Canon package version for a distributed skill. See [Versions](#versions).                                     |
| `openclaw` | OpenClaw presentation, source and applicable runtime requirements.                                            |

### Tags

Advisors inherit `standard`, `owner` and `tags` only from bundled primary guides. Copy them for one guide. For several, require agreement on `standard` and `owner`, including whether each is present, and combine the tags without duplicates. Keep the standard ID first when assigned.
