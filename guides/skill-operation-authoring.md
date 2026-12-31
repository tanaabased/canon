---
standard: skill
owner: skill
tags: [skill, discovery]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write an operation skill

**STANDARD:** [Skills](../standards/skills.md)

## Why

Write an operation skill when people repeatedly ask an agent to complete a task on their behalf. For example, Task Author uses a repository's issue form to open a GitHub issue, then checks what GitHub saved. If the issue was created but a field couldn't be set, the caller knows which part still needs attention.

## Steps

1. Check existing skills for the same trigger. Identify the target, [authoritative inputs](#authoritative-inputs), permissions and observable result for each mode.
2. Create the skill directory. Use the [operation template](../templates/skill-operation.md.mtpl.txt) for `SKILL.md`, the [README template](../templates/readme.md.mtpl.txt) for `README.md` and the [Codex template](../templates/openai.yaml.mtpl.txt) for `agents/openai.yaml`. Select only the `skill` README layout and follow the [README rules](./docs-readme.md#rules). Follow each template’s instructions using the project settings and the caller’s request.

### Finish the skill

1. Match the README example and Codex prompt to a supported mode and its expected output. Update callers on a rename.
2. Add [artwork](#artwork). For plugin distribution, check the [inventory](#inventory) and [package the resources](./skill-packaging.md). Check which files the operation can seed or refresh.
3. [Verify the skill](#verification) and both companion files.

## Inventory

Destinations are relative to the directory containing the target `SKILL.md`. Reuse an existing configuration that meets the plugin’s build requirements.

| Destination       | Template                                                 | When needed                                                                       | Ownership |
| ----------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------- | --------- |
| `build.config.js` | [build.config.js](../templates/build.config.js.mtpl.txt) | Required when distributing the skill in a plugin that uses Canon’s build process. | `starter` |

## Rules

- Keep modes for the same outcome together, even when they need different permissions. For example, reviewing, drafting and publishing one release belong together. Split independent outcomes when combining them makes authorization or recovery harder.
- Choose the modes the job needs. Keep [the action independent of the output format](../standards/skills.md#behavior). A JSON preview of a new issue must leave GitHub unchanged.
- Give each mode a way to verify the result and recover from failure. A caller should know what succeeded, what remains uncertain and which action is safe next.

### Authoritative inputs

Choose the source that a person would trust for each decision. For example, Task Author and a person filing an issue share the repository's form. Only the person needs a walkthrough of GitHub's interface. The operation can use a separate guide to format its reply.

### Repository materials

An operation can offer several guides for adoption. Declare each guide it distributes in the [build configuration](./skill-packaging.md#portable-guides). Decide separately whether it can seed missing files, adopt existing files or refresh [managed files](../standards/skills.md#repository-materials). Use the governing guide’s **Inventory** for supporting files. If the operation owns setup, put the inventory in **Seed materials** instead. Keep access to a local input independent of permission to change it.

Distinguish a required setup offer from a prerequisite. For example, Task Author checks all managed forms and offers missing ones, but filing an issue never requires accepting setup.

### Identity and discovery

- [Choose automatic or explicit invocation](./skill-authoring.md#discovery). Check neighboring skills for competing triggers, contradictory instructions, missing handoffs and obsolete callers.
- Keep always-on constraints in repository instructions. Use a template alone when someone only needs to fill in a file.
- Use lowercase words separated by hyphens. Keep the namespace in the public name, standalone folder and Codex prompt. Omit it from the folder inside a plugin or agent workspace.
- Choose the skill's [editorial status](./docs-guide-authoring.md#editorial-status) independently of its guides. Assign [metadata](../standards/skills.md#metadata) for the operation's own job. Using a guide to format output doesn't add its tags.
- Include a remote prompt only when the agent can work from source.

### Artwork

Canon's [operation branding](../standards/skills.md#types) is 🤖 `#db2777`. Set `metadata.openclaw.emoji` in `SKILL.md` and `interface.brand_color` in `agents/openai.yaml` to match. Use the Codex template's skill-relative icon paths. Preserve other projects' branding and host settings.

In Canon, create relative symlinks from `assets/icon-small.svg` and `assets/icon-large.png` inside the skill to the repository's `assets/composer-operation.svg` and `assets/icon-large.png`.

## Examples

This read-only `SKILL.md` shows how to handle an incomplete discussion. Use your skill’s actual homepage and match the README and Codex prompt to its `summarize` mode.

```markdown
---
name: tanaab-issue-summary
description: Summarize the current scope and blockers of one GitHub issue.
license: MIT
metadata:
  type: operation
  org: tanaab
  standard: work
  owner: work
  tags: [work, issues]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🤖'
    homepage: https://example.org/skills/issue-summary
---

<!--
model-template: skill-operation.md.mtpl.txt
model-template-partials: [skill-packaged-execution.md.mtpl.txt, skill-output.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Issue Summary

## Modes

| Mode        | Effect                                            | Instructions          |
| ----------- | ------------------------------------------------- | --------------------- |
| `summarize` | Report the issue and blockers without editing it. | [Workflow](#workflow) |

## Target and inputs

Use one issue URL and the conversation visible to the caller.

## Workflow

### Read the discussion

Read the issue and its comments with the caller's access. Use the latest confirmed decision when it supersedes an earlier proposal.

### Execute the requested mode

Summarize the request, latest decision and unresolved blockers. Leave GitHub unchanged.

## Verification

Check each claim against the issue or a specific comment.

## Failure handling

If the issue is inaccessible, ask for its text. If only part of the discussion is available, identify the gap and leave unsupported conclusions open.

## Output

<!-- model-template-partial: skill-output.md.mtpl.txt -->

Return a short summary in chat.

### Summary

Lead with scope. Cite each decision and list blockers and missing evidence.

<!-- /model-template-partial -->
```

## Violations

> Help with GitHub.

This description could trigger for almost any repository task.

**Corrected:**

> Summarize the current scope and blockers of one GitHub issue.

## Verification

- Run the [common skill checks](./skill-authoring.md#verification) for the files, prompts, discovery and packaging.
- Try a nearby request. Issue Summary should summarize an issue without editing it and leave filing bugs to an issue author.
- Simulate a partial write, a duplicate and a mid-batch failure where applicable. Change an input during a pause. Verify that resume catches the change and recovery skips completed or uncertain writes.
- Compare formats against the same evidence. Check cards against their guide and JSON against its schema. Switching formats must preserve the action and keep previews read-only.
- For setup, try a custom file, a missing file with setup declined and an unreadable file. Accept and decline replacement of an unmanaged match in separate trials.
- Refresh a managed file with compatible edits, then with a conflict. Confirm starters stay untouched. Test supported starter edits separately and preserve local settings.

For an optional structural check, set `target` to the skill's absolute path (e.g. `target="$PWD/skills/example"` from the project root). Run the checker from this guide’s directory.

```sh
# should validate the skill files and local links
bun ../scripts/validate-skill.js --skill-dir "$target"
```

## Related material

- To check which resource formats the Codex Cloud reader can open, see [Skill reader formats](../references/skill-reader-formats.md).
