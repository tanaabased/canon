<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Commit Message Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Commit Message Advisor icon" width="180" />
</p>

<p align="center">
  Turn a staged diff into a commit subject that points to the right issue, even when you’re following up on a pull request.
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

Commit Message Advisor drafts and checks the first line of an issue-backed Git commit. You keep control of the commit itself.

- [Identify the backing issue](./guides/commit-message.md#steps) when the PR has a different number.
- [Avoid duplicate prefixes](./guides/commit-message.md#prefix-ownership) on Agent System’s first commit.
- [Verify the recorded subject](./guides/commit-message.md#verification) after delivery.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                     |
| ----------- | ---------------------------------------------------------------- |
| `write`     | Draft a subject from a change and its issue.                     |
| `review`    | Check drafts or selected commits without changing them.          |
| `normalize` | Correct a draft or suggest a replacement for a recorded subject. |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Provide the issue number and a summary or open the repository with the intended changes staged. Replace the example numbers with your own. Try one request at a time.

```text
# draft a subject from the staged change
Use $tanaab-commit-message-advisor to draft a subject for the staged changes for issue #42 without committing.

# check a recorded subject against the issue behind the pull request
Use $tanaab-commit-message-advisor to review the last commit on PR #73 for issue #42.

# see a corrected follow-up without changing the draft
Use $tanaab-commit-message-advisor to preview normalizing "#73: Fix retry handling" for a follow-up on issue #42.

# refresh the project’s commit guidance and keep local decisions
Use $tanaab-commit-message-advisor to refresh contributors/commit-message.md and flag conflicting changes.
```

To do the work by hand, follow [Write an issue-backed commit subject](./guides/commit-message.md).

## Seeding

When you ask the installed advisor to draft a subject in a project, it can offer to add this guide. Review the diff before approving setup or replacement of an unmanaged copy. Decline to keep the current guidance. You can request setup later. Managed copies refresh only on request.

| File                             | Purpose                                               | Management    |
| -------------------------------- | ----------------------------------------------------- | ------------- |
| `contributors/commit-message.md` | How to write and verify issue-backed commit subjects. | Canon-managed |

The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md`. Name a component to scope the guide to that part of the project.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-commit-message-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/commit-message-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Paste the subject and change summary if the agent cannot inspect the repository. Checking what Git recorded requires the actual commit. Adding or refreshing the contributor guide requires the installed skill.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
