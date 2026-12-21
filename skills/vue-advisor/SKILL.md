---
name: tanaab-vue-advisor
description: Tanaab-based guidance for changing Vue 3 components, their behavior tests, playgrounds, and library exports.
license: MIT
metadata:
  type: advisor
  owner: tanaab
  tags:
    - tanaab
    - advisor
    - code
  openclaw:
    emoji: '💚'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/vue-advisor
---

# Vue Advisor

## Workflow

1. Before making the requested change, read `contributors/vue.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/vue.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/vue.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors changing Vue components. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/vue.md` before changing Vue components. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

- `$tanaab-typescript-function-advisor` for standalone JavaScript or TypeScript helpers.
- `$tanaab-typescript-unit-test-advisor` for isolated helper tests. Keep rendered interactions in the Vue suite.
- `$tanaab-typescript-module-advisor` for shared module interfaces and dependency direction.
- `$tanaab-vitepress-advisor` for editing VitePress pages, navigation, site config, and local subthemes.
- `$tanaab-npm-release-advisor` for npm tarballs, distribution tags and trusted publishing.
- `$tanaab-github-workflow-advisor` for workflow structure and repository synchronization.

## Preferred Tools

- **[Vitest](https://vitest.dev/) and [Vue Test Utils 2.x](https://test-utils.vuejs.org/):** Prefer a Vitest release compatible with the project's Vite toolchain, with jsdom for component behavior in Vite projects, following [Vue's testing guidance](https://vuejs.org/guide/scaling-up/testing). Preserve an effective existing suite.
- **[@tanaab/component-playground](https://github.com/tanaabased/component-playground/tree/main):** Prefer this project for interactive component documentation, live previews, and generated usage examples. Reuse stronger project-local patterns; do not vendor a second playground into Canon. The [docs example](./templates/example-component.md) uses the released root and stylesheet exports. Adopt framework adapters only when the selected package version exports them.

## Review Criteria

For [Preferred Tools](#preferred-tools), apply the [shared adoption and version-freshness assessment](./old/standards/tool-selection.md#preferred-tool-assessment).

- **Inspect:** Inventory SFC structure, public API, local conventions, docs or playgrounds, accessibility, style reuse, tests, lint, and build health.
- **Compare:** Review [Preferred Tools](#preferred-tools) and package exports where applicable. Reconcile props, emits, behavior, docs, playgrounds, accessibility claims, styles, and tests; check asynchronous update and disposal behavior where present, and identify duplicated logic or styling, overloaded SFCs, misplaced shared code, and stale public API against frontend canon and local Vue patterns.
- **Recommend:** Keep cohesive components; deduplicate or consolidate repeated logic and styles; split overloaded SFCs; extract composables or child components; move shared code to its owner; tighten public API; and remove stale paths without imposing unrelated visual doctrine.

## Bundled Resources

- [./references/component-documentation-examples.md](./references/component-documentation-examples.md): short guide for fallback component documentation artifacts and canonization filtering
- [./references/component-example.vue.md](./references/component-example.vue.md): fallback generic Vue component SFC for projects without local component precedents
- [./templates/example-component.md](./templates/example-component.md): fallback VitePress component docs page for projects without local docs page precedents
- [./old/standards/code-stack-preferences.md#frontend-defaults](./old/standards/code-stack-preferences.md#frontend-defaults): shared Vue 3, and SCSS defaults
- [./old/guides/code-vitepress-guide.md](./old/guides/code-vitepress-guide.md): shared rules for VitePress Markdown page UI and embedded component boundaries
- [./old/standards/code-stack-preferences.md](./old/standards/code-stack-preferences.md): shared frontend stack defaults
- [./references/bun-pr-build-checks-example.yml.md](./references/bun-pr-build-checks-example.yml.md): lint and production-build workflow
- [./templates/vitest.config.js](./templates/vitest.config.js): isolated component-test discovery
- [./templates/example-component.test.js](./templates/example-component.test.js): public props and slots test
- [./references/bun-pr-component-tests-example.yml.md](./references/bun-pr-component-tests-example.yml.md): component-test workflow
- [./references/component-package-example.md](./references/component-package-example.md): library exports and prepared-package consumer example

- [ESLint configuration](./templates/eslint.config.js.mtpl.txt) with the [Vue partial](./templates/eslint-vue.js.mtpl.txt) for projects that lint Vue components
