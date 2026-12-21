---
standard: skill
owner: skill
tags: [skill, discovery, adoption]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
canon-partials: []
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
2. Create the skill directory. Use the [advisor template](../templates/skill-advisor.md.mtpl.txt) for `SKILL.md`, the [README template](../templates/readme.md.mtpl.txt) for `README.md` and the [Codex template](../templates/openai.yaml.mtpl.txt) for `agents/openai.yaml`. Select only the `skill` README layout and follow the [README rules](./docs-readme.md#rules). Follow each template’s instructions using the project settings and the caller’s request.

### Finish the skill

1. Check that **Search criteria** can find missing artifacts as well as existing ones. Match the README example and Codex prompt to a supported mode. Update callers on a rename.
2. Add [artwork](#artwork). For plugin distribution, check the [inventory](#inventory) and [package the resources](./skill-packaging.md). For adoption, declare the single guide named in **Workflow** as [portable](./skill-packaging.md#portable-guides).
3. [Verify the skill](#verification) and both companion files.

## Inventory

Destinations are relative to the directory containing the target `SKILL.md`. Reuse an existing configuration that meets the plugin’s build requirements.

| Destination       | Template                                                 | When needed                                                                       | Ownership |
| ----------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------- | --------- |
| `build.config.js` | [build.config.js](../templates/build.config.js.mtpl.txt) | Required when distributing the skill in a plugin that uses Canon’s build process. | `starter` |

## Rules

- Extend an existing advisor when only the mode or output changes. Split jobs with different triggers, permissions or recovery steps.
- Check that a human can follow the primary guide and its resources to complete and verify the task without reading `SKILL.md`. The advisor selects that guide, finds targets and applies the requested mode.
- Keep always-on constraints in repository instructions. Use a template alone when someone only needs to fill in a file.

### Primary guidance

Check the [scope of the change](../standards/skills.md#primary-guidance) before choosing a guide. Can a contributor request the work, find its review targets, verify the result and adopt the guidance independently? If two tasks have different answers, try separate guides. Give each an advisor when it benefits from its own discovery, review or normalization.

For example, writing a TypeScript function and testing it can be separate requests with different review targets. Running the project’s formatter is a shared check. Keep it in verification wherever it applies. Try the narrowest request against the proposed guide. A contributor writing one function should be able to use the project's formatter without reconfiguring it.

Choose one row before processing the templates. Apply the adoption decision to both `SKILL.md` and `README.md`.

| When                                                                           | Primary guide                                                               | Adoption blocks |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------- | --------------- |
| One guide covers all targets and stays in the skill.                           | Link it in **Workflow**.                                                    | Omit            |
| Contributors need a self-contained repository copy, as with Changelog Advisor. | Link the bundled guide in **Workflow**.                                     | Keep            |
| The procedure varies by target type, as with Skill Advisor.                    | Link the guides in **Types** only. Keep the selection step in **Workflow**. | Omit            |

For a single guide, derive the filename from the public skill ID by removing the namespace and final `-advisor`, then adding `.md`. Use that filename for the bundled guide and any portable and repository copies. For **Types**, use each guide's own filename.

### Supporting files

Decide whether to offer [setup for supporting files](../standards/skills.md#repository-materials) independently of guide adoption. Use the **Inventory** in the selected guide. Use the base declared by the inventory for setup. Identify targets the advisor can repair in **Search criteria**. A test advisor can check whether a runner finds the spec while leaving shared runner settings to their owner.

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
templates/agents-guides.md.mtpl.txt       -> ../../../templates/agents-guides.md.mtpl.txt
templates/contributing-guides.md.mtpl.txt -> ../../../templates/contributing-guides.md.mtpl.txt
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
- Match the folder to the public name. Follow local links and confirm both images exist. For Canon plugin builds, confirm `build.config.js` resolves the renderer and any entrypoints, then [verify the packaged resources](./skill-packaging.md#verification).
- Before changing a skill's preferred tool, check the [evidence for the recommendation](../standards/reviews.md#tool-recommendations) and the cost of switching.
- Choose a valid and an invalid target in a separate project. Run the same verification command from the guide's directory in Canon and in the built skill. Both runs should report the same findings without modifying either target.
- For inventory support, try a missing requirement, a working starter with a useful template change, an intentional override and an unreadable file. Expect a defect, an optional update, no finding and a coverage gap, respectively. Confirm preview writes nothing and a declined setup leaves existing files intact. Verify that guide adoption and file setup can be accepted independently.
- Try a correct artifact, a violation and a missing item. Confirm that review and preview leave them untouched. Check that normalization fixes only the authorized problems. For adoption, try a missing guide, decline replacement of an unmanaged guide with a template marker, then try refreshing a locally edited managed guide. For **Types**, try a mixed collection and confirm each target uses its own guide.

For the optional structural check, set `target` from the project root, for example, `target="$PWD/skills/example"`. Then run the command from the directory containing this guide. For a different publisher or layout, pass the project settings explicitly, for example `--org pirog --namespace piro --container codex-plugin`.

```sh
# should validate the skill files and local links
bun ../scripts/validate-skill.js --skill-dir "$target"
```

Expect `status: ok`. Correct errors and rerun the check. Assess warnings separately. If the checker is unavailable, use the comparisons above and report the skipped check.

## Related material

- [Skill reader formats](../references/skill-reader-formats.md) lists the file types tested in Codex Cloud.
