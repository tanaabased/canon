---
standard: skill
owner: skill
tags: [skill, discovery]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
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

1. Create the skill directory. Use the [review template](../templates/skill-review.md.mtpl.txt) for `SKILL.md`, the [README template](../templates/readme.md.mtpl.txt) for `README.md` and the [Codex template](../templates/openai.yaml.mtpl.txt) for `agents/openai.yaml`. Select only the `skill` README layout and follow the [README rules](./docs-readme.md#rules). Follow each template’s instructions using the project settings and the caller’s request.
2. Outline the order of work in **Method**. Write the checks specific to this skill in **Review**. For a short investigation, a sentence linking to the procedure can be enough for **Method**.
3. Include the `normalize` mode, its preview instructions and **Normalize** together only when the skill can make corrections.

### Finish the skill

1. Check that **Scope** identifies the targets and that each path through **Method** leads to the right checks.
2. Match the README and Codex prompt to a supported mode. Add artwork and resources. For plugin distribution, check the [inventory](#inventory) and [package the resources](./skill-packaging.md). Update callers on a rename.
3. [Verify the skill](#verification) and both companion files.

## Inventory

Destinations are relative to the directory containing the target `SKILL.md`. Reuse an existing configuration that meets the plugin’s build requirements.

| Destination       | Template                                                 | When needed                                                                       | Ownership |
| ----------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------- | --------- |
| `build.config.js` | [build.config.js](../templates/build.config.js.mtpl.txt) | Required when distributing the skill in a plugin that uses Canon’s build process. | `starter` |

## Rules

- Use **Scope** for the question, targets and exclusions. A check against one existing guide usually belongs in that advisor's `review` mode.
- A **direct** assessment defines its own targets and criteria. A **delegated** assessment uses another source's targets and criteria. Combine them when useful. For example, apply existing checks to individual files and investigate discrepancies between them directly.
- Delegate an advisor's review through its `review` mode. The advisor already knows how to find targets, select a guide and verify the result. Reuse that work. Give the reviewer its own procedure for any comparison it needs to make.
- Keep `review` read-only. Use **Output** to show the caller what you learned, following the [review standard](../standards/reviews.md). Leave the detailed checks with the source that owns them.
- If supported, `normalize` starts with a review. Identify who can correct each finding and how to verify the result. Its `preview` shows proposed changes without applying them.

### Identity and discovery

- Start the description with the action, target and distinguishing trigger. Check the collection for competing triggers, contradictory instructions, missing handoffs and obsolete callers.
- Keep always-on constraints in repository instructions. Use a template alone when someone only needs to fill in a file.
- Use lowercase words separated by hyphens. Keep the namespace in the public name, standalone folder and Codex prompt. Omit it from the folder inside a plugin.
- When migrating, move a legacy publisher from `owner` to `org`. Recheck the scope if several standards seem to govern the job. Check tag consumers before removing legacy tags.
- Choose the skill's [editorial status](./docs-guide-authoring.md#editorial-status) independently of its guides. Preserve project branding and custom host settings. Canon uses 🔎 `#ffb000` for this type.
- Include a remote prompt only when the agent can work from source.

In Canon, link `assets/composer-review.svg` and `assets/icon-large.png` from the repository to `assets/icon-small.svg` and `assets/icon-large.png` inside the skill.

## Examples

### Direct assessment

A release review compares what users were promised with what they can install.

```markdown
## Scope

Do the release notes and the published package describe the same release?
Check the requested tag and package only. Leave publication settings alone.

## Method

Use the requested tag to identify the published archive, then
[check the release claims](#review).

## Review

Compare the version and public commands in the release notes with
the manifest and entrypoints in the published archive. Cite the tag,
archive version and affected command for each mismatch. If the archive is
unavailable, report the gap and leave the comparison open.
```

### Delegated assessment

A documentation review can reuse the checks maintained by the selected advisors.

```markdown
## Method

Select the requested documentation advisors and [review the pages](#review)
within the caller's paths.

## Review

Run each selected advisor in review mode. Combine findings about the
same defect and retain the supporting evidence. Identify any requested
checks that couldn't run.
```

## Violations

> If you find a version mismatch, update the manifest during review.

A caller asking for findings has not authorized a change.

**Corrected:**

> Report both versions, cite their sources and recommend which manifest entry to check.

> The root README passed, so all the repository's documentation is current.

One page can't establish coverage of an entire repository.

**Corrected:**

> The root README passed. I couldn't inspect the component guides because their directory was unavailable.

## Verification

- Compare `SKILL.md`, `README.md` and `agents/openai.yaml` with **Rules** and the three templates in **Steps**. Check the applicable conditions, included content, fixed text and filled values. Confirm the README and Codex prompts use the public name and request a supported mode.
- In a test workspace, try the README request and confirm the host selects the right skill.
- Match the folder to the public name. Follow local links and confirm both images exist. For Canon plugin builds, confirm `build.config.js` resolves the renderer and any entrypoints, then [verify the packaged resources](./skill-packaging.md#verification).
- Try matching and conflicting evidence, then remove one source. Expect a supported finding for the conflict and a coverage gap for the missing source. Check that the review leaves its targets untouched.
- For delegated checks, try a broad request, a narrow selection and an unavailable source. Verify that the report distinguishes sampled evidence from full coverage. State whether you traced the instructions yourself or tested them with an independent model. Confirm the review respects the selected scope and still reports independent results. Check each supported output against the same evidence.

For the optional structural check, set `target` from the project root, for example, `target="$PWD/skills/example"`. Then run the command from the directory containing this guide. For a different publisher or layout, pass the project settings explicitly, for example `--org pirog --namespace piro --container codex-plugin`.

```sh
# should validate the skill files and local links
bun ../scripts/validate-skill.js --skill-dir "$target"
```

Expect `status: ok`. Correct errors and rerun the check. Assess warnings separately. If the checker is unavailable, use the comparisons above and report the skipped check.

## Related material

- [Skill reader formats](../references/skill-reader-formats.md) lists the file types tested in Codex Cloud.
