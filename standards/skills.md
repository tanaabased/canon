---
id: skill
tags: [skill, discovery, adoption, templating, portability]
status: complete
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Skills

## Scope

This is how we design, use and distribute skills at Tanaab.

- **Design.** Choose a [type](#types) and [decide what belongs together](#design).
- **Behavior.** Know [what a skill can change](#behavior) and [who maintains the files it installs](#repository-materials).
- **Discovery.** Identify skills across hosts by their [metadata](#metadata).

These decisions govern Canon skills, their templates, validators and host integrations.

## Types

<!-- canon-section: inventory -->

Use [Choose a skill type](../guides/skill-authoring.md) or [`$tanaab-skill-advisor`](../skills/skill-advisor/README.md) to pick one of these four types. Add new types here before using them. Each type sets Canon’s composer icon, Codex color and OpenClaw emoji. Preserve other publishers’ branding.

| Type        | Use                                                         | Codex color     | OpenClaw | Guide                                                                                |
| ----------- | ----------------------------------------------------------- | --------------- | -------- | ------------------------------------------------------------------------------------ |
| `advisor`   | Apply a guide to one kind of change.                        | Green `#00c88a` | 🦉       | <ul><li>[Write an advisor skill](../guides/skill-advisor-authoring.md)</li></ul>     |
| `generic`   | Handle a reusable job outside the other types.              | Slate `#748a81` | 🧩       | <ul><li>[Write a generic skill](../guides/skill-generic-authoring.md)</li></ul>      |
| `operation` | Deliver a specific result for a target.                     | Pink `#db2777`  | 🤖       | <ul><li>[Write an operation skill](../guides/skill-operation-authoring.md)</li></ul> |
| `review`    | Investigate a question or combine findings across concerns. | Amber `#ffb000` | 🔎       | <ul><li>[Write a review skill](../guides/skill-review-authoring.md)</li></ul>        |

## Design

<!-- canon-section: rules -->

- **Give each skill one job.** Keep advisors narrow. An operation can combine modes with different permissions when they deliver one outcome. Split independently useful jobs when combining them complicates discovery, authorization or recovery.
- **Make the trigger clear.** The `name` in `SKILL.md` must distinguish the job from its closest alternative even when the host omits descriptions. Lead the short `description` with the action and target.
- **Earn a place in the catalog.** Allow automatic selection when an ordinary request clearly calls for the skill. Require explicit invocation for specialized diagnostics or work a caller should deliberately opt into. Judge by the trigger, regardless of type or frequency.
- **Make the guide sufficient.** For each kind of target, an advisor uses the same primary guide across modes. A person can complete and verify the work with that guide and its resources alone.
- **Prefer instructions to code.** Leave judgment to the model. Use existing tools first. Add scripts only when correctness depends on deterministic computation or a precise sequence of effects.
- **Ship self-contained skills.** We use [`@tanaab/codex-tools`](https://github.com/tanaabased/codex-tools) to package and verify Canon skills. Bundle only what the skill needs, with no symlinks. Each supported host’s native reader must be able to open every required instruction and resource inside the installed skill.

## Behavior

<!-- canon-section: rules -->

- **Honor the request.** Say what each mode can change. If a mode is unsupported, say so and never substitute a write. Loading a skill grants [no permissions](./security.md#access). Output format changes neither permissions nor effects.
- **Keep review and preview read-only.** Review reports findings. Preview shows proposed changes and side effects. Normalization starts with review, applies only authorized corrections and verifies the result.
- **Make findings actionable.** Give evidence, impact and a correction. Count a shared cause once, name every affected target and separate optional improvements from violations.

## Repository materials

<!-- canon-section: rules -->

- **Respect local decisions.** Local files govern the work. Advisors that support adoption use the nearest applicable contributor guide, falling back to the bundled guide. Reading a guide never requires installing it.
- **Ask before installing.** Offer guide adoption separately from setup. Get approval for setup and explicit approval for each unmanaged file you replace.

Required and optional files can have either ownership policy. A template marker alone never makes a file managed.

| Ownership | Update policy                                                                       |
| --------- | ----------------------------------------------------------------------------------- |
| `managed` | Track a Canon baseline. Update only on request and preserve compatible local edits. |
| `starter` | The repository takes over after setup. Exclude the file from managed updates.       |

## Metadata

<!-- canon-section: inventory -->

Keep the public namespace in `name`. These shared fields belong under `metadata` in `SKILL.md`. Advisors inherit `standard`, `owner` and `tags` only from bundled primary guides.

| Field      | Meaning                                                                                                  |
| ---------- | -------------------------------------------------------------------------------------------------------- |
| `openclaw` | OpenClaw presentation, source and runtime requirements.                                                  |
| `org`      | Publisher, independent of namespace and editorial owner.                                                 |
| `owner`    | Domain responsible for maintenance, when assigned.                                                       |
| `standard` | Governing standard’s stable ID, when assigned.                                                           |
| `status`   | Editorial status independent of the guide’s status.                                                      |
| `tags`     | Unique topics grouping related tasks, standard ID first when assigned. Keep publisher and type separate. |
| `type`     | One of the [skill types](#types).                                                                        |
| `version`  | Canon package version shared with bundled resources.                                                     |
