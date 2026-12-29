<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Selective Testing Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Selective Testing Advisor icon" width="180" />
</p>

<p align="center">
  Find out which slow tests you can skip without letting a regression slip through.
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

Selective Testing Advisor helps maintainers decide where PR labels can save time in CI.

- [Compare the costs](./guides/selective-testing.md#is-it-worth-it) of running a suite in full or splitting it by capability.
- [Map groups to tests](./guides/selective-testing.md#examples) across modules, component tests and Leia scenarios.
- [Check the fallback](./guides/selective-testing.md#verification) when a new push changes what needs testing.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                                       |
| ----------- | ---------------------------------------------------------------------------------- |
| `write`     | Propose a migration or implement requested local workflow and test layout changes. |
| `review`    | Assess the payoff or check existing coverage without editing files.                |
| `normalize` | Repair confirmed selection problems in the requested files and recheck coverage.   |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation). Supply the repository, test commands and any available CI timings and required checks.

Try one request at a time. A plan leaves files alone. Implementation changes local files only. The advisor never applies labels or starts workflows.

```text
# assess the cost before splitting the suite
Use $tanaab-selective-testing-advisor to review whether our component suite is worth splitting by module. Keep the workflows unchanged.

# see a proposed migration and its effect on coverage
Use $tanaab-selective-testing-advisor to preview a migration of our slow Leia examples to PR labels. Keep lint and unit tests running on every push.

# correct a selection that silently skips tests
Use $tanaab-selective-testing-advisor to normalize our component workflow so it waits while reviewers choose labels and runs the full suite if they finalize an empty selection.

# adopt the guide independently
Use $tanaab-selective-testing-advisor to preview adding docs/contributing/selective-testing.md.
```

To plan or check a migration by hand, follow [Adopt selective testing](./guides/selective-testing.md).

## Seeding

The installed advisor can offer the guide when writing a migration. Decline to keep the current setup. You can request adoption or refresh later. Review the diff and explicitly approve any replacement of an unmanaged guide.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                     | Purpose                                   | Management    |
| ---------------------------------------- | ----------------------------------------- | ------------- |
| `docs/contributing/selective-testing.md` | How to group tests and check PR coverage. | Canon-managed |

Name a component to adopt the guide there. Adoption links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md`.

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-selective-testing-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/selective-testing-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Source access supports inspection and drafts. Verifying hosted behavior requires the relevant run results and repository settings. Adding or refreshing a contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
