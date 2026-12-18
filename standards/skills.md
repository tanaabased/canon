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

## Output

An operation names its default output format and how to request any alternatives. Format changes how the caller receives the result. It never changes the mode, permissions or effects. A preview stays read-only even when the caller requests JSON.

## Companion files

- `README.md` shows people when and how to invoke the skill. Choose the `skill` type in the [README template](../templates/readme.md.txt). Keep its examples consistent with the modes in `SKILL.md`.
- `agents/openai.yaml` supplies Codex presentation and invocation settings. Use the [Codex template](../templates/openai.yaml.txt). The skill templates include OpenClaw metadata.

## Guided template processing

Follow the selected guide for template choices and destinations. When a skill uses a template directly, link the template and specify the destination, evidence, authorization and checks. Follow the instructions in the template.

Any skill can use a marker to identify a candidate template. Match it only against known resources for the task. Confirm the choice against the file's purpose and current guidance. If the marker is absent or stale, use the same selection criteria as for a new file. Resolve ambiguity before writing.

## Primary guidance

An advisor owns one independently useful change. A contributor should be able to adopt its guidance without taking on unrelated tasks. A check shared by several tasks can belong in each guide without needing its own advisor.

Before writing an advisor, have a primary guide for each target type. Each advisor selects one primary guide per target before acting in any mode. Read it in full. Stop for that target if the selected guide is unreadable. The advisor finds targets, applies the requested mode and supplies the resources needed to follow the guide.

A human must be able to complete and verify the task without opening `SKILL.md`. Put the procedure, criteria, examples and verification in the guide. Keep instructions for filling a template with the fields they govern.

- For one guide, link it directly in **Workflow**. Name the bundled file after the public skill ID without its namespace or final `-advisor`. For example, `tanaab-changelog-advisor` uses `guides/changelog.md`.
- When the same job has distinct target types, **Types** can link one primary guide per type instead. Choose by the target, independently of the mode. Split skills when triggers, permissions or recovery differ.

## Repository materials

A skill can offer to seed files in a target repository when its instructions explicitly support setup. A **starter** belongs to the repository as soon as it lands. A **managed** file records its Canon baseline so the repository can take later updates while keeping local changes.

Use the repository's applicable file even when it differs from Canon. Management determines whether a skill can refresh that file.

Choose how to prepare each approved source independently of who manages it.

- **Render a template.** Follow its opening instruction block and use only the finished body at the destination. Drop the final `.txt` for new files. Keep the existing path for replacements. A body without directives passes through unchanged.
- **Copy a finished file.** Copy the entire file unchanged, including any metadata. Portable guides follow this path even when they contain template examples.

Use the declared source and its opening block to distinguish the two. A filename, a template marker or a directive inside an example is insufficient. Stop for that file if a required instruction block is missing or damaged. Preview, validate and compare the same destination content on setup and refresh.

| Repository state                                  | Behavior                                                                                                                                               |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| File confirmed missing                            | During a non-preview `write`, offer to seed it if the skill supports setup. Get agreement before copying. Keep setup separate from the requested work. |
| No management metadata at a managed destination   | During a non-preview `write`, offer to replace it with a managed copy. Show the proposed diff and get explicit approval for that replacement.          |
| Existing starter, unrelated file or other manager | Keep the existing file. Never claim or replace it during setup or refresh.                                                                             |
| Managed file exists                               | Use it as written. Even when a newer version exists, refresh only on request. Skip routine update prompts.                                             |
| File can't be inspected                           | Report the access problem. Never treat it as missing.                                                                                                  |

For a replacement, show which local content the new copy would remove. If the caller declines, leave the file untouched and use it for the requested work. Recheck the destination before copying. Stop if it changed. Skip unreadable files and incomplete management headers.

For a requested refresh, compare the recorded baseline, the local file and the new distribution copy. Merge compatible changes, including local additions. If the baseline is unavailable or changes conflict, preserve the affected file and explain what needs a decision. Verify the result before recording the new baseline. Leave aligned files untouched.

### Management metadata

Record the manager, the source path relative to Canon's root and the distributed package version. Use the original source path even when the destination has a different filename. Preserve template markers on both managed files and starters. Neither a template marker nor a version establishes management. Omit management metadata from starters.

