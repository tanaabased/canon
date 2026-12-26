---
author: pirog
created: 2026-12-10
updated: 2026-12-25
impact: medium
standard: code
tags: [tooling, eslint, prettier, kit]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Repo Kit

**🟡 Medium impact** · By `pirog` · Created 2026-12-10 · Updated 2026-12-25

## Problem

A contributor should be able to install Tanaab’s formatting and linting defaults, review a small diff, and run the same checks locally and in CI. Eleven sampled Tanaab checkouts have both Prettier and ESLint configs. Canon, Temenos, Theme, Codex Tools, and Actions have byte-identical Prettier configs. There are also deliberate differences, including EMORI’s quoting override for its agent manifest.

## Proposal

### Package name and scope

The proposed name is `@tanaab/repo-kit`. A repo could import versioned presets and use the kit to adopt or refresh files that tools expect at the repository root. Earlier candidates included `@tanaab/repo-config` for shared settings and `@tanaab/lint-config` for the narrower ESLint and Prettier package.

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

### Place in Canon

If adopted, [Coding](../standards/coding.md) would own the choice to use the package. Its guide would cover installation and local exceptions. The package would own the executable options currently defined by the [configuration templates](../templates/). [CI](../standards/ci.md) would own which checks gate a change. The first comparison should establish whether upgrades actually remove duplicated maintenance while preserving existing repo behavior.

## Deliverable

A trial of one shared preset on a fresh repo and a repo with overrides. Show the configuration each can delete, any behavior changes and the diff after a second adoption.
