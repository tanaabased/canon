<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🤖 Project Migrator</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Project Migrator icon" width="180" />
</p>

<p align="center">
  See what adopting Canon would change before moving files, replacing guidance or changing how CI runs your tests.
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

Project Migrator coordinates Canon’s existing advisors across one checkout. Start with a [preview](./examples/cards.md#preview) to decide which changes belong together. For example, moving specs out of `test/` may also require updating the test command and the list of files published to npm.

- Choose [review groups](./references/project-review.md) or focus on a single component. Each mode uses Project Review with `enforce` for that scope.
- Compare the [results](./examples/cards.md#results) with the plan, including what stayed unchanged and what still needs verification.
- Keep GitHub settings outside the migration unless you explicitly include them.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode      | What it does                                                                                 |
| --------- | -------------------------------------------------------------------------------------------- |
| `preview` | Show applicable checks, proposed changes and decisions without writing. This is the default. |
| `migrate` | Make authorized changes, check the results and revisit affected groups.                      |
| `verify`  | Inspect the current checkout and available evidence without making changes.                  |

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or use [direct invocation](#direct-invocation). Open the target checkout and name the skill explicitly. Give the agent access to the relevant Canon advisors and the evidence you want it to check.

Try one request at a time. The second prompt changes files. Use it after reviewing the preview and adjust the scope to match what you want to change. Setup, guide adoption and remote changes need their own authorization.

```text
# see the plan without changing files
Use $tanaab-project-migrator to preview this project’s migration to Canon. Show the proposed changes by group.

# move tests and update discovery together
Use $tanaab-project-migrator to migrate the approved unit test moves and update the test command. Leave CI unchanged.

# check the result without making repairs
Use $tanaab-project-migrator to verify the test migration against the original inventory. Show anything you couldn't confirm.
```

## Direct invocation

Replace only `$tanaab-project-migrator` in a [Usage](#usage) prompt with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/project-migrator/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

For another revision, use the URL of [SKILL.md](./SKILL.md) at that revision. Give the agent access to the checkout and Canon’s skills at the same revision. A source-only preview can identify missing resources. Guide adoption and refresh require the installed distribution.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