For Markdown with front matter, append these fields to the existing mapping.

```yaml
managed-by: tanaab/canon
source: guides/docs-changelog.md
version: '0.20.0'
```

For YAML, put these comments after any template marker so the application sees only its own keys.

```yaml
# managed-by: tanaab/canon
# source: templates/bug.yml.txt
# version: 0.20.0
```

For Markdown without front matter, put the three lines in an HTML comment after any template marker.

```markdown
<!--
managed-by: tanaab/canon
source: templates/example.md.txt
version: 0.20.0
-->
```

## Guide adoption

Any skill can package portable guides. Generating a copy grants no permission to install it. The advisor template supports adoption of one primary guide for a single-guide advisor. An operation can offer several guides. Review and generic skills need explicit instructions for any setup they support.

For advisors that offer adoption, the nearest applicable `contributors/<subject>.md` within the repository governs each target, even if no portable copy is available. Otherwise read the skill's `guides/<subject>.md`. The installed skill's `portable/<subject>.md` is the distribution copy. People and agents can follow the adopted guide through `CONTRIBUTING.md` or `AGENTS.md` without installing Canon.

Only an installed skill with the matching built portable copy can seed or refresh a guide. Follow the [repository material rules](#repository-materials) for each destination. A skill invoked from GitHub can still use an existing repository guide.

- For an approved installation or replacement, copy the complete portable guide unchanged to the agreed contributor path. Preserve its [management metadata](#management-metadata), links and literal template examples. Skip template processing.
- Link the guide from `CONTRIBUTING.md` with the source release or commit. Tell agents in `AGENTS.md` when to read it.
- Treat adopted contributor guides as [managed repository materials](#repository-materials). After a requested refresh, verify both links and the recorded version.

## Versions

The Canon build stamps `metadata.version` in each skill's `SKILL.md` with the package version. Bundled guides, templates and references share that version. Keep their source files free of version stamps.

Only distribution copies intended for managed installation carry [management metadata](#management-metadata). Use the prepared package version for the baseline. The skill's `canon.portableGuides` declaration selects which bundled guides to export.

## Metadata

Keep the public namespace in `name`. Store the following fields under `metadata` in `SKILL.md`.

| Field      | Shared meaning                                                                                                          |
| ---------- | ----------------------------------------------------------------------------------------------------------------------- |
| `type`     | One job from the table above.                                                                                           |
| `org`      | Publisher, independent of the public namespace and the editorial owner.                                                 |
| `standard` | Primary governing standard's stable ID, when assigned.                                                                  |
| `owner`    | Domain responsible for maintaining the material, when assigned.                                                         |
| `tags`     | Unique topic IDs, starting with the standard ID when assigned. Select publisher and type by their own fields.           |
| `status`   | The skill's [editorial status](../guides/docs-guide-authoring.md#editorial-status), tracked independently of its guide. |
| `version`  | Canon package version for a distributed skill. See [Versions](#versions).                                               |
| `openclaw` | OpenClaw presentation, source and applicable runtime requirements.                                                      |

### Tags

An advisor inherits `standard`, `owner` and `tags` from its bundled primary guides. For a single guide, copy those fields. For several guides, require agreement on each of `standard` and `owner`, including whether it is present. Resolve disagreements before combining guides. Use the union of their tags, once each, with the standard ID first when assigned. Supporting guides and other resources contribute no metadata.

To select documentation advisors, filter on `type: advisor` and `standard: docs`. To find JavaScript across domains, filter on the `javascript` tag.

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Invocation.** Compare the Codex presentation template, Cloud Reader Format Probe and the OpenClaw discovery example. Which jobs should match an ordinary request, require an explicit request by purpose, or require a named invocation? Check installed visibility, selection and delegation separately. Hiding an advisor can remove Repo Review coverage. Invocation alone grants no write permission.
- **Adoption during renames.** Compare the previous advisor format with Guide adoption above. How should a renamed or split advisor discover an earlier contributor path without silently replacing local decisions or creating competing guides? Test both contributor links, nested targets, refusal and a requested refresh. Leave the old copy intact until the repository chooses a transition.
