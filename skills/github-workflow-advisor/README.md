<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 GitHub Workflow Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="GitHub Workflow Advisor icon" width="180" />
</p>

<p align="center">
  Spot a required check that can silently skip your changes or a release job that could publish the wrong commit.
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

GitHub Workflow Advisor follows a change from the event that starts a workflow to the result a reviewer or release operator relies on.

- [Separate independent checks](./guides/github-workflow.md#workflow-files) while preserving the names required for merging.
- [Trace permissions](./guides/github-workflow.md#events-and-permissions) across jobs and reusable workflows.
- [Keep publication jobs on the same commit](./guides/github-workflow.md#release-composition) even when a tag moves.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                                             |
| ----------- | ---------------------------------------------------------------------------------------- |
| `write`     | Create or change a workflow and verify its wiring.                                       |
| `review`    | Report missing gates, permission problems and unverified behavior without editing files. |
| `normalize` | Correct confirmed problems in the selected workflows and recheck them.                   |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Open the repository or supply the workflows and relevant project commands. Include the required check names if you know them. Try one request at a time.

```text
# review the checks that run before merging
Use $tanaab-github-workflow-advisor to review pull request workflows for missing checks and unnecessary permissions.

# add a separate unit test gate
Use $tanaab-github-workflow-advisor to write a pull request workflow for bun run test on Ubuntu and macOS.

# inspect a repair without changing the release workflow
Use $tanaab-github-workflow-advisor to preview normalizing release.yml so every publication job checks out the original release commit.

# keep local guidance when refreshing the project copy
Use $tanaab-github-workflow-advisor to refresh docs/contributing/github-workflow.md and flag conflicts.
```

To do the work by hand, follow [Write a GitHub Actions workflow](./guides/github-workflow.md). For the implementation of an action called by a step, use `$tanaab-github-action-advisor`.

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                   | Purpose                                            | Management    |
| -------------------------------------- | -------------------------------------------------- | ------------- |
| `docs/contributing/github-workflow.md` | How to design and verify GitHub Actions workflows. | Canon-managed |

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-github-workflow-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/github-workflow-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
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
