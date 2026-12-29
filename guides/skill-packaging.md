---
standard: skill
owner: skill
tags: [skill, portability]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Package a Canon skill

**STANDARD:** [Skills](../standards/skills.md)

## Why

An installed skill needs to work without a Canon checkout. Package the resources its readers need and generate a separate copy of each guide that contributors will use outside the skill.

## Steps

1. Use the [inventory](#inventory) to select the build configuration. Follow the template’s instructions for the skill’s entrypoints, resources and portable guides. Canon's `cloud.config.js` selects tracked `skills/*/SKILL.md` files.
2. Link the icons, guides and shared resources the skill uses. Create relative symlinks and track both ends in `git`. Follow each guide's relative file and image links, including those in supporting guides. Mirror those paths inside the skill. For each model template, also mirror its declared partials at the same paths relative to the template, including conditional variants.
3. List runnable scripts in `entrypoints` and keep the template's `<!-- packaged-execution -->` marker when the skill has commands.
4. Leave `{{ canon_version }}` in the source skill. Import Canon's shared `render` configuration and include it in the default export. Codex Tools bundles commands from their source paths, replaces symlinks at their skill-local paths and then stamps `metadata.version` in `SKILL.md` with the prepared package version.
5. Declare [link externalization](#link-externalization) in the named `canon` export. Omit it when no links need rewriting.

## Inventory

Destinations are relative to the directory containing the target `SKILL.md`. Reuse an existing configuration that meets the plugin’s build requirements.

| Destination       | Template                                                 | When needed                                                                       | Ownership |
| ----------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------- | --------- |
| `build.config.js` | [build.config.js](../templates/build.config.js.mtpl.txt) | Required when distributing the skill in a plugin that uses Canon’s build process. | `starter` |

## Rules

- Use `copy: []` for skill-local files and symlinks.
- Add directories as needed. Put instructions in `guides/`, worked examples in `examples/`, lookup material in `references/` and files to copy in `templates/`. Preserve model template filenames. Link required files individually. A directory link must resolve inside the skill. Refer to other skills by public catalog name.
- When [a script is necessary](../standards/skills.md#design), keep private commands in the skill's `scripts/`. Put shared guide commands in Canon's root `scripts/` and symlink each entrypoint at the same path inside the skill. Write imports relative to the source and track imported project files. Keep helpers with their capability and specs beside their source. Exclude specs from the shipped skill.

### Link externalization

For optional follow-ups in **Related material**, link to the guide on GitHub instead of bundling it and its dependencies. Keep every required resource local.

Use `canon.externalize` to pin relative Markdown links to the Canon release tag or commit. Paths start at the skill root and match tracked inputs. Leave undeclared files local.

- A string rewrites a file or glob in place in the build checkout. Use `'standards/*.md'` for bundled standards. Their links to guides, ideas, skills and templates point back to Canon. Links to other standards and Markdown references stay local when bundled and point back to Canon otherwise. Mirror definitions locally.
- A mapping keeps the input and writes a separate copy. For example, `{ 'references/**/*.md': 'exports/{path}' }` maps `references/api/auth.md` to `exports/api/auth.md`. Use `{basename}` for just `auth.md`.
- Each pattern must match at least one Markdown file. Select each input once and give each copy a new, unique destination inside the skill.

### Portable guides

Map each guide for adoption to `portable/<subject>.md`. Choose exact files when the skill also bundles supporting guides. Each must link to a Canon guide that readers can follow on its own. Any skill type can package a guide. Installing or refreshing a [repository copy](../standards/skills.md#repository-materials) requires explicit support in the skill.

For skills that adopt or refresh guides, include the [guide linking procedure](../templates/skill-guide-links.md.mtpl.txt) in `SKILL.md`. Mirror the [agent section](../templates/agents-guides.md.mtpl.txt) and [contributor section](../templates/contributing-guides.md.mtpl.txt) under the skill's `templates/`. The skill reads those sections when updating the target repository. List the linking procedure alongside the applicable setup and refresh procedures in `model-template-partials`. Omit the two section templates from that list. Skip these resources for skills that only distribute other files.

Leave `portable/` out of source control. Canon generates `portable/<subject>.md` after bundling. The bundled guide keeps its relative links and original front matter. When a portable guide links to a `.mtpl.txt` file, check that **Steps** links to the rendering instructions at the same revision.

## Examples

An operation that distributes two guides and keeps a third for internal use lists only the two to distribute. Keep Codex Tools options in the default export.

```js
import render from '../../lib/skill-render.js';

export default { copy: [], render };
export const canon = {
  externalize: [
    'standards/*.md',
    { 'guides/intake.md': 'portable/intake.md' },
    { 'guides/triage.md': 'portable/triage.md' },
  ],
};
```

### Management metadata

For [managed copies](../standards/skills.md#repository-materials) only, set `managed-by` to `tanaab/canon`, `source` to the original path relative to the Canon root and `version` to the distributed package version. Keep `source` unchanged when renaming the local copy.

Add these fields to existing Markdown front matter. Otherwise use an HTML comment for Markdown or `#` comments for YAML. Place comments after any template marker and preserve the marker.

For example, a guide installed as `docs/contributing/changelog.md` from Canon `0.20.0` carries these fields.

```yaml
managed-by: tanaab/canon
source: guides/docs-changelog.md
version: '0.20.0'
```

## Verification

- Confirm the build configuration resolves its renderer and entrypoints from the target skill. Leave plugin-wide discovery settings unchanged.
- Keep symlinks in source only. Compare installed files with their sources, allowing for declared build changes. Use each supported host’s native skill reader to follow required local links and template includes without a checkout. A successful shell read alone cannot establish reader support.
- Run shared commands against the same target from the guide directory in Canon and in the installed skill.
- Compare the generated files with the expanded destinations. For guides in `portable/`, check each copy's [management metadata](#management-metadata) against the original Canon source path and prepared package version. Confirm the template comment still matches the bundled guide.
- Check that file, directory and image links use the exact release tag, including beta tags, or the full commit SHA for development builds. A development link can only show committed changes. Same-page anchors, external URLs and code examples should be unchanged.
- For guide adoption, check `docs/contributing/`, a root VitePress site and a custom `srcDir`. Try missing files, existing sections and a component whose nearest `AGENTS.md` and `CONTRIBUTING.md` live at different levels. Check each relative path and file pattern from its own document. Follow both entries to the installed guide. Repeat with a second guide and check that refreshing one leaves the other intact. Repeating the same request should produce no diff.

## Related material

- To configure copy patterns, entrypoints or rendering, see [Codex Tools build configuration](https://github.com/tanaabased/codex-tools/blob/main/CONFIG.md#buildconfigjs).
