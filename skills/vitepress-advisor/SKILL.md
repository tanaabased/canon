---
name: tanaab-vitepress-advisor
description: Tanaab-based guidance for editing VitePress pages, navigation, site config, and local subthemes.
license: MIT
metadata:
  type: advisor
  owner: tanaab
  tags:
    - tanaab
    - advisor
    - docs
  openclaw:
    emoji: '📚'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/vitepress-advisor
---

# VitePress Advisor

## Workflow

1. Before making the requested change, read `contributors/vitepress.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/vitepress.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/vitepress.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors changing VitePress sites. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/vitepress.md` before changing VitePress sites. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

Keep VitePress page implementation here. Introduce a separate Markdown skill only when a new surface has distinct ownership beyond README writing, VitePress pages, and Vue components.

- `$tanaab-vue-advisor` for changing Vue 3 components, their behavior tests, playgrounds, and library exports.
- `$tanaab-readme-advisor` for writing repository READMEs and companion guides around the primary user journey.
- `$tanaab-github-workflow-advisor` for designing GitHub Actions triggers, permissions, jobs, validation gates, and reusable workflows.

## Preferred Tools

- **Tanaab Actions 1.x — [vitepress-build-check](https://github.com/tanaabased/actions/blob/main/vitepress-build-check/README.md):** Prefer for VitePress CI build and optional preparation commands on Linux. Keep runtime setup, dependencies, caching, lint, and check identity in the caller; use the generic build path for Vue projects without VitePress.

## Review Criteria

For [Preferred Tools](#preferred-tools), apply the [shared adoption and version-freshness assessment](./standards.old/review-standard.md#preferred-tool-assessment).

- **Inspect:** Inventory page reachability, navigation, VitePress config, theme reuse, Markdown structure, page-local glue, lint, and build health.
- **Compare:** Check [Preferred Tools](#preferred-tools) against preparation, build, runner, and check-identity requirements. Apply [Documentation Placement Review](./standards.old/docs-authoring.md#documentation-placement-review) to excessive edge-case detail and useful scenario explanations that belong in existing Leia examples with discovery links. Reconcile pages, navigation, config, theme behavior, and Markdown claims; identify duplicated content or glue, overloaded pages, unreachable routes, and misplaced components against shared canon and local patterns.
- **Recommend:** Keep coherent site structure; remove prose or pages that fail the documentation change gate before splitting or relocating them; deduplicate content; consolidate theme glue; split overloaded pages; extract or move reusable components; tighten navigation; and remove unreachable material without introducing bespoke local systems.

## Bundled Resources

- [./standards.old/code-stack-preferences.md#frontend-defaults](./standards.old/code-stack-preferences.md#frontend-defaults): shared VitePress, and SCSS defaults
- [./guides.old/docs-readme-guide.md](./guides.old/docs-readme-guide.md): boundary between README-only docs and a VitePress docs site
- [./standards.old/code-stack-preferences.md](./standards.old/code-stack-preferences.md): shared frontend and docs-stack defaults
- [./references/bun-pr-build-checks-example.yml.md](./references/bun-pr-build-checks-example.yml.md): surface-owned workflow starter for lint- and build-first pull-request validation
