---
standard: skill
owner: skill
tags: [skill, discovery]
status: needs-review
---

<!--
canon-template: guide.md.txt
canon-partials: [template-processing.md.txt]
-->

# Write a generic skill

**STANDARD:** [Skills](../standards/skills.md)

## Why

Write a generic skill when an agent needs a repeatable behavior that falls outside artifact guidance, target operations and investigations. For example, a voice skill can keep a conversation consistent across many different tasks.

## Before you start

Name the behavior, when it starts and when it stops. For a voice skill, collect examples approved for the intended audience.

Check existing skills for the same trigger. Extend an existing skill when only the mode or output changes. Split jobs with different triggers, permissions or recovery steps.

## Steps

1. Create the skill directory. Use the [generic template](../templates/skill-generic.md.txt) for `SKILL.md`, the [README template](../templates/readme.md.txt) for `README.md` and the [Codex template](../templates/openai.yaml.txt) for `agents/openai.yaml`. Select only the `skill` README layout and follow the [README rules](./docs-readme.md#rules). Use the project settings and caller’s request to fill the files.
2. Include **Verification** when the result can be checked. Describe how the caller can recognize when the workflow ends.

### Process the templates

1. Copy each selected template in full. Drop the final `.txt` and use the specified destination. For updates, compare a separate copy with the existing file and preserve local decisions. If a file has no directives, keep the copy unchanged and go to step 6 for that file.
2. Decide only which `include` lines apply. Read the selected partials relative to the original template in the same bundle or revision. Skip excluded includes. Stop for that file if a selected partial is missing, unreadable, invalid or includes another file.
3. Apply each partial’s leading `parent [name]` instructions to the matching `fill [name]` or `if [name]` in the parent, even if it appears earlier. Keep other defaults. Stop for that file if a target is missing, ambiguous or set by two selected partials. Remove the instructions and target names. Replace each selected include line with the partial body.
4. Decide each remaining `if` once. Reuse the same decisions across related files. Remove excluded blocks and the entire `if` and `endif` lines.
5. Read each remaining `fill` in full, including continuation lines. Replace it once using the named source. Ask about missing or ambiguous required values. Preserve fixed text, literal examples and other tools’ placeholders.
6. Check the result in its native format. If it has a template marker, verify that `canon-template` names the source file and `canon-partials` lists the selected includes in order, or `[]` when none apply.

### Finish the skill

1. Check that **Modes** and **Workflow** cover the same requests.
2. Match the README and Codex prompt to a supported mode. Add artwork and resources. In Canon, add the [build configuration](./skill-packaging.md). Update callers on a rename.
3. [Verify the skill](#verification) and both companion files.

## Rules

- Give the behavior a specific trigger and a clear limit. A voice request can change how a reply sounds without changing facts, permissions or the task itself.
- Describe the effect of each mode and link it to its instructions. In **Workflow**, name the inputs, actions, limits and what the caller receives. If a mode supports `preview`, say what it shows without writing.
- Use a more specific type when the job has a target to act on, an artifact guide to apply or a review question to investigate. Keep unrelated behaviors separate.

### Identity and discovery

- Start the description with the action, target and distinguishing trigger. Check the collection for competing triggers, contradictory instructions, missing handoffs and obsolete callers.
- Keep always-on constraints in repository instructions. Use a template alone when someone only needs to fill in a file.
- Use lowercase words separated by hyphens. Keep the namespace in the public name, standalone folder and Codex prompt. Omit it from the folder inside a plugin.
- When migrating, move a legacy publisher from `owner` to `org`. Recheck the scope if several standards seem to govern the job. Check tag consumers before removing legacy tags.
- Choose the skill's [editorial status](./docs-guide-authoring.md#editorial-status) independently of its guides. Preserve project branding and custom host settings. Canon uses 🧩 `#748a81` for this type.
- Include a remote prompt only when the agent can work from source.

In Canon, link `assets/composer-generic.svg` and `assets/icon-large.png` from the repository to `assets/icon-small.svg` and `assets/icon-large.png` inside the skill.

## Examples

A conversational voice skill can change the wording of a status update. These sections show the limit of the request.

```markdown
## Modes

| Mode    | Effect                               | Instructions          |
| ------- | ------------------------------------ | --------------------- |
| `speak` | Use the team's voice for this reply. | [Workflow](#workflow) |

## Workflow

When asked to use the team's voice, lead with the outcome. Preserve names,
numbers and uncertainty. Use the caller's usual voice again on the next turn.

For “Execution of the build was successful. Deployment is pending,”
say “The build passed. Deployment is still pending.”
```

## Violations

> Use the team voice for everything from now on.

The instruction changes future replies beyond the requested one.

**Corrected:**

> Use the team voice for the requested reply only.

## Verification

- Compare `SKILL.md`, `README.md` and `agents/openai.yaml` with **Rules** and the three templates in **Steps**. Check the applicable conditions, included content, fixed text and filled values. Confirm the README and Codex prompts use the public name and request a supported mode.
- In a test workspace, try the README request and confirm the host selects the right skill.
- Match the folder to the public name. Follow local links and confirm both images exist. For Canon, [verify the packaged resources](./skill-packaging.md#verification).
- Try a similar request outside the skill's scope. For the voice example, check that the requested reply preserves facts and that the next reply returns to the usual voice.
- Before changing a tool recommendation, check the upstream evidence and the cost of switching.

For the optional structural check, set `target` from the project root, for example, `target="$PWD/skills/example"`. Then run the command from the directory containing this guide. For a different publisher or layout, pass the project settings explicitly, for example `--org pirog --namespace piro --container codex-plugin`.

```sh
# should validate the skill files and local links
bun ../scripts/validate-skill.js --skill-dir "$target"
```

Expect `status: ok`. Correct errors and rerun the check. Assess warnings separately. If the checker is unavailable, use the comparisons above and report the skipped check.

## Related material

- [Skill reader formats](../references/skill-reader-formats.md) lists the file types tested in Codex Cloud.
