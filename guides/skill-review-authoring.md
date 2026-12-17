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

# Write a review skill

**STANDARD:** [Skills](../standards/skills.md)

## Why

Write a review when answering a question takes its own investigation or requires comparing several concerns. A release review can catch a mismatch between the advertised version and the published package even when each file looks fine on its own.

## Before you start

Write down the question, the evidence available to answer it and the limits of the requested scope.

Check existing skills for the same trigger. Extend an existing skill when only the mode or output changes. Split jobs with different triggers, permissions or recovery steps.

## Steps

1. Create the skill directory. Copy the [review template](../templates/skill-review.md.txt) to `SKILL.md`, the [README template](../templates/readme.md.txt) to `README.md` and the [Codex template](../templates/openai.yaml.txt) to `agents/openai.yaml`. Select only the `skill` body and follow the [README rules](./docs-readme.md#rules) for the shared sections. For updates, compare complete copies with the existing files and preserve local choices.
2. Decide each `{% if condition %}` once across all three files. Keep matching blocks through their `{% endif %}`, discard the others and delete the entire `if` and `endif` lines.
3. For each remaining `{% include part.md.txt %}`, read the partial relative to the original template in the same bundle or revision. Resolve its conditions and fills with the same decisions. Replace the entire line with the result. Stop on a missing or invalid file or a nested include.
4. Read each remaining `{% fill instruction %}` in full and replace it once. Use the project settings and the caller's request. Ask the requester about missing or ambiguous values. Preserve fixed text and build placeholders.
5. Fill in **Scope** and **Method**. Keep **Review** intact. Include the `normalize` mode, its preview instructions and **Normalize** together only when the skill can make corrections.
6. Match the README and Codex prompt to a supported mode. Add artwork and resources. In Canon, add the [build configuration](./skill-packaging.md). Update callers on a rename.
7. Check each file’s `canon-template` against its source filename and `canon-partials` against the includes selected in order. [Verify the skill](#verification) and both companion files.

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
