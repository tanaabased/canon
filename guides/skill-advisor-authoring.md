---
standard: skill
owner: skill
tags: [skill, discovery, adoption]
status: needs-review
---

# Write an advisor skill

**STANDARD:** [Skills](../standards/skills.md)

## Why

Write an advisor when contributors need to apply the same guidance each time they change an artifact. A changelog advisor, for example, can write an entry and spot an omission using the same rules a contributor reads.

## Before you start

Start with an existing primary guide for each target type. If a guide is missing, stop work on that target. A contributor can [write the guide](./docs-guide-authoring.md) in the full Canon checkout before resuming. During review, report the missing guide.

Decide whether the skill needs bundled commands before processing the templates.

## Steps

1. Check existing skills for the same trigger. Identify the artifacts a reviewer should find and [choose the primary guidance](#primary-guidance).
2. Create the skill directory. Copy the complete [advisor template](../templates/skill-advisor.md.txt) to `SKILL.md`, the [README template](../templates/skill-readme.md.txt) to `README.md` and the [Codex template](../templates/openai.yaml.txt) to `agents/openai.yaml`. For updates, work on separate copies and compare them with the existing files to preserve local choices.
3. Evaluate each block between `{% if condition %}` and `{% endif %}` before filling values. Decide each repeated condition once across all three files. Keep the contents of matching blocks, discard the others and remove all conditional markers.
4. Read each remaining `{% fill instruction %}` in full, including any continuation lines. Replace the whole directive once using the named source, project settings or caller's request. Ask the requester about missing or ambiguous values. Preserve fixed text and build placeholders.
5. Check that **Search criteria** can find missing artifacts as well as existing ones. Match the README example and Codex prompt to a supported mode. Update callers on a rename.
6. Add [artwork](#artwork) and [package the resources](#packaging). For adoption, also configure the [portable guide](#portable-guides).
7. Check the finished Markdown and YAML and [verify the skill](#verification).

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

### Packaging

- In Canon, create relative symlinks from the skill to both icons, each primary guide and any shared resources it needs. Track the links and their targets in Git. Codex Tools [replaces each link with its target](https://github.com/tanaabased/codex-tools/blob/main/CONFIG.md#symlinks) at the skill-local path during packaging.
- Mirror relative file and image links from each guide, including supporting guides. Keep guided template filenames intact. A directory link must resolve inside the skill. Link required files individually.
- Add directories only as needed. Put instructions in `guides/`, worked examples in `examples/`, lookup material in `references/` and files to copy in `templates/`. Name other skills by their public catalog name.
- Canon's `cloud.config.js` selects tracked `skills/*/SKILL.md` files. Put [`build.config.js`](https://github.com/tanaabased/codex-tools/blob/main/CONFIG.md#buildconfigjs) beside each one. Use `copy: []` for local files and symlinks. Use `copy` for additional repository files. Keep existing shared copy patterns until their readers migrate.
- Reserve scripts for repeatable computation or precise sequences of effects. Use `lib/` for orchestration, `utils/` for helpers and `test/` for tests. List runnable scripts in `entrypoints` and keep the template's `<!-- packaged-execution -->` marker for those commands.
- Keep a skill's private commands in its own `scripts/`. When a guide and a skill share a command, put the source in Canon's root `scripts/` and symlink it at the same path inside the skill. Write imports relative to the source. Track imported project files. Codex Tools bundles from the original paths before replacing the link with the bundled command.
- Import Canon's shared `render` configuration to stamp `metadata.version` in `SKILL.md` after bundling. Use the prepared package version for development builds and releases. Keep the bundled guides unchanged.

For example, a Canon advisor with no commands can use this `build.config.js`.

```js
import render from '../../lib/skill-render.js';

export default { copy: [], render };
```

### Portable guides

For an advisor that offers adoption, add a named export to its `build.config.js`. List the skill-relative guide path used in **Workflow**. Keep Codex Tools options in the default export.

```js
export const canon = { portableGuides: ['guides/changelog.md'] };
```

After Codex Tools stamps the skill, Canon copies the bundled guide to `portable/changelog.md` and adds the package version to its front matter. It pins relative file, directory and image links to the exact release tag at the source commit, including beta tags. Development links use the full commit SHA. Same-page anchors, external URLs and code examples stay intact. A dirty development build links to the committed source, so use a published build for adoption.

Leave `portable/` out of source control. The portable copy is only for adoption and refresh.

## Examples

### Shared validator

Skill Advisor lists `scripts/validate-skill.js` in its build configuration. The guide's command works from either copy because the skill mirrors the path.

```text
skills/skill-advisor/scripts/validate-skill.js -> ../../../scripts/validate-skill.js
```

### Changelog Advisor

For `tanaab-changelog-advisor`, the bundled guide is `guides/changelog.md`. Its standard credit links to `../standards/documentation.md`, so the skill needs that file too. These are the relative symlinks under `skills/changelog-advisor/`.

```text
assets/icon-small.svg      -> ../../../assets/composer-advisor.svg
assets/icon-large.png      -> ../../../assets/icon-large.png
guides/changelog.md        -> ../../../guides/docs-changelog.md
standards/documentation.md -> ../../../standards/documentation.md
```

The build creates `portable/changelog.md` inside the packaged skill. Adoption copies it to `contributors/changelog.md` in the target repository.

## Violations

> Search the repository for anything that needs improvement.

The reviewer has no boundary for the search or way to spot missing entries.

**Corrected:**

> Compare the unreleased changelog entries with the user-visible changes in the requested pull requests.

## Verification

- Compare `SKILL.md`, `README.md` and `agents/openai.yaml` with **Rules** and the three templates in **Steps**. Check the applicable conditions, fixed text and filled values. Confirm the README and Codex prompts use the public name and request a supported mode.
- In a test workspace, try the README request and confirm the host selects the right skill.
- Match the folder to the public name. Follow local links and confirm both images exist. For a packaged skill, compare files with their sources outside the checkout, allowing for declared build changes.
- Before changing a tool recommendation, check the upstream evidence and the cost of switching.
- For a bundled check, try the guide's command against a valid and an invalid target. Compare the results from Canon and a standalone copy of the built skill. Both should report the same findings without modifying either target.
- Try a correct artifact, a violation and a missing item. Confirm that review and preview leave them untouched. Check that normalization fixes only the authorized problems. For adoption, try both an absent guide and a locally edited one. For **Types**, try a mixed collection and confirm each target uses its own guide.

For an optional structural check with Bun, set `guide_root` to the directory containing this guide's `guides/` folder and `target` to the absolute path of the skill to check. Run this from the target project. For a different publisher or layout, pass the project settings explicitly, for example `--org pirog --namespace piro --container codex-plugin`.

```sh
# should validate the skill files and local links
bun "$guide_root/scripts/validate-skill.js" --skill-dir "$target"
```

Expect `status: ok`. Correct errors and rerun the check. Assess warnings separately. If the checker is unavailable, use the comparisons above and report the skipped check.

## Related material

- [Skill reader formats](../references/skill-reader-formats.md) lists the file types tested in Codex Cloud.
