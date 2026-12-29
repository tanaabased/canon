<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 GitHub Action Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="GitHub Action Advisor icon" width="180" />
</p>

<p align="center">
  Catch the gap between what a GitHub Action promises and what actually runs in a caller’s workflow.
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

GitHub Action Advisor traces a caller’s inputs through a standalone, catalog or repository-local action to its public outputs.

- [Define the action contract](./templates/action.yaml.mtpl.txt) and map inputs to the implementation.
- [Test the checkout](./guides/github-action.md#test-through-the-caller) with a real call and an observable result.
- [Check the documented call](./guides/github-action.md#verification) against the action’s inputs, outputs and side effects.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                                        |
| ----------- | ----------------------------------------------------------------------------------- |
| `write`     | Create or update the action and its tests.                                          |
| `review`    | Report mismatches between the contract, runtime and examples without editing files. |
| `normalize` | Repair confirmed mismatches and check the resulting action.                         |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Open the action directory or name its path. Provide the metadata, implementation, build instructions and workflows. Running checks requires the project’s toolchain.

Try one prompt at a time. Review and preview leave files unchanged. Other requests can edit files.

```text
# check the action contract against its implementation and tests
Use $tanaab-github-action-advisor to review this action against its implementation, README and caller tests.

# draft steps for an existing PR job
Use $tanaab-github-action-advisor to preview steps that call this checkout’s action with fixture inputs and verify one output.

# preview a repair for a missing input mapping
Use $tanaab-github-action-advisor to preview a fix for the missing input mapping in this composite action. Keep its public input names.

# request an update to the managed contributor guide
Use $tanaab-github-action-advisor to refresh docs/contributing/github-action.md from the installed Canon version. Preserve local guidance and flag conflicts.
```

To do the work by hand, follow [Build a GitHub Action](./guides/github-action.md). For README writing, layout or artwork, use `$tanaab-readme-advisor`.

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                                     | Purpose                                                                 | Management                |
| -------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------- |
| `docs/contributing/github-action.md`                     | How to build, test and distribute a GitHub Action.                      | Canon-managed             |
| [Package inventory](./guides/github-action.md#inventory) | Set up missing tools and checks for an independently configured action. | Repository-owned starters |

You can approve package files separately, skip them or ask for setup later. Existing configurations are reused and edited only on request.

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-github-action-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/github-action-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Source access supports inspection and drafts. Building the runtime or exercising a workflow requires the project’s tools and an appropriate runner. Adding or refreshing the contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
