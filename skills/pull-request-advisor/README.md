<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Pull Request Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Pull Request Advisor icon" width="180" />
</p>

<p align="center">
  Give reviewers the reason for a change and the evidence that it works.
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

Pull Request Advisor helps you write and check a GitHub pull request (PR) before you share it.

- [Write a title and description](./guides/pull-request.md#steps) from the agreed outcome and the full diff.
- [Check the evidence](./guides/pull-request.md#verification) for gaps and outdated results.
- [Suggest test groups and labels](./guides/pull-request.md#test-labels) when the project uses them.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                                      |
| ----------- | --------------------------------------------------------------------------------- |
| `write`     | Draft the requested text and suggest relevant metadata.                           |
| `review`    | Report problems with the PR description, title or metadata without changing them. |
| `normalize` | Correct a draft or return proposed edits for a published PR.                      |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation). Give the agent read access to the project and issue or supply the relevant instructions, diff, discussion and test results. Replace the numbers below with yours.

Try one prompt at a time. The advisor drafts text in chat or edits a local draft you specify. Publishing, applying labels and reviewing the code are separate tasks.

```text
# prepare a draft without opening a PR
Use $tanaab-pull-request-advisor to draft a PR title and description from this branch, the linked issue and the available test results.

# find stale evidence and suggest tests for the current revision
Use $tanaab-pull-request-advisor to review the description of PR #73 and suggest test labels from this project's workflow.

# keep partial work from closing the issue
Use $tanaab-pull-request-advisor to preview normalizing my draft for issue #42. Only the first of two fixes is in this branch.

# preview setup separately from writing a PR
Use $tanaab-pull-request-advisor to preview adding the repository PR template and adopting docs/contributing/pull-request.md.
```

To prepare a PR by hand, follow [Write a pull request](./guides/pull-request.md).

## Seeding

The installed advisor can offer these files independently when you ask it to write. Decline either and keep drafting with the existing setup. You can request setup or a guide refresh later. Review the diff and explicitly approve any replacement of an unmanaged guide.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                | Purpose                                       | Management               |
| ----------------------------------- | --------------------------------------------- | ------------------------ |
| `.github/PULL_REQUEST_TEMPLATE.md`  | Prompts for people opening PRs on GitHub.     | Repository-owned starter |
| `docs/contributing/pull-request.md` | Instructions for preparing and checking a PR. | Canon-managed            |

Name a component to scope the guide to it. Adoption links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md`. The template applies to the whole repository.

## Direct invocation

In a drafting prompt under [Usage](#usage), replace only `$tanaab-pull-request-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/pull-request-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs access to the source and the change. For another revision, substitute the URL of [SKILL.md](./SKILL.md) at that revision.

### Limitations

Seeding and refresh require the installed distribution. If the agent can’t read the full diff or check results, it will flag the gap.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
