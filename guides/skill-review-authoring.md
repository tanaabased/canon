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

# Write a review skill

**STANDARD:** [Skills](../standards/skills.md)

## Why

Write a review when answering a question takes its own investigation or requires comparing several concerns. A release review can catch a mismatch between the advertised version and the published package even when each file looks fine on its own.

## Before you start

Write down the question, the evidence available to answer it and the limits of the requested scope.

Check existing skills for the same trigger. Extend an existing skill when only the mode or output changes. Split jobs with different triggers, permissions or recovery steps.

## Steps

1. Create the skill directory. Use the [review template](../templates/skill-review.md.txt) for `SKILL.md`, the [README template](../templates/readme.md.txt) for `README.md` and the [Codex template](../templates/openai.yaml.txt) for `agents/openai.yaml`. Select only the `skill` README layout and follow the [README rules](./docs-readme.md#rules). Use the project settings and caller’s request to fill the files.
2. Keep **Review** intact. Include the `normalize` mode, its preview instructions and **Normalize** together only when the skill can make corrections.

### Process the templates

1. Copy each selected template in full. Drop the final `.txt` and use the specified destination. For updates, compare a separate copy with the existing file and preserve local decisions. If a file has no directives, keep the copy unchanged and go to step 6 for that file.
2. Decide only which `include` lines apply. Read the selected partials relative to the original template in the same bundle or revision. Skip excluded includes. Stop for that file if a selected partial is missing, unreadable, invalid or includes another file.
3. Apply each partial’s leading `parent [name]` instructions to the matching `fill [name]` or `if [name]` in the parent, even if it appears earlier. Keep other defaults. Stop for that file if a target is missing, ambiguous or set by two selected partials. Remove the instructions and target names. Replace each selected include line with the partial body.
4. Decide each remaining `if` once. Reuse the same decisions across related files. Remove excluded blocks and the entire `if` and `endif` lines.
5. Read each remaining `fill` in full, including continuation lines. Replace it once using the named source. Ask about missing or ambiguous required values. Preserve fixed text, literal examples and other tools’ placeholders.
6. Check the result in its native format. If it has a template marker, verify that `canon-template` names the source file and `canon-partials` lists the selected includes in order, or `[]` when none apply.

### Finish the skill

1. Check that **Scope** identifies the targets and **Method** explains how to inspect them.
2. Match the README and Codex prompt to a supported mode. Add artwork and resources. In Canon, add the [build configuration](./skill-packaging.md). Update callers on a rename.
3. [Verify the skill](#verification) and both companion files.

## Rules

- Use **Scope** for the question, targets and exclusions. A check against one existing guide usually belongs in that advisor's `review` mode.
- In **Method**, identify the evidence and how to weigh it. When combining advisors, select by scope, standard, owner and topics. Use their search criteria and guide selection rules. Report missing coverage, including an empty selection.
- For a standard, follow links and search for the convention itself. Flag a questionable decision for review before proposing changes to consumers.
- Keep `review` read-only. Report what was inspected, what remains unknown and the evidence, impact and suggested correction for each finding. Compare results across targets and distinguish defects from preferences.
- If supported, `normalize` starts with a review and verifies authorized corrections. Its `preview` shows proposed changes without applying them.

### Identity and discovery

- Start the description with the action, target and distinguishing trigger. Check the collection for competing triggers, contradictory instructions, missing handoffs and obsolete callers.
- Keep always-on constraints in repository instructions. Use a template alone when someone only needs to fill in a file.
- Use lowercase words separated by hyphens. Keep the namespace in the public name, standalone folder and Codex prompt. Omit it from the folder inside a plugin.
- When migrating, move a legacy publisher from `owner` to `org`. Recheck the scope if several standards seem to govern the job. Check tag consumers before removing legacy tags.
- Choose the skill's [editorial status](./docs-guide-authoring.md#editorial-status) independently of its guides. Preserve project branding and custom host settings. Canon uses 🔎 `#ffb000` for this type.
- Include a remote prompt only when the agent can work from source.

In Canon, link `assets/composer-review.svg` and `assets/icon-large.png` from the repository to `assets/icon-small.svg` and `assets/icon-large.png` inside the skill.

## Examples

A release review compares what users were promised with what they can install. These sections give the reviewer a concrete question and a way to answer it.

```markdown
## Scope

Do the release notes and the published package describe the same release?
Check the requested tag and package only. Leave publication settings alone.

## Method

Read the version and public commands in the release notes. Compare them
with the manifest and entrypoints in the published archive. Cite the tag,
archive version and affected command for each mismatch. If the archive is
unavailable, report the gap and leave the comparison open.
```

## Violations

> If you find a version mismatch, update the manifest during review.

A caller asking for findings has not authorized a change.

**Corrected:**

> Report both versions, cite their sources and recommend which manifest entry to check.

## Verification

- Compare `SKILL.md`, `README.md` and `agents/openai.yaml` with **Rules** and the three templates in **Steps**. Check the applicable conditions, included content, fixed text and filled values. Confirm the README and Codex prompts use the public name and request a supported mode.
- In a test workspace, try the README request and confirm the host selects the right skill.
- Match the folder to the public name. Follow local links and confirm both images exist. For Canon, [verify the packaged resources](./skill-packaging.md#verification).
- Try matching and conflicting evidence, then remove one source. Expect a supported finding for the conflict and a coverage gap for the missing source. Check that the review leaves its targets untouched.
- Before changing a tool recommendation, check the upstream evidence and the cost of switching.

For the optional structural check, set `target` from the project root, for example, `target="$PWD/skills/example"`. Then run the command from the directory containing this guide. For a different publisher or layout, pass the project settings explicitly, for example `--org pirog --namespace piro --container codex-plugin`.

```sh
# should validate the skill files and local links
bun ../scripts/validate-skill.js --skill-dir "$target"
```

Expect `status: ok`. Correct errors and rerun the check. Assess warnings separately. If the checker is unavailable, use the comparisons above and report the skipped check.

## Related material

- [Skill reader formats](../references/skill-reader-formats.md) lists the file types tested in Codex Cloud.
