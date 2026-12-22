<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🤖 Release Author</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Release Author icon" width="180" />
</p>

<p align="center">
  Catch a reused tag, a missing changelog entry or a release pointed at the wrong commit before you publish.
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/releases/latest"><img src="https://img.shields.io/github/v/release/tanaabased/canon?label=STABLE&amp;color=blue" alt="Latest stable Canon release" /></a>
  <a href="https://github.com/tanaabased/canon/releases"><img src="https://img.shields.io/github/v/release/tanaabased/canon?include_prereleases&amp;sort=date&amp;label=EDGE&amp;color=blue" alt="Latest Canon release including prereleases" /></a>
  <a href="https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml?query=event%3Apull_request"><img src="https://img.shields.io/github/actions/workflow/status/tanaabased/canon/pr-examples-tests.yml?event=pull_request&amp;label=LEIA" alt="Canon installation and discovery checks" /></a>
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#codex"><img src="https://img.shields.io/badge/CODEX-skill-6f42c1" alt="Install Canon for Codex" /></a>
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#openclaw"><img src="https://img.shields.io/badge/OPENCLAW-skill-6f42c1" alt="Install Canon for OpenClaw" /></a>
</p>

## Overview

Release Author checks what would ship from one GitHub repository and prepares a draft for review.

- [Check readiness](./guides/release-preparation.md#check-readiness) against the actual target revision.
- [Preview the release](./SKILL.md#modes) with the proposed version, notes and expected channels.
- [Verify a draft](./guides/release-preparation.md#verification) before publication triggers deployment.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode      | What it does                                                    |
| --------- | --------------------------------------------------------------- |
| `review`  | Check readiness or the proposed tag without changing anything.  |
| `draft`   | Prepare the changelog and create an unpublished GitHub Release. |
| `publish` | Publish the reviewed release on explicit request.               |

Use `preview` with `draft` or `publish` to see the proposed changes without applying them.

## Formats

| Format                                | Choose for                           |
| ------------------------------------- | ------------------------------------ |
| [Markdown cards](./examples/cards.md) | A summary in chat.                   |
| [JSON](./SKILL.md#json)               | Structured results for another tool. |

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or use [direct invocation](#direct-invocation).

Open the target repository. Checking readiness needs read access to the release evidence. Creating a draft needs release permissions. If the changelog needs correction, the update must reach the target branch first.

Try one prompt at a time. These examples leave the checkout and GitHub unchanged.

```text
# assess readiness
Use $tanaab-release-author to check release readiness for this repository and recommend the next tag without making changes.

# preview release notes
Use $tanaab-release-author to preview a v1.5.0 draft as regular non-Latest and show which npm channels would change.

# check the publication handoff
Use $tanaab-release-author to preview publishing the existing v1.5.0 draft and flag any change to the reviewed commit.
```

To prepare a release by hand, follow [Prepare a GitHub Release](./guides/release-preparation.md).

## Direct invocation

Replace only `$tanaab-release-author` in a [Usage](#usage) prompt with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/release-author/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs access to the source and the target. To use another revision, substitute the URL of [SKILL.md](./SKILL.md) at that branch or tag.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
