---
standard: skill
owner: skill
tags: [skill, discovery, adoption]
status: needs-review
---

<!--
canon-template: guide.md.txt
canon-partials: [template-processing.md.txt]
-->

# Write an advisor skill

**STANDARD:** [Skills](../standards/skills.md)

## Why

Write an advisor when contributors need to apply the same guidance each time they change an artifact. A changelog advisor, for example, can write an entry and spot an omission using the same rules a contributor reads.

## Before you start

Start with an existing primary guide for each target type. If a guide is missing, stop work on that target. A contributor can [write the guide](./docs-guide-authoring.md) in the full Canon checkout before resuming. During review, report the missing guide.

Decide whether the skill needs bundled commands before processing the templates.

## Steps

1. Check existing skills for the same trigger. Identify the artifacts a reviewer should find and [choose the primary guidance](#primary-guidance).
2. Create the skill directory. Use the [advisor template](../templates/skill-advisor.md.txt) for `SKILL.md`, the [README template](../templates/readme.md.txt) for `README.md` and the [Codex template](../templates/openai.yaml.txt) for `agents/openai.yaml`. Select only the `skill` README layout and follow the [README rules](./docs-readme.md#rules). Use the project settings and caller’s request to fill the files.

### Process the templates

1. Copy each selected template in full. Drop the final `.txt` and use the specified destination. For updates, compare a separate copy with the existing file and preserve local decisions. If a file has no directives, keep the copy unchanged and go to step 6 for that file.
2. Decide only which `include` lines apply. Read the selected partials relative to the original template in the same bundle or revision. Skip excluded includes. Stop for that file if a selected partial is missing, unreadable, invalid or includes another file.
3. Apply each partial’s leading `parent [name]` instructions to the matching `fill [name]` or `if [name]` in the parent, even if it appears earlier. Keep other defaults. Stop for that file if a target is missing, ambiguous or set by two selected partials. Remove the instructions and target names. Replace each selected include line with the partial body.
4. Decide each remaining `if` once. Reuse the same decisions across related files. Remove excluded blocks and the entire `if` and `endif` lines.
5. Read each remaining `fill` in full, including continuation lines. Replace it once using the named source. Ask about missing or ambiguous required values. Preserve fixed text, literal examples and other tools’ placeholders.
6. Check the result in its native format. If it has a template marker, verify that `canon-template` names the source file and `canon-partials` lists the selected includes in order, or `[]` when none apply.

### Finish the skill

1. Check that **Search criteria** can find missing artifacts as well as existing ones. Match the README example and Codex prompt to a supported mode. Update callers on a rename.
2. Add [artwork](#artwork) and [package the resources](./skill-packaging.md). For adoption, declare the single guide named in **Workflow** as [portable](./skill-packaging.md#portable-guides).
3. [Verify the skill](#verification) and both companion files.

## Rules

- Keep one concern per advisor. Extend an existing advisor when only the mode or output changes. Split jobs with different triggers, permissions or recovery steps.
- Check that a human can follow the primary guide and its resources to complete and verify the task without reading `SKILL.md`. The advisor selects that guide, finds targets and applies the requested mode.
- Keep always-on constraints in repository instructions. Use a template alone when someone only needs to fill in a file.

### Primary guidance

Choose one row before processing the templates. Apply the adoption decision to both `SKILL.md` and `README.md`.

| When                                                                           | Primary guide                                                               | Adoption blocks |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------- | --------------- |
| One guide covers all targets and stays in the skill.                           | Link it in **Workflow**.                                                    | Omit            |
| Contributors need a self-contained repository copy, as with Changelog Advisor. | Link the bundled guide in **Workflow**.                                     | Keep            |
| The procedure varies by target type, as with Skill Advisor.                    | Link the guides in **Types** only. Keep the selection step in **Workflow**. | Omit            |

For a single guide, derive the filename from the public skill ID by removing the namespace and final `-advisor`, then adding `.md`. Use that filename for the bundled guide and any portable and repository copies. For **Types**, use each guide's own filename.

### Identity and discovery

- Check neighboring skills for contradictory instructions, missing handoffs and obsolete callers.
- Keep the namespace in the public name, standalone folder and Codex prompt. Omit it from the folder inside a plugin.
- Follow the [inheritance rules](../standards/skills.md#tags) for `standard`, `owner` and `tags`. If primary guides disagree on the standard or owner, resolve the scope before filling the template.
- When migrating, move a legacy publisher from `owner` to `org`. Check tag consumers before removing legacy tags.
- Choose the skill's [editorial status](./docs-guide-authoring.md#editorial-status) independently of its guides. Preserve custom host settings. Include a remote prompt only when the agent can work from source.

### Artwork

Canon's [advisor branding](../standards/skills.md#types) is 🦉 `#00c88a`. Keep the owl in `metadata.openclaw.emoji` in `SKILL.md`. Set `interface.brand_color` in `agents/openai.yaml` to `'#00c88a'` to match the green SVG. For another publisher, preserve its declared branding.

Keep the Codex template's icon paths relative to the skill directory. Use Canon's green `composer-advisor.svg` for `icon_small` and the shared `icon-large.png` for `icon_large`. The [Changelog Advisor example](#changelog-advisor) shows both symlinks.

### Choosing checks

- Put verification rules and commands in the primary guide. The advisor follows that guide for both writing and review. For third-party tools, include setup and a direct command, such as running a spec with Mocha.
- Bundle a validator for precise checks that contributors need outside Canon. Give it an explicit target. Keep checks that depend on Canon's checkout or build in the repository's contribution instructions.
- Give humans and agents the same command. For a standalone contributor guide, provide a way to verify the result without the skill.
- State when a check must run and which findings block success. A missing required check leaves verification incomplete. An advisory finding calls for judgment. A skipped optional check still leaves the reader responsible for checking the result.

## Examples

### Shared validator

Skill Advisor lists `scripts/validate-skill.js` in its build configuration. The guide's command works from either copy because the skill mirrors the path.

```text
skills/skill-advisor/scripts/validate-skill.js -> ../../../scripts/validate-skill.js
```

### Changelog Advisor

For `tanaab-changelog-advisor`, the bundled guide is `guides/changelog.md`. Its standard credit links to `../standards/documentation.md`, so the skill needs that file too. These are the relative symlinks under `skills/changelog-advisor/`.

```text
assets/icon-small.svg                -> ../../../assets/composer-advisor.svg
assets/icon-large.png                -> ../../../assets/icon-large.png
guides/changelog.md                  -> ../../../guides/docs-changelog.md
standards/documentation.md           -> ../../../standards/documentation.md
templates/agents-guides.md.txt       -> ../../../templates/agents-guides.md.txt
templates/contributing-guides.md.txt -> ../../../templates/contributing-guides.md.txt
```

The build creates `portable/changelog.md` inside the packaged skill. Adoption copies it to `contributors/changelog.md` in the target repository.

## Violations

> Search the repository for anything that needs improvement.

The reviewer has no boundary for the search or way to spot missing entries.

**Corrected:**

> Compare the unreleased changelog entries with the user-visible changes in the requested pull requests.

## Verification

- Compare `SKILL.md`, `README.md` and `agents/openai.yaml` with **Rules** and the three templates in **Steps**. Check the applicable conditions, included content, fixed text and filled values. Confirm the README and Codex prompts use the public name and request a supported mode.
- In a test workspace, try the README request and confirm the host selects the right skill.
- Match the folder to the public name. Follow local links and confirm both images exist. For Canon, [verify the packaged resources](./skill-packaging.md#verification).
- Before changing a tool recommendation, check the upstream evidence and the cost of switching.
- Choose a valid and an invalid target in a separate project. Run the same verification command from the guide's directory in Canon and in the built skill. Both runs should report the same findings without modifying either target.
- Try a correct artifact, a violation and a missing item. Confirm that review and preview leave them untouched. Check that normalization fixes only the authorized problems. For adoption, try a missing guide, decline replacement of an unmanaged guide with a template marker, then try refreshing a locally edited managed guide. For **Types**, try a mixed collection and confirm each target uses its own guide.

For the optional structural check, set `target` from the project root, for example, `target="$PWD/skills/example"`. Then run the command from the directory containing this guide. For a different publisher or layout, pass the project settings explicitly, for example `--org pirog --namespace piro --container codex-plugin`.

```sh
# should validate the skill files and local links
bun ../scripts/validate-skill.js --skill-dir "$target"
```

Expect `status: ok`. Correct errors and rerun the check. Assess warnings separately. If the checker is unavailable, use the comparisons above and report the skipped check.

## Related material

- [Skill reader formats](../references/skill-reader-formats.md) lists the file types tested in Codex Cloud.
