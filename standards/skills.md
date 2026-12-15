---
id: skill
tags: [skill, discovery, adoption]
status: in-progress
---

# Skills

## Scope

This standard defines the behavior callers can expect from a skill and the metadata that authors, hosts, reviewers and validators use to identify it. See [Write a skill](../guides/skill-authoring.md) for authoring decisions and examples.

## Types

| Type        | What a caller can expect                                                   | Template                                         | Canon color     | OpenClaw emoji |
| ----------- | -------------------------------------------------------------------------- | ------------------------------------------------ | --------------- | -------------- |
| `advisor`   | Apply one guide to a specific kind of change.                              | [Advisor](../templates/skill-advisor.md.txt)     | Green `#00c88a` | 🦉             |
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

## Guide adoption

An advisor reads its bundled guide unless it offers adoption and the target repository already has a local guide. That local copy governs the work. People and agents can follow it through `CONTRIBUTING.md` or `AGENTS.md` without installing Canon.

Only an installed advisor with a built portable copy can seed or refresh a guide. A request to use a skill from GitHub can still use existing guidance. Never offer adoption during review or preview. Preserve local decisions during updates.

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
| `openclaw` | OpenClaw presentation, source and applicable runtime requirements.                                                      |
