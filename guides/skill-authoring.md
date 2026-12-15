---
standard: skill
owner: skill
tags: [skill, discovery, adoption]
status: needs-review
version: null
---

# Write a skill

**STANDARD:** [Skills](https://github.com/tanaabased/canon/blob/main/standards/skills.md)

## Why

A skill gives an agent a repeatable way to do a job. A specific description helps the agent pick it when someone asks for that work.

## Applies to

Use this guide for new and existing skills. Include their companion files, linked resources and any callers affected by a rename.

## Steps

Choose the template for the job the agent will do.

| Template                                                                                  | Choose it when the agent should                                         | Canon defaults |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | -------------- |
| [`advisor`](https://github.com/tanaabased/canon/blob/main/templates/skill-advisor.md)     | Apply one guide to writing, reviewing and correcting an artifact.       | 🦉 `#00c88a`   |
| [`operation`](https://github.com/tanaabased/canon/blob/main/templates/skill-operation.md) | Deliver a result such as filing or summarizing an issue.                | 🤖 `#db2777`   |
| [`review`](https://github.com/tanaabased/canon/blob/main/templates/skill-review.md)       | Combine several advisors or investigate a question with its own method. | 🔎 `#ffb000`   |
| [`generic`](https://github.com/tanaabased/canon/blob/main/templates/skill-generic.md)     | Do a job that falls outside those three types.                          | 🧩 `#748a81`   |

1. Create the skill directory. Copy the selected template to `SKILL.md`, the [README template](https://github.com/tanaabased/canon/blob/main/templates/skill-readme.md) to `README.md` and the [Codex template](https://github.com/tanaabased/canon/blob/main/templates/openai.yaml) to `agents/openai.yaml`. For existing files, compare against the templates and preserve local choices.
2. Follow the comments in each copy. Fill in the placeholders, remove unused optional sections and author notes, and preserve fixed text and build markers.
3. Add the artwork and resources the skill uses. For an advisor, link the full guide at `./guides/<subject>.md` from **Workflow**. Follow the template's instructions for optional adoption.
4. Check the README example against the supported modes. Update callers if you renamed the skill.

## Rules

- Extend an existing skill when only the mode or output changes. Split jobs with different triggers, permissions or recovery steps.
- When reviewing a collection, look for competing triggers, conflicting ownership, contradictory instructions, missing handoffs and obsolete callers.
- Keep always-on constraints in repository instructions. Use a template alone when someone only needs to fill in a file.
- Start with **Modes**. List only supported modes, their effects and links to instructions. Use `write` for creating or updating, `review` for read-only findings and `normalize` for reviewing, applying authorized corrections and verifying the result. Describe what `preview` shows without writing.
- Give callers a `README.md` with a concrete request, the expected result and any changes the skill can make. Link to the modes in `SKILL.md`. Include a remote prompt only when the agent can follow the instructions from source.
- Follow the selected template's instructions about required sections, optional behavior and fixed text. Keep the criteria for judging an artifact in its guide.
- Use the target's native inputs when available. For example, a skill filing issues can read the repository's issue forms. Explain how to verify a write before retrying it.

### Identity and discovery

- Start the description with the action, target and distinguishing trigger. Keep the same public name in the Codex prompt. Honor the project's namespace and branding.
- Put the publisher in `metadata.org`. Use `standard` for the governing domain ID and `owner` for the maintaining domain. Omit unassigned fields. Start `tags` with the standard ID when assigned, then add relevant topics once. Inherit the advisor guide's topics. Check the scope if several standards appear to govern one job.
- Set the skill's own `status` to `todo`, `in-progress`, `needs-review` or `complete`. A reviewed guide can still have an unfinished wrapper.
- Set the OpenClaw emoji and HTTPS source URL in front matter. Preserve custom host fields. Add OS or dependency requirements only when the whole skill needs them. In Codex, set `policy.allow_implicit_invocation: false` for explicit use only. Declare required tools with their type and value.

### Organization

- Add directories only as needed. Use `guides/` for task instructions, `examples/` for additional worked examples, `references/` for lookup material and `templates/` for files to copy.
- Use the full public name for standalone folders. Inside a plugin, omit the namespace from the folder. Keep it in the public name. Use lowercase words separated by hyphens. End advisor names in `-advisor`.
- Use project artwork. In Canon, link the repository's `assets/composer-<type>.svg` and `assets/icon-large.png` to the small and large icon paths shown in [Examples](#examples).
- Link shared files by relative symlink when packaging materializes them. Use skill-local paths. For a reader that can't open YAML, link the exact input as `templates/bug.yml.txt`. Drop only the final `.txt` when copying it. Compare the packaged bytes with the original.
- Reserve scripts for repeatable computation or precise sequences of effects. Bundle dependencies. Use `lib/` for orchestration, `utils/` for helpers and `test/` for tests. Name other skills by their public catalog name.

## Examples

A read-only operation can summarize a GitHub issue without changing it. This is the entire directory for that example.

```text
skills/issue-summary/
├── README.md
├── SKILL.md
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

Read the issue and its comments. Summarize the request, latest decision and
unresolved blockers. Cite the source of each decision. Leave GitHub unchanged.

## Verification

Check each claim against the linked issue. Identify any inaccessible comments.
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

```markdown
# Issue Summary

Summarize one GitHub issue and its blockers without editing it. The agent needs
read access to the issue and its comments.

## Usage

In Codex or OpenClaw, paste the issue URL after this request.

> Use $tanaab-issue-summary to summarize this issue.

Expect the latest decision, its source and any unresolved blockers.

See [supported modes](./SKILL.md#modes).
```

## Verification

- Match the folder, public name and prompts. Follow each local link and confirm both images exist.
- Try the README request and a nearby task. The example should summarize the issue without changing it. A request to file a bug belongs to an issue author.
- For a skill that recommends tools, check upstream evidence and migration cost before changing a recommendation.

With Bun and Canon available, run the optional structural check from Canon's root. Replace the target with the skill directory. For a custom publisher and namespace, pass the project’s settings explicitly, for example `--org pirog --namespace piro`.

```bash
# should validate the skill files and local links
bun skills/skill-advisor/scripts/validate-skill.js --skill-dir skills/skill-advisor --container codex-plugin
```

For packaged skills, check the extracted files outside the source tree. A structural check alone cannot establish that the host selects the right skill.

## Violations

“Help with GitHub” could trigger for almost any repository task. “Summarize the current scope and blockers of one GitHub issue” gives callers a specific reason to select this operation. If it also posts comments, disclose that effect and require authorization before posting.

## Related material

- [Reader format observations](https://github.com/tanaabased/canon/blob/main/references/skill-reader-formats.md)
