<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🤖 Project Author</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Project Author icon" width="180" />
</p>

<p align="center">
  Check a GitHub project against its owner’s settings. Catch missing issue fields, inconsistent labels and changes to branch protection before they get in the way.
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

Project Author sets up new GitHub repositories and checks existing ones against Canon.

- [Check shared fields](./guides/work-project-authoring.md#issue-definitions) before creating a repository.
- [Align repository settings](./guides/work-project-authoring.md#repository-settings) and see which changes need an administrator.
- [Set up private reporting](#seeding) for a Tanaab project.
- [Update labels](./guides/work-project-authoring.md#labels) across selected repositories while keeping custom labels.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                             |
| ----------- | ------------------------------------------------------------------------ |
| `inspect`   | Show differences without changing GitHub.                                |
| `create`    | Create a public repository with a README, settings, About and labels.    |
| `normalize` | Align an existing project or just the requested settings or definitions. |

Use `preview` with `create` or `normalize` to see proposed changes first. Project Author supports changes for `tanaabased` and `pirog`. Review personal repository access and protection manually. Lando has its own [preview policy](./guides/work-project-authoring.md#steps). Unlisted owners can preview shared settings.

## Formats

| Format                                | Choose for                           |
| ------------------------------------- | ------------------------------------ |
| [Markdown cards](./examples/cards.md) | A summary in chat.                   |
| [JSON](./SKILL.md#json)               | Structured results for another tool. |

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or use [direct invocation](#direct-invocation).

Replace `acme/widgets` with your repository. You need Bun and `gh`. Sign in with an account that can access the selected project. Try one read-only prompt at a time.

```text
# check the project
Use $tanaab-project-author to inspect acme/widgets and report settings, issue fields and label drift without making changes.

# see the proposed public project and shared changes
Use $tanaab-project-author to preview creating acme/widgets for exporting selected table rows as CSV.

# compare labels without changing other settings
Use $tanaab-project-author to preview normalizing only the labels on acme/widgets and return JSON.

# check private reporting without changing settings
Use $tanaab-project-author to preview seeding only SECURITY.md for tanaabased/canon if the policy is missing.
```

To work directly with the commands, follow [Set up a GitHub project repository](./guides/work-project-authoring.md).

## Seeding

During full project setup, you can approve adding a missing [security policy](./guides/work-project-authoring.md#inventory) to your checkout or ask for it later. Existing policies stay in place. You maintain the file after setup.

| File          | Purpose                                  | Management               |
| ------------- | ---------------------------------------- | ------------------------ |
| `SECURITY.md` | How to report a vulnerability privately. | Repository-owned starter |

## Direct invocation

Replace only `$tanaab-project-author` in a [Usage](#usage) prompt with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/project-author/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs access to the source and the target. To use another revision, substitute the URL of [SKILL.md](./SKILL.md) at that branch or tag.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
