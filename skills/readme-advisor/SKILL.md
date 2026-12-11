---
name: tanaab-readme-advisor
description: Tanaab-based guidance for writing repository READMEs and companion guides around the primary user journey.
license: MIT
metadata:
  type: advisor
  owner: tanaab
  tags:
    - tanaab
    - advisor
    - docs
  openclaw:
    emoji: '📖'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/readme-advisor
---

# README Advisor

## Workflow

1. Before making the requested change, read `contributors/readme.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/readme.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/readme.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors changing repository READMEs. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/readme.md` before changing repository READMEs. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

- `$tanaab-vitepress-advisor` for editing VitePress pages, navigation, site config, and local subthemes.
- `$tanaab-changelog-advisor` for writing and verifying unreleased changelog entries against release history.

## Review Criteria

- **Inspect:** Inventory the README, companion guides, docs site, visual assets, badges, current product behavior, primary entrypoints, supported commands, configuration, and other repository evidence that can confirm or contradict documentation claims.
- **Compare:** Apply the documentation change gate and [Documentation Placement Review](./standards.old/docs-authoring.md#documentation-placement-review), then reconcile README and companion-guide claims with the repository and with one another; identify duplicated content, fragmented journeys, overloaded sections, stale material, misplaced long-tail detail, reference inventories that drift from their executable sources, and useful scenario explanations better placed in existing Leia examples with discovery links. Treat extraction signals as placement guidance for content that remains necessary.
- **Recommend:** Keep the truthful common path; correct contradictions; deduplicate or consolidate repeated guidance; remove prose that fails the documentation change gate without requiring replacement; split overloaded sections; move short line-specific explanation into language-appropriate comments above the relevant code; extract and move justified long-tail material; tighten prose and ordering; and remove stale claims without fabricating behavior.

## Bundled Resources

- [./standards.old/docs-authoring.md](./standards.old/docs-authoring.md): shared scope and change gate for all documentation
- [./references/readme.md](./references/readme.md): README mode selection, companion-guide boundaries, section expectations, and docs-wrapper escalation rules
- [./standards.old/code-stack-preferences.md](./standards.old/code-stack-preferences.md): default VitePress escalation rule when a fuller docs surface is justified
- [./templates/README.md](./templates/README.md): local index for the README starter templates owned by this skill
- [./templates/readme-full/README.md](./templates/readme-full/README.md): starter for repositories that keep durable user-facing docs in one README
- [./templates/readme-companion-guides/README.md](./templates/readme-companion-guides/README.md): primary entrypoint starter for repositories with root-level companion guides
- [./templates/readme-companion-guides/ADVANCED.md](./templates/readme-companion-guides/ADVANCED.md): starter for mixed advanced and long-tail reference material
- [./templates/readme-companion-guides/topic-guide.md](./templates/readme-companion-guides/topic-guide.md): renameable starter for one substantial topical guide
- [./templates/readme-github-action/README.md](./templates/readme-github-action/README.md): starter for GitHub Action repositories whose README must carry the action contract
- [./templates/readme-docs-wrapper/README.md](./templates/readme-docs-wrapper/README.md): starter for repositories that keep a strong README entrypoint but move durable docs into VitePress
