<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Changelog Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Changelog Advisor icon" width="180" />
</p>

<p align="center">
  Turn a stack of commits into release notes that tell people what changed for them.
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/releases/latest"><img src="https://img.shields.io/github/v/release/tanaabased/canon?label=STABLE&amp;color=blue" alt="Latest stable Canon release" /></a>
  <a href="https://github.com/tanaabased/canon/releases"><img src="https://img.shields.io/npm/v/@tanaab/canon/edge?label=EDGE&amp;color=blue" alt="Canon edge version on npm" /></a>
  <a href="https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml?query=event%3Apull_request"><img src="https://img.shields.io/github/actions/workflow/status/tanaabased/canon/pr-examples-tests.yml?event=pull_request&amp;label=LEIA" alt="Canon installation and discovery checks" /></a>
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#codex"><img src="https://img.shields.io/badge/CODEX-skill-6f42c1" alt="Install Canon for Codex" /></a>
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#openclaw"><img src="https://img.shields.io/badge/OPENCLAW-skill-6f42c1" alt="Install Canon for OpenClaw" /></a>
</p>

## Overview

Changelog Advisor checks unreleased entries by default. You can also review or normalize a release, a range of releases or the entire changelog.

- [Find missing changes](./guides/changelog.md#select-the-changes) and catch duplicates from earlier releases.
- [Write concise entries](./guides/changelog.md#write-the-entries) that name the affected command or feature.
- [Group longer lists](./guides/changelog.md#group-the-entries) by change type. Catalogs and monorepos group by component.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                                       |
| ----------- | ---------------------------------------------------------------------------------- |
| `write`     | Add or revise entries for the requested changes.                                   |
| `review`    | Report omissions, duplicates and unsupported claims without editing the changelog. |
| `normalize` | Correct the selected entries and verify them against the changes.                  |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Open the repository with its changelog and `git` history. Supply a pull request to check one change. Normalizing published entries preserves what shipped in each release. Ask separately for any factual corrections.

Try one prompt at a time. Review and preview leave files unchanged. Other requests can edit files.

```text
# find missing or duplicate entries since the last release
Use $tanaab-changelog-advisor to review unreleased entries against changes since the last release on this branch.

# add a reader-facing entry for one fix
Use $tanaab-changelog-advisor to write an unreleased entry for the attached CSV export fix. Link the pull request and preserve the release placeholders.

# preview consistent grouping across releases
Use $tanaab-changelog-advisor to preview normalizing the entire changelog.

# request an update to the managed contributor guide
Use $tanaab-changelog-advisor to refresh docs/contributing/changelog.md from the installed Canon version. Preserve local guidance and flag conflicts.
```

To do the work by hand, follow [Write a changelog entry](./guides/changelog.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                             | Purpose                                            | Management    |
| -------------------------------- | -------------------------------------------------- | ------------- |
| `docs/contributing/changelog.md` | Which changes to include and how to describe them. | Canon-managed |

The changelog covers the whole project. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-changelog-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/changelog-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Supply the changelog and relevant diffs if the agent cannot inspect the history. A partial history limits what it can say about release coverage. Adding or refreshing the contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
