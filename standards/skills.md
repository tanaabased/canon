---
id: skill
tags: [skill, discovery, adoption, metadata, templating, portability]
status: in-progress
---

# Skills

## Scope

This standard defines the behavior callers can expect from a skill and the metadata that authors, hosts, reviewers and validators use to identify it. Use [Choose a skill type](../guides/skill-authoring.md) to find the authoring guide and template for each type.

## Types

| Type        | What a caller can expect                                                   | Template                                         | Canon color     | OpenClaw emoji |
| ----------- | -------------------------------------------------------------------------- | ------------------------------------------------ | --------------- | -------------- |
| `advisor`   | Apply the relevant guidance to one kind of change.                         | [Advisor](../templates/skill-advisor.md.txt)     | Green `#00c88a` | 🦉             |
| `operation` | Deliver a result for a specific target using its native conventions.       | [Operation](../templates/skill-operation.md.txt) | Pink `#db2777`  | 🤖             |
| `review`    | Coordinate several concerns or investigate a question with its own method. | [Review](../templates/skill-review.md.txt)       | Amber `#ffb000` | 🔎             |
| `generic`   | Handle a job outside the other three types.                                | [Generic](../templates/skill-generic.md.txt)     | Slate `#748a81` | 🧩             |

Use the type for Canon's composer icon, Codex brand color and OpenClaw emoji. Preserve a project's declared branding when writing skills for another publisher.

## Modes

Start each skill with a **Modes** table. List the machine name, effect and link to the instructions for each supported mode. Use these names when they fit. Add a more specific verb such as `publish` when the effect matters to the caller.

| Mode        | Effect                                                      |
| ----------- | ----------------------------------------------------------- |
| `write`     | Create or update the requested artifact.                    |
| `review`    | Inspect the target and report findings without changing it. |
| `normalize` | Review, apply authorized corrections and verify the result. |

`preview` modifies a mode that would make changes. Show the proposed result and effects without writing. Identify which modes support it. If a requested mode is unavailable, say so before proceeding. Never substitute a write for a read-only request.

Each [skill template](#types) defines which modes are required and which the author can choose.

## Companion files

- `README.md` shows people when and how to invoke the skill. Use the [skill README template](../templates/skill-readme.md.txt). Keep its examples consistent with the modes in `SKILL.md`.
- `agents/openai.yaml` supplies Codex presentation and invocation settings. Use the [Codex template](../templates/openai.yaml.txt). The skill templates include OpenClaw metadata.

## Guided template processing

Include processing instructions only when the task uses templates. Put them in the guide's **Steps** when the guide owns the procedure, or in `SKILL.md` when the skill uses templates directly. Describe the shared steps once and call out differences between files.

1. Choose the templates that apply. Link each source and name its destination. Drop the final `.txt` and keep the native extension. Use the original base name unless the task calls for another one.
2. Copy each file in full. For updates, compare a separate copy with the existing file and preserve local decisions. If a template has no directives, keep the copy byte-for-byte intact and skip to step 5 for that file.
3. Resolve conditions before filling values. Decide each repeated condition once. Remove excluded blocks and all conditional markers.
4. Replace each remaining fill once. Use the named source for each required value. If a value is missing or ambiguous, ask before proceeding. Preserve fixed text and other tools' placeholders.
5. Check each result in its native format. Explain how to run the check and what success looks like.

Read multiline instructions as a whole and allow whitespace inside delimiters. When reviewing the procedure, check that a reader can produce the intended files. The wording and level of detail can vary with the task.

## Primary guidance

Before writing an advisor, have a primary guide for each target type. Each advisor selects one primary guide per target before acting in any mode. Read it in full. Stop for that target if the selected guide is unreadable. The advisor finds targets, applies the requested mode and supplies the resources needed to follow the guide.

A human must be able to complete and verify the task without opening `SKILL.md`. Put the procedure, criteria, examples and verification in the guide. Keep instructions for filling a template with the fields they govern.

- For one guide, link it directly in **Workflow**. Name the bundled file after the public skill ID without its namespace or final `-advisor`. For example, `tanaab-changelog-advisor` uses `guides/changelog.md`.
- When the same job has distinct target types, **Types** can link one primary guide per type instead. Choose by the target, independently of the mode. Split skills when triggers, permissions or recovery differ.

## Guide adoption

Only a single-guide advisor can offer adoption. For advisors that offer it, the target repository's `contributors/<subject>.md` governs when present, even if no portable copy is available. Otherwise read the skill's `guides/<subject>.md`. The installed skill's `portable/<subject>.md` is the distribution copy. People and agents can follow the adopted guide through `CONTRIBUTING.md` or `AGENTS.md` without installing Canon.

Only an installed advisor with the matching built portable copy can seed or refresh a guide. Offer adoption only on a non-preview `write` when the repository copy is missing. A request to use a skill from GitHub can still use existing guidance. Never offer adoption during review or preview.

- On request or acceptance, copy the complete portable guide unchanged to the missing contributor path. Preserve its version, links and literal template examples. Skip template processing.
- Link the guide from `CONTRIBUTING.md` with the source release or commit. Tell agents in `AGENTS.md` when to read it.
- Refresh only on request. Compare the recorded baseline, local guide and new portable copy. Preserve local decisions and flag conflicts or a missing baseline before overwriting changes. Verify both links and the recorded version.

## Versions

The Canon build stamps `metadata.version` in each skill's `SKILL.md` with the package version. Bundled guides, templates and references share that version. Keep their source files free of version stamps.

A contributor guide leaves the skill when adopted. Canon adds `version` to the portable copy's front matter so a maintainer can identify its baseline after adoption. The skill's `canon.portableGuides` declaration selects those copies.

## Metadata

Keep the public namespace in `name`. Store the following fields under `metadata` in `SKILL.md`.

| Field      | Shared meaning                                                                                                          |
| ---------- | ----------------------------------------------------------------------------------------------------------------------- |
| `type`     | One job from the table above.                                                                                           |
| `org`      | Publisher, independent of the public namespace and the editorial owner.                                                 |
| `version`  | Canon package version for a distributed skill. See [Versions](#versions).                                               |
| `standard` | Primary governing standard's stable ID, when assigned.                                                                  |
| `owner`    | Domain responsible for maintaining the material, when assigned.                                                         |
| `tags`     | Unique topic IDs, starting with the standard ID when assigned. Select publisher and type by their own fields.           |
| `status`   | The skill's [editorial status](../guides/docs-guide-authoring.md#editorial-status), tracked independently of its guide. |
| `openclaw` | OpenClaw presentation, source and applicable runtime requirements.                                                      |

### Tags

An advisor inherits `standard`, `owner` and `tags` from its bundled primary guides. For a single guide, copy those fields. For several guides, require agreement on each of `standard` and `owner`, including whether it is present. Resolve disagreements before combining guides. Use the union of their tags, once each, with the standard ID first when assigned. Supporting guides and other resources contribute no metadata.

To select documentation advisors, filter on `type: advisor` and `standard: docs`. To find JavaScript across domains, filter on the `javascript` tag.
