---
standard: skill
owner: skill
tags: [skill, portability]
status: complete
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

## Before you start

Work from the root of a Canon checkout with the Bun version in `.bun-version`. If dependencies are missing, install them first.

```sh
# should install the locked dependencies
bun install --frozen-lockfile --ignore-scripts
```

## Steps

1. Use the [inventory](#inventory) to select the build configuration. Follow the template’s instructions for the skill’s entrypoints, resources and portable guides. Canon's `cloud.config.js` selects tracked `skills/*/SKILL.md` files.
2. Link the icons, guides and shared resources the skill uses. Create relative symlinks and track both ends in `git`. Follow each guide's relative file and image links, including those in supporting guides. Mirror those paths inside the skill. For each model template, also mirror its declared partials at the same paths relative to the template, including conditional variants.
3. If the skill runs commands, include every file in its `scripts/` directory in `entrypoints` and keep the template's `<!-- packaged-execution -->` marker.
4. Leave `{{ canon_version }}` in the source skill. Import Canon’s shared `render` configuration and include it in the default export to stamp `metadata.version` at build time.
5. Declare [link externalization](#link-externalization) in the named `canon` export. Omit it when no links need rewriting.
6. Track new files in `git`, including `build.config.js`. Build from the repository root.

```sh
# should build and verify the plugin in dist/
bun run build:plugin
```

If the build fails, fix the reported problem and rerun it. The previous build stays in `dist/` until the new one succeeds.

## Inventory

Destinations are relative to the directory containing the target `SKILL.md`. Reuse an existing configuration that meets the plugin’s build requirements.

| Destination       | Template                                                 | When needed                                                                       | Ownership |
| ----------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------- | --------- |
| `build.config.js` | [build.config.js](../templates/build.config.js.mtpl.txt) | Required when distributing the skill in a plugin that uses Canon’s build process. | `starter` |

## Rules

- Use `copy: []` for skill-local files and symlinks.
- Add directories as needed. Put instructions in `guides/`, worked examples in `examples/`, lookup material in `references/` and files to copy in `templates/`. Preserve model template filenames. Link required files individually. A directory link must resolve inside the skill. Refer to other skills by public catalog name.
- Reserve the skill’s `scripts/` for [runnable commands](../standards/skills.md#design). Put shared guide commands in Canon’s root `scripts/` and symlink each entrypoint at the same path inside the skill. Keep imported helpers with their capability and specs beside their source, outside the skill’s `scripts/`. Resolve imports from the source, track imported project files and exclude specs from the package.

### Link externalization

For optional follow-ups in **Related material**, link to the guide on GitHub instead of bundling it and its dependencies. Keep every required resource local.

Use `canon.externalize` to pin relative Markdown links to the Canon release tag or commit. Paths start at the skill root and match tracked inputs. Leave undeclared files local.

- A string rewrites a file or glob in place in the build checkout. Use `'standards/*.md'` for bundled standards. Their links to guides, ideas, skills and templates point back to Canon. Links to other standards and Markdown references stay local when bundled and point back to Canon otherwise. Mirror definitions locally.
- A mapping keeps the original and rewrites links in a separate copy. See [Changelog Advisor](#examples).
- Each pattern must match at least one Markdown file. Select each input once and give each copy a new, unique destination inside the skill.

### Portable guides

Map each guide for adoption to `portable/<subject>.md`. Choose exact files when the skill also bundles supporting guides. Each must link to a Canon guide that readers can follow on its own. Any skill type can package a guide. Installing or refreshing a [repository copy](../standards/skills.md#repository-materials) requires explicit support in the skill.

For skills that adopt or refresh guides, include the [guide linking procedure](../templates/skill-guide-links.md.mtpl.txt) in `SKILL.md`. Mirror the [agent section](../templates/agents-guides.md.mtpl.txt) and [contributor section](../templates/contributing-guides.md.mtpl.txt) under the skill's `templates/`. The skill reads those sections when updating the target repository. List the linking procedure alongside the applicable setup and refresh procedures in `model-template-partials`. Omit the two section templates from that list. Skip these resources for skills that only distribute other files.

Leave `portable/` out of source control. Canon generates `portable/<subject>.md` after bundling. The bundled guide keeps its relative links and original front matter. When a portable guide links to a `.mtpl.txt` file, check that **Steps** links to the rendering instructions at the same revision.

### Management metadata

The build stamps each portable guide with `managed-by: tanaab/canon`, the original Canon path in `source` and the package `version`. Leave these fields out of source guides. Keep `source` unchanged when renaming a repository copy.

For other [managed files](../standards/skills.md#repository-materials), extend `render` to supply the same fields. Task Author does this for its YAML issue forms. Use existing Markdown front matter where available. Otherwise put an HTML comment in Markdown or `#` comments in YAML after any template marker.

## Examples

Changelog Advisor bundles `guides/docs-changelog.md` as `guides/changelog.md` and offers a portable copy for adoption as `docs/contributing/changelog.md` by default.

```js
import render from '../../packaging/skill-render.js';

export const canon = {
  externalize: ['standards/*.md', { 'guides/changelog.md': 'portable/changelog.md' }],
};

export default { copy: [], render };
```

Skill Advisor keeps its guides inside the skill and bundles two commands.

```js
import render from '../../packaging/skill-render.js';

export const canon = { externalize: ['standards/*.md'] };

export default {
  entrypoints: ['scripts/validate-guide.js', 'scripts/validate-skill.js'],
  copy: [],
  render,
};
```

## Verification

- Inspect `dist/skills/<skill-directory>/` after a successful build. Check the version in `SKILL.md` against `dist/package.json`. Expect regular files at the mirrored paths and no symlinks.
- Run shared commands against the same target from the guide directory in Canon and in the packaged skill. Compare the results.
- Check each declared portable copy’s [management metadata](#management-metadata) and template marker. Rewritten links should use the exact release tag or full development commit SHA. Same-page anchors, external URLs and code examples should stay unchanged.
- Use each supported host’s native skill reader to follow required local links and template includes without a checkout. A shell read alone can’t establish reader support.
- For skills that install guides, check adoption and refresh separately using the [advisor](./skill-advisor-authoring.md#verification) or [operation](./skill-operation-authoring.md#verification) checks.

## Related material

- To configure copy patterns, entrypoints or rendering, see [Codex Tools build configuration](https://github.com/tanaabased/codex-tools/blob/main/CONFIG.md#buildconfigjs).
