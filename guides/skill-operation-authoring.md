---
standard: skill
owner: skill
tags: [skill, discovery]
status: needs-review
---

<!--
canon-template: guide.md.txt
canon-partials: []
-->

# Write an operation skill

**STANDARD:** [Skills](../standards/skills.md)

## Why

Write an operation skill when people repeatedly ask an agent to complete a task on their behalf. For example, Task Author uses a repository's issue form to open a GitHub issue, then checks what GitHub saved. If the issue was created but a field couldn't be set, the caller knows which part still needs attention.

## Steps

1. Check existing skills for the same trigger. Identify the target, [authoritative inputs](#authoritative-inputs), permissions and observable result for each mode.
2. Create the skill directory. Copy the complete [operation template](../templates/skill-operation.md.txt) to `SKILL.md`, the [README template](../templates/readme.md.txt) to `README.md` and the [Codex template](../templates/openai.yaml.txt) to `agents/openai.yaml`. Select only the `skill` body and follow the [README rules](./docs-readme.md#rules) for the shared sections. For updates, compare separate copies with the existing files and preserve local choices.
3. Evaluate each block between `{% if condition %}` and `{% endif %}` before filling values. Decide each repeated condition once across all three files. Keep matching contents, discard the others and delete the entire `if` and `endif` lines.
4. For each remaining `{% include part.md.txt %}`, read the partial relative to the original template in the same bundle or revision. Resolve its conditions and fills with the same decisions. Replace the entire line with the result. Stop on a missing or invalid file or a nested include.
5. Read each remaining `{% fill instruction %}` in full, including continuation lines. Replace the whole directive once using the named source, project settings or caller's request. Ask the requester about missing or ambiguous values. Preserve fixed text and build placeholders.
6. Match the README example and Codex prompt to a supported mode and its expected output. Update callers on a rename.
7. Add [artwork](#artwork) and [package the resources](./skill-packaging.md). Check which files the operation can seed or refresh.
8. Check each file’s `canon-template` against its source filename and `canon-partials` against the includes selected in order. [Verify the skill](#verification) and both companion files.

## Rules

- Extend an existing operation when only the mode or output changes. Split jobs with different triggers, permissions or recovery steps.
- Choose the [modes](../standards/skills.md#modes) the job needs. Keep the action independent of the [output format](../standards/skills.md#output). A JSON preview of a new issue must leave GitHub unchanged.
- Give each mode a way to verify the result and recover from failure. A caller should know what succeeded, what remains uncertain and which action is safe next.

### Authoritative inputs

Choose the source that a person would trust for each decision. For example, Task Author and a person filing an issue share the repository's form. Only the person needs a walkthrough of GitHub's interface. The operation can use a separate guide to format its reply.

### Repository materials

Declare each guide the operation distributes in the [build configuration](./skill-packaging.md#portable-guides). Decide separately whether it can seed missing files, adopt existing files or refresh [managed files](../standards/skills.md#repository-materials). Keep the instructions for [processing templates](../standards/skills.md#guided-template-processing) with the action that creates the files.

For example, Task Author can offer managed issue forms and a repository-owned `config.yml` starter. If setup is declined and the repository permits intake without a form, use a bundled form to draft the issue without changing the repository. A custom local form still governs when it applies.

### Identity and discovery

- Start the description with the action, target and distinguishing trigger. Check the collection for competing triggers, contradictory instructions, missing handoffs and obsolete callers.
- Keep always-on constraints in repository instructions. Use a template alone when someone only needs to fill in a file.
- Use lowercase words separated by hyphens. Keep the namespace in the public name, standalone folder and Codex prompt. Omit it from the folder inside a plugin.
- When migrating, move a legacy publisher from `owner` to `org`. Recheck the scope if several standards seem to govern the job. Check tag consumers before removing legacy tags.
- Choose the skill's [editorial status](./docs-guide-authoring.md#editorial-status) independently of its guides. Assign [metadata](../standards/skills.md#metadata) for the operation's own job. Using a guide to format output doesn't add its tags.
- Include a remote prompt only when the agent can work from source.

### Artwork

Canon's [operation branding](../standards/skills.md#types) is 🤖 `#db2777`. Set `metadata.openclaw.emoji` in `SKILL.md` and `interface.brand_color` in `agents/openai.yaml` to match. Use the Codex template's skill-relative icon paths. Preserve other projects' branding and host settings.

In Canon, create relative symlinks from `assets/icon-small.svg` and `assets/icon-large.png` inside the skill to the repository's `assets/composer-operation.svg` and `assets/icon-large.png`.

## Examples

A read-only operation can summarize a GitHub issue without changing it. Use the following layout with the shared `render` import and `export default { copy: [], render };` in `build.config.js`.

```text
skills/issue-summary/
├── README.md
├── SKILL.md
├── build.config.js
├── agents/
│   └── openai.yaml
└── assets/
    ├── icon-small.svg
    └── icon-large.png
```

### SKILL.md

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

Return a short text summary in chat.

### Summary

Lead with the current scope. Cite the source of each decision and list remaining blockers and any gaps in coverage.
```

### agents/openai.yaml

Use the skill's actual source URL and matching project artwork.

```yaml
interface:
  display_name: 'Issue Summary'
  short_description: 'Summarize a GitHub issue and its blockers.'
  icon_small: './assets/icon-small.svg'
  icon_large: './assets/icon-large.png'
  brand_color: '#db2777'
  default_prompt: 'Use $tanaab-issue-summary to summarize this GitHub issue.'
```

### README.md

This excerpt shows **Usage** for a skill with one mode.

````markdown
## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw.
Give the agent read access to the issue and its comments. Paste the issue URL after the prompt.

```text
# show the latest decision, its source and any blockers without editing the issue
Use $tanaab-issue-summary to summarize this GitHub issue.
```
````

## Violations

> Help with GitHub.

This description could trigger for almost any repository task.

**Corrected:**

> Summarize the current scope and blockers of one GitHub issue.

## Verification

- Compare `SKILL.md`, `README.md` and `agents/openai.yaml` with **Rules** and the three templates in **Steps**. Check the applicable conditions, included content, fixed text and filled values. Confirm the README and Codex prompts use the public name and request a supported mode.
- In a test workspace, try the README request and confirm the host selects the right skill.
- Match the folder to the public name. Follow local links and confirm both images exist. For Canon, [verify the packaged resources](./skill-packaging.md#verification).
- Try a nearby task as well. The example should summarize the issue without changing it. A request to file a bug belongs to an issue author. For operations that write, simulate a partial success and check that recovery skips completed work.
- For batches, try a duplicate and a failure halfway through. For work that pauses, change an input before resuming. Confirm the operation catches the change and avoids repeating completed work.
- Try each output format against the same evidence. Check cards against their guide and parse JSON against its schema. Confirm that switching formats never changes the action or turns a preview into a write.
- When applicable, test a custom repository file, a missing file with setup declined and an unreadable file. Try accepting and declining a proposed replacement of a matching file without management metadata. Try a requested refresh with compatible local edits and then a conflict. Confirm starters stay untouched.

For the optional structural check, set `target` from the project root, for example, `target="$PWD/skills/example"`. Then run the command from the directory containing this guide. For a different publisher or layout, pass the project settings explicitly, for example `--org pirog --namespace piro --container codex-plugin`.

```sh
# should validate the skill files and local links
bun ../scripts/validate-skill.js --skill-dir "$target"
```

Expect `status: ok`. Correct errors and rerun the check. Assess warnings separately. If the checker is unavailable, use the comparisons above and report the skipped check.

## Related material

- [Skill reader formats](../references/skill-reader-formats.md) lists the file types tested in Codex Cloud.
