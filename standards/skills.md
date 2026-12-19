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

The skill’s `README.md` documents invocation and supported modes. `agents/openai.yaml` configures Codex presentation and invocation. OpenClaw settings live in `SKILL.md`.

## Guided template processing

The selected guide determines template choices and destinations. A skill using a template directly must link it and specify the destination, evidence, authorization and checks. The template owns rendering instructions.

A marker suggests a template. Match it only to known resources for the task and confirm the choice against the artifact’s purpose and current guidance. For missing or stale markers, select as for a new artifact. Resolve ambiguity before writing.

## Primary guidance

An advisor owns one independently useful change. Its primary guide and resources must let a human complete and verify the task without opening `SKILL.md`. The advisor finds targets, supplies those resources and applies the requested mode.

Split jobs with different triggers, permissions or recovery steps. Shared checks alone don’t require another advisor.

Each target type needs one existing primary guide across all modes. Read it in full before acting. If it’s unavailable, stop for that target.

## Repository materials

Use the repository’s applicable files, even when they differ from Canon. Permission to create an artifact, set up supporting files or adopt a guide covers only the agreed work. Reviewing a supporting file as evidence doesn’t authorize changing it.

Inventory uses two ownership values. Whether a file is required is a separate decision.

- `starter` files belong to the repository immediately. An approved setup can add requested dependencies to an existing starter. Preserve local choices and exclude starters from managed refreshes.
- `managed` files record a Canon baseline. Use the local file without prompting for updates. Refresh only on request, preserving compatible local edits. Leave the file alone if the baseline is unavailable or changes conflict.

### Seeding and updates

Skills that support setup use **Seed materials** during a non-preview `write`. Offer to seed missing files and get approval before writing. At a declared managed destination, also offer to replace an unmanaged counterpart. Show the diff and get explicit approval for each replacement. If declined, keep using the existing files.

Use **Update materials** for requested changes. Never take ownership of starters, unrelated files or another manager’s files. Report unreadable files or incomplete headers and skip them.

In both procedures, render declared templates and use finished files unchanged, even when they contain template examples.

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

Reading an adopted guide requires no installation. Seeding or refreshing one requires the installed skill’s matching `portable/<subject>.md` as the [managed source](#repository-materials). After adoption or a successful requested refresh, check the guide links in `AGENTS.md` and `CONTRIBUTING.md`, even if the guide was already current.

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
