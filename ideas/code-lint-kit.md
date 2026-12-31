---
author: pirog
created: 2026-12-10
updated: 2026-12-30
impact: medium
standard: code
tags: [tooling, kit]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Lint Kit

**🟡 Medium impact** · By `pirog` · Created 2026-12-10 · Updated 2026-12-30

## Problem

Changing one formatting default means editing copies across projects. Of 19 local checkouts with Prettier and ESLint configs, six had byte-identical Prettier configs (Canon, Actions, Merge, Codex Tools, Temenos and Theme). Some differences matter, including EMORI’s quoting override for its agent manifest.

## Proposal

### Start with Canon

Group the shared presets in `kits/lint/` in Canon. Try shipping them as subpath exports of the existing `@tanaab/canon` npm package. Keep the executable defaults beside the policy and have Canon use the same presets it ships. A project's entire `prettier.config.js` could be one line.

```js
export { default } from '@tanaab/canon/lint/prettier';
```

Start with Prettier. Then try `@tanaab/canon/lint/eslint` with optional TypeScript and Vue layers. Keep imports independent of plugin startup and load only the dependencies each layer needs. Test the packed package in a clean consumer, preserve existing imports and check what a formatting-only install brings along. Revisit a [separate package](./review-shared-tooling.md#what-would-justify-extraction) such as `@tanaab/lintkit` if install size, plugin dependencies or release cadence become a burden.

| Surface          | What adoption could do                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Prettier         | Install one shared preset for JS, TS, Vue, Markdown, YAML, and other supported formats. A repo can import it and add its own overrides.                                                                                                                                                                                                                                                                                       |
| ESLint           | Offer a base JavaScript config plus TypeScript and Vue layers. Enable the layers the repo uses. Keep formatting with Prettier and disable conflicting ESLint rules.                                                                                                                                                                                                                                                           |
| EditorConfig     | Offer a small root file for contributors who use different editors or edit files outside Prettier’s coverage. Canon’s current file sets line endings, final newlines, encoding, and JS indentation. Keep settings that serve those readers and check that overlapping settings agree with Prettier. [EditorConfig](https://editorconfig.org/) · [Prettier configuration](https://prettier.io/docs/configuration#editorconfig) |
| Prettier ignores | Keep project exclusions in the repo. Canon excludes reader-probe fixtures and generated issue forms. Seed an ignore file only when the repo needs exclusions beyond Prettier’s defaults and the applicable Git ignore file. Preserve comments, negations, and pattern order. [Ignoring files](https://prettier.io/docs/ignore)                                                                                                |
| Other checks     | Actions already uses actionlint, and several agent repos invoke ShellCheck. Those checks could share setup where it repeats. Theme would be a sensible first consumer to evaluate CSS linting. A repo can keep invoking a native tool directly.                                                                                                                                                                               |

### Adoption and updates

The proposed guide would show the dev dependency to install, which presets to select, the small local config files that import them, and the command to verify the result. An advisor could offer the same adoption path. A normal dependency upgrade would update imported defaults. Files that editors and tools discover by name, such as `.editorconfig` and `.prettierignore`, would stay checked into the consuming repo.

Try the adoption path on one fresh repo and one with local overrides. On request, show a diff that creates missing files or adds compatible pieces to existing ones. Preserve unrelated package scripts, editor sections, ignore patterns, and overrides. An existing JavaScript config can execute arbitrary logic, so offer a targeted edit for review when composition is ambiguous. For later refreshes, compare the previously adopted starter, the new starter, and the local file where that version is known. Ask about competing edits. Running adoption twice on an unchanged repo should produce an empty second diff.

### Portable guides

The contributor pilot found that all 21 portable guides needed formatting after Canon stamped their versions and expanded links. Four needed only quote changes. The other 17 also needed table alignment. Formatting the finished copies once with Canon’s existing Prettier config satisfied Canon, Merge and Actions. Use those guides as a compatibility check when changing the preset. Canon can fix [packaging](../packaging/portable-guides.js) independently of preset adoption.

### Place in Canon

If adopted, [Coding](../standards/coding.md) would own the choice of presets. Its guide would cover installation and local exceptions. The [configuration templates](../templates/) could import the presets so contributors only maintain project-specific options. [CI](../standards/ci.md) would own which checks gate a change.

## Deliverable

A trial of the packed Prettier export in Canon, a fresh repo and a repo with overrides. Show what each can delete, what changes locally and in CI, and whether a second adoption leaves an empty diff.
