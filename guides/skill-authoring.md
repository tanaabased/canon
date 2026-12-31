---
standard: skill
owner: skill
tags: [skill, discovery, adoption]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Choose a skill type

**STANDARD:** [Skills](../standards/skills.md)

## Why

A skill saves you from explaining the same job to an agent every time. Choose the type by what callers expect the skill to do, then follow that guide for the skill and its companion files.

## Rules

| Type ID        | Guide                                                      | Template                                             | Choose it when the agent should                                                         |
| -------------- | ---------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 🦉 `advisor`   | [Write an advisor skill](./skill-advisor-authoring.md)     | [SKILL.md](../templates/skill-advisor.md.mtpl.txt)   | Apply a guide to writing, reviewing or correcting one kind of artifact.                 |
| 🤖 `operation` | [Write an operation skill](./skill-operation-authoring.md) | [SKILL.md](../templates/skill-operation.md.mtpl.txt) | Deliver a specific result for a target, such as filing or summarizing an issue.         |
| 🔎 `review`    | [Write a review skill](./skill-review-authoring.md)        | [SKILL.md](../templates/skill-review.md.mtpl.txt)    | Investigate a question with its own method or combine findings across several concerns. |
| 🧩 `generic`   | [Write a generic skill](./skill-generic-authoring.md)      | [SKILL.md](../templates/skill-generic.md.mtpl.txt)   | Provide another reusable behavior, such as adopting a voice during a conversation.      |

### Discovery

Read the `name` in `SKILL.md` alongside neighboring IDs. Can you tell which one to use without opening either file? For example, `tanaab-template-advisor` helps edit a template and `tanaab-render-model-template` uses one to produce a file.

[Codex CLI](https://learn.chatgpt.com/docs/build-skills#skill-descriptions-in-codex-cli) shows the model names and paths by default. The `display_name` in `agents/openai.yaml` is for people. [OpenClaw](https://docs.openclaw.ai/tools/skills) also shows the model the `description` when space allows. Aim for one line under 160 characters. Lead with the action and target, then add only what helps distinguish a close match.

Allow automatic selection when the request clearly identifies the job. For example, “review this project” can select a project review. A question about file formats should never launch a Cloud reader probe.

For an explicit-only skill, set the flag for each supported host. For automatic selection, use the defaults.

- [Codex](https://learn.chatgpt.com/docs/build-skills) uses `policy.allow_implicit_invocation: false` in `agents/openai.yaml`. Call the skill with `$skill-name`.
- [OpenClaw](https://docs.openclaw.ai/tools/skills) uses top-level `disable-model-invocation: true` in `SKILL.md`. Leave `user-invocable` at its default of `true` for manual use.

### Collections

Try a real request for each job the collection promises. Can you tell which skill owns it from the names alone? Check descriptions and handoffs for gaps or competing claims. Shared steps alone are a poor reason to merge skills. Keep separate jobs discoverable and preserve their permissions and results.

Include **Related skills** only when another skill owns a useful follow-up. Lead each bullet with the task and name the public skill that handles it. For example, “To document a Vue component, use `$tanaab-vitepress-docs-advisor`.” Keep required guidance in the workflow. Skip duplicate pointers and skills that simply share a topic.

### Implementation

Start with instructions and existing tools. Add a script only for a computation or sequence of effects that must be exact.

Open `SKILL.md` with the type template’s **Modes** table. Include the required modes, describe each mode’s effect and link to its instructions. Identify which modes support `preview`. Document the same modes in `README.md` and configure Codex presentation in `agents/openai.yaml`.

## Examples

To check a changelog entry against its guide, use the `review` mode of the changelog advisor. Checking whether the changelog, release notes and published package agree calls for a `review`. Publishing the release is an `operation`.

Use `$tanaab-project-review` to combine advisors across a repository and `$tanaab-standards-review` to check Canon materials against their governing and global standards.

## Verification

For every skill type, use the selected guide's **Rules** and templates to check `SKILL.md`, `README.md` and `agents/openai.yaml`. Check conditional sections, includes, fixed text and filled values.

- Match the folder to the public name, omitting the namespace inside a plugin or agent workspace. Follow local links and check both images.
- Check that the README and Codex prompts name the skill and request a supported mode. Try a named request in a test workspace.
- With the usual plugins loaded, check that the host still lists the intended skills. In fresh chats, try an ordinary request without the skill name, one for its closest alternative and one that needs neither. Verify which skill actually loads. An explicit-only skill should stay out of all three.
- If a clear request repeatedly selects the wrong skill, check the ID first on hosts that omit descriptions. If the request itself could mean two different jobs, clarify the intended outcome before acting. A vague request alone is a poor reason to rename a skill.
- For Canon plugin builds, [verify the packaged resources](./skill-packaging.md#verification), including the renderer and entrypoints.

The validator recognizes an agent workspace by `.agent-system/agent.yaml`. For example, keep `emori-voice` in `skills/voice/` and pass `--namespace emori`. Use `--container agent-workspace` when checking a copy outside the workspace. A plugin manifest at the same level takes precedence.

For other publishers or layouts, pass explicit options to the selected guide’s validator command, for example `--org pirog --namespace piro --container codex-plugin`. Expect `status: ok`. Correct errors and rerun the check. Assess warnings separately. If the checker is unavailable, use the manual checks and report the skipped command.

## Related material

- To design a reusable starter for files the skill produces, see [Write a model template](https://github.com/tanaabased/canon/blob/main/guides/docs-template-authoring.md).
