---
standard: skill
owner: skill
tags: [skill, discovery]
status: needs-review
---

# Write an operation skill

**STANDARD:** [Skills](../standards/skills.md)

## Why

Write an operation when someone regularly asks an agent to deliver a specific result for a target. Naming the target and the evidence of success helps the caller tell what happened, especially when only part of a request succeeded.

## Before you start

Identify the target, its authoritative inputs and the result the caller can verify. List the permissions each action needs.

Check existing skills for the same trigger. Extend an existing skill when only the mode or output changes. Split jobs with different triggers, permissions or recovery steps.

## Steps

1. Create the skill directory. Copy the [operation template](../templates/skill-operation.md.txt) to `SKILL.md`, the [README template](../templates/skill-readme.md.txt) to `README.md` and the [Codex template](../templates/openai.yaml.txt) to `agents/openai.yaml`. For updates, compare complete copies with the existing files and preserve local choices.
2. Decide each `{% if condition %}` once across all three files. Keep matching blocks through their `{% endif %}`, discard the others and remove all conditional markers.
3. Read each remaining `{% fill instruction %}` in full and replace it once. Use the project settings and the caller's request. Ask the requester about missing or ambiguous values. Preserve fixed text and build placeholders.
4. Fill in **Modes**, **Target and inputs**, **Workflow** and **Verification**. Describe any optional repository setup separately in **Setup**.
5. Match the README and Codex prompt to a supported mode. Add artwork and resources. In Canon, add the [build configuration](#packaging). Update callers on a rename.
6. Check the finished Markdown and YAML and [verify the skill](#verification).

## Rules

- Give each mode a target, effect and observable result. Use `write` for creating or updating, `review` for read-only findings and `normalize` for checking, correcting and verifying. Use a specific verb such as `publish` when it makes the effect clearer.
- Prefer the target's native inputs. For example, read a repository's issue forms before drafting issues. If the operation processes templates directly, put their selection, copying, conditions, fills and checks in **Workflow**.
- Check authorization before making changes. Identify which modes support `preview` and show their proposed effects without writing. Offer setup separately and preserve existing repository choices.
- After a write, read back the saved result. On partial failure, report what succeeded and what remains. Inspect the target again before retrying so a retry cannot create a duplicate.

### Identity and discovery

- Start the description with the action, target and distinguishing trigger. Check the collection for competing triggers, contradictory instructions, missing handoffs and obsolete callers.
- Keep always-on constraints in repository instructions. Use a template alone when someone only needs to fill in a file.
- Use lowercase words separated by hyphens. Keep the namespace in the public name, standalone folder and Codex prompt. Omit it from the folder inside a plugin.
- When migrating, move a legacy publisher from `owner` to `org`. Recheck the scope if several standards seem to govern the job. Check tag consumers before removing legacy tags.
- Choose the skill's [editorial status](./docs-guide-authoring.md#editorial-status) independently of its guides. Preserve project branding and custom host settings. Canon uses 🤖 `#db2777` for this type.
- Include a remote prompt only when the agent can work from source.

### Packaging

- In Canon, link `assets/composer-operation.svg` and `assets/icon-large.png` from the repository to `assets/icon-small.svg` and `assets/icon-large.png` inside the skill.
- Add directories only as needed. Put instructions in `guides/`, worked examples in `examples/`, lookup material in `references/` and files to copy in `templates/`. Name other skills by their public catalog name.
- Mirror relative links inside the skill, including links from supporting guides. Track both ends of each relative symlink. Keep guided template filenames intact. A directory link must resolve inside the skill. Link required files individually.
- Canon's `cloud.config.js` selects tracked `skills/*/SKILL.md` files. Put `build.config.js` beside each one. Use `copy: []` for local files and links. Use `copy` for additional repository files. Keep shared copy patterns until their readers migrate.
- Reserve scripts for repeatable computation or precise sequences of effects. Use `lib/` for orchestration, `utils/` for helpers and `test/` for tests. Keep private commands in the skill’s `scripts/`. For a command shared with a guide, mirror the script from Canon’s root `scripts/` with a relative symlink. List runnable scripts in `entrypoints` and keep the template's `<!-- packaged-execution -->` marker for those commands.
- Codex Tools bundles commands from their source paths before replacing symlinks and applying `render`. In Canon, add `import render from '../../lib/skill-render.js';` to `build.config.js` and include `render` in the default export. This stamps `metadata.version` in `SKILL.md` with the prepared package version.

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
  version: '{{ canon_version }}'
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

1. Read the issue and its comments with the caller's access. Leave GitHub unchanged.
2. Summarize the request, latest decision and unresolved blockers. Cite the source of each decision.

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

````markdown
# Issue Summary

Summarize one GitHub issue and its blockers without editing it. The agent needs
read access to the issue and its comments.

## Usage

In Codex or OpenClaw, paste the issue URL after this request.

```text
Use $tanaab-issue-summary to summarize this issue.
```

Expect the latest decision, its source and any unresolved blockers.

See [supported modes](./SKILL.md#modes).
````

## Violations

> Help with GitHub.

This description could trigger for almost any repository task.

**Corrected:**

> Summarize the current scope and blockers of one GitHub issue.

## Verification

- Compare `SKILL.md`, `README.md` and `agents/openai.yaml` with **Rules** and the three templates in **Steps**. Check the applicable conditions, fixed text and filled values. Confirm the README and Codex prompts use the public name and request a supported mode.
- In a test workspace, try the README request and confirm the host selects the right skill.
- Match the folder to the public name. Follow local links and confirm both images exist. For a packaged skill, compare files with their sources outside the checkout, allowing for declared build changes.
- Try a nearby task as well. The example should summarize the issue without changing it. A request to file a bug belongs to an issue author. For operations that write, simulate a partial success and check that recovery skips completed work.
- Before changing a tool recommendation, check the upstream evidence and the cost of switching.

For an optional structural check with Bun, set `guide_root` to the directory containing this guide's `guides/` folder and `target` to the absolute path of the skill to check. Run this from the target project. For a different publisher or layout, pass the project settings explicitly, for example `--org pirog --namespace piro --container codex-plugin`.

```sh
# should validate the skill files and local links
bun "$guide_root/scripts/validate-skill.js" --skill-dir "$target"
```

Expect `status: ok`. Correct errors and rerun the check. Assess warnings separately. If the checker is unavailable, use the comparisons above and report the skipped check.

## Related material

- [Skill reader formats](../references/skill-reader-formats.md) lists the file types tested in Codex Cloud.
- [Codex Tools configuration](https://github.com/tanaabased/codex-tools/blob/main/CONFIG.md#buildconfigjs) describes build options and value functions.
