---
id: skill
tags: [skill, discovery, adoption, metadata, templating, portability]
status: in-progress
---

# Skills

## Scope

This standard defines how all Canon skills identify themselves, respond to requests and change repositories.

## Types

| Type        | Responsibility                                              | Canon color     | OpenClaw emoji |
| ----------- | ----------------------------------------------------------- | --------------- | -------------- |
| `advisor`   | Apply a guide to one kind of change.                        | Green `#00c88a` | 🦉             |
| `operation` | Deliver a result for a specific target.                     | Pink `#db2777`  | 🤖             |
| `review`    | Investigate a question or combine findings across concerns. | Amber `#ffb000` | 🔎             |
| `generic`   | Handle a reusable job outside the other types.              | Slate `#748a81` | 🧩             |

Use the type to select Canon’s composer icon, Codex brand color and OpenClaw emoji. Preserve other publishers’ branding.

## Modes

Each skill opens with a **Modes** table linking each supported mode to its effect and instructions. The type template sets the required modes. Prefer these names when they fit. Use a more specific verb such as `publish` when it clarifies the effect.

| Mode        | Effect                                                      |
| ----------- | ----------------------------------------------------------- |
| `write`     | Create or update the requested artifact.                    |
| `review`    | Inspect the target and report findings without changing it. |
| `normalize` | Review, apply authorized corrections and verify the result. |

Identify which modes support `preview`. A preview shows proposed changes and side effects without making them. Report unsupported modes before proceeding. Never substitute a write for a read-only request.

## Output

Operations declare their default output and how to request alternatives. Output format never changes a mode’s permissions or effects.

## Companion files

| File                                                 | Scope   | Purpose                                                                       |
| ---------------------------------------------------- | ------- | ----------------------------------------------------------------------------- |
| `README.md`                                          | Skill   | Invocation and supported modes.                                               |
| `agents/openai.yaml`                                 | Skill   | Codex presentation and invocation.                                            |
| `SKILL.md`                                           | Skill   | Instructions, metadata and OpenClaw settings.                                 |
| [`CHANGELOG.md`](../templates/CHANGELOG.md.mtpl.txt) | Project | Shared release history for the project’s skills when using `prepare-release`. |

## Guided template processing

Guides own template selection and destinations. Skills using templates directly own those decisions. Templates own rendering. Markers suggest a template among the task’s known resources and grant no authority to load other files.

## Primary guidance

An advisor owns one independently useful change. Its primary guide and resources must let a human complete and verify the task without opening `SKILL.md`. The advisor finds targets, supplies those resources and applies the requested mode.

Split jobs with different triggers, permissions or recovery steps. Shared checks alone don’t require another advisor.

Each target type requires one existing primary guide across all modes.

## Repository materials

Local files govern the work. Reviewing them grants no permission to change them. Setup requires approval, including explicit approval for each replacement of an unmanaged file.

Inventory ownership is independent of whether a file is required.

- `starter` files belong to the repository and are excluded from managed updates.
- `managed` files track a Canon baseline. Updates require a request and preserve compatible local edits.

### Management metadata

A managed file carries all three fields. `source` is the original path from Canon’s root, even when the destination has a different name. `version` identifies the distributed package used as the baseline.

```yaml
managed-by: tanaab/canon
source: guides/docs-changelog.md
version: '0.20.0'
```

Append the fields to Markdown front matter when present. Otherwise use an HTML comment for Markdown or `#` comments for YAML, after any template marker. Preserve template markers independently of management. Starters omit these fields. Use a starter for formats such as strict JSON that can’t carry them.

## Guide adoption

Any skill can package portable guides. Only skills that explicitly offer adoption can install them. A single-guide advisor can offer its primary guide. An operation can offer several.

For advisors supporting adoption, the nearest applicable `contributors/<subject>.md` within the repository governs the target. Use the bundled guide only when the repository guide is absent.

The installed skill’s `portable/<subject>.md` is the [managed source](#repository-materials) for adoption and refresh. Reading an existing guide requires no installation.

## Versions

The build stamps `metadata.version` in `SKILL.md` with the Canon package version. Bundled resources share it. Keep source files unstamped. Only managed distribution copies carry [management metadata](#management-metadata).

## Metadata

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

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Invocation.** Compare the Codex presentation template, Cloud Reader Format Probe and the OpenClaw discovery example. Which jobs should match an ordinary request, require an explicit request by purpose, or require a named invocation? Check installed visibility, selection and delegation separately. Hiding an advisor can remove Repo Review coverage. Invocation alone grants no write permission.
- **Adoption during renames.** Compare the previous advisor format with Guide adoption above. How should a renamed or split advisor discover an earlier contributor path without silently replacing local decisions or creating competing guides? Test both contributor links, nested targets, refusal and a requested refresh. Leave the old copy intact until the repository chooses a transition.
