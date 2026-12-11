<h1 align="center">Tanaab Canon</h1>

<p align="center">
  <img src="./assets/canon-book.png" alt="Tanaab Canon" width="360" />
</p>

<p align="center">
  Canon is Tanaab’s company handbook for the humans and agents who work here.
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/releases/latest"><img src="https://img.shields.io/github/v/release/tanaabased/canon?label=STABLE&amp;color=blue" alt="Latest stable release" /></a>
  <a href="https://github.com/tanaabased/canon/releases"><img src="https://img.shields.io/github/v/release/tanaabased/canon?include_prereleases&amp;sort=date&amp;label=EDGE&amp;color=blue" alt="Latest release including prereleases" /></a>
  <a href="https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml?query=event%3Apull_request"><img src="https://img.shields.io/github/actions/workflow/status/tanaabased/canon/pr-examples-tests.yml?event=pull_request&amp;label=LEIA" alt="Leia scenario test status" /></a>
</p>

<p align="center">
  <a href="./INSTALLATION.md#codex"><img src="https://img.shields.io/badge/CODEX-plugin-6f42c1" alt="Install the Codex plugin" /></a>
  <a href="./INSTALLATION.md#openclaw"><img src="https://img.shields.io/badge/OPENCLAW-plugin-6f42c1" alt="Install the OpenClaw plugin" /></a>
</p>

## Overview

The handbook’s scope includes our values, brand and design, writing style, engineering standards, and how we organize and deliver work. Today, most of the guidance covers software development and project workflows.

You can read the [values](./values/), [definitions](./definitions/), [standards](./standards/), [guides](./guides/), and [references](./references/) directly in Markdown. During migration, the [previous standards](./standards.old/) and [previous guides](./guides.old/) still supply the detailed guidance used by the skills. With the Codex and OpenClaw skills, you can put them into practice in the following ways.

- Draft compact GitHub issues using the authoring agent's voice skill when available.
- Plan milestones and assess task completion against project evidence.
- Apply shared standards to code, documentation, and releases.
- Audit projects for useful improvements, with permission to leave well enough alone.

## Installation

Have Bun available for bundled scripts, and `git` plus an authenticated `gh` CLI for repository work. See [installation](./INSTALLATION.md) for prerequisites, upgrades, local checkouts, and optional OpenClaw guidance.

For Codex, install the Node/npm [prerequisites](./INSTALLATION.md#codex), then run:

```sh
npx --yes --package=@tanaab/codex-tools@1 -- codex-tools install npm:@tanaab/canon
```

For OpenClaw `2026.11.3` or newer:

```sh
openclaw plugins install npm:@tanaab/canon --accept-capabilities
```

## Skills

In a Codex project task or OpenClaw chat, invoke a skill by name. For a read-only first pass:

```text
Use $tanaab-project-review to audit this project's documentation and propose
only changes worth making. Keep the audit read-only.
```

The [Codex](./.codex-plugin/plugin.json) and [OpenClaw](./openclaw.plugin.json) manifests expose the skills below.

### Project and task management

| Skill                                                                       | Owns                                                                         |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| [`tanaab-github-issue-form-author`](./skills/github-issue-form-author/)     | Task, Bug, and Feature issue forms and intake extraction.                    |
| [`tanaab-github-issue-schema-author`](./skills/github-issue-schema-author/) | Personal and organization issue fields, organization pins, and repo labels.  |
| [`tanaab-project-author`](./skills/project-author/)                         | GitHub repository creation, settings, descriptions, and topics.              |
| [`tanaab-project-milestone-author`](./skills/project-milestone-author/)     | Milestone state, due dates, and verified task membership.                    |
| [`tanaab-project-milestone-planner`](./skills/project-milestone-planner/)   | Milestone coverage, task selection, and owner handoffs.                      |
| [`tanaab-project-review`](./skills/project-review/)                         | Read-only project audits and staged improvement plans.                       |
| [`tanaab-task-author`](./skills/task-author/)                               | Compact Task, Bug, and Feature drafting, publication, and normalization.     |
| [`tanaab-task-completion-check`](./skills/task-completion-check/)           | Read-only task completion assessment against criteria and delivery evidence. |
| [`tanaab-task-decomposer`](./skills/task-decomposer/)                       | Task splitting, milestone reframing, and verified child-task publication.    |

### Code and interface authoring

| Skill                                                                 | Owns                                                                         |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| [`tanaab-architecture-review`](./skills/architecture-review/)         | Source-grounded architecture reviews and proportionate refactoring plans.    |
| [`tanaab-codex-plugin-advisor`](./skills/codex-plugin-advisor/)       | Codex plugin packaging, validation, npm delivery, and archive migration.     |
| [`tanaab-javascript-advisor`](./skills/javascript-advisor/)           | JavaScript, TypeScript, Bun workspaces, and lint and format baselines.       |
| [`tanaab-javascript-cli-advisor`](./skills/javascript-cli-advisor/)   | JavaScript and TypeScript CLI source, distribution, help, and versioning.    |
| [`tanaab-openclaw-plugin-advisor`](./skills/openclaw-plugin-advisor/) | Native OpenClaw plugin authoring and delivery.                               |
| [`tanaab-shell-cli-advisor`](./skills/shell-cli-advisor/)             | Bash and PowerShell CLI entrypoints, wrappers, help, logging, and safety.    |
| [`tanaab-testing-review`](./skills/testing-review/)                   | Read-only test-value, coverage, reliability, and cost reviews across layers. |
| [`tanaab-vitepress-advisor`](./skills/vitepress-advisor/)             | VitePress documentation and static-site surfaces.                            |
| [`tanaab-vue-advisor`](./skills/vue-advisor/)                         | Vue 3 components, behavior tests, docs examples, and npm libraries.          |

### GitHub and delivery

| Skill                                                                 | Owns                                                                 |
| --------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [`tanaab-github-action-advisor`](./skills/github-action-advisor/)     | GitHub Action metadata, runtime artifacts, and documentation.        |
| [`tanaab-github-workflow-advisor`](./skills/github-workflow-advisor/) | GitHub Actions triggers, permissions, jobs, and reusable workflows.  |
| [`tanaab-npm-release-advisor`](./skills/npm-release-advisor/)         | npm package identity, tarball validation, channels, and publication. |
| [`tanaab-release-author`](./skills/release-author/)                   | Changelog-backed GitHub Release drafts and readiness checks.         |

### Documentation and meta

| Skill                                                                     | Owns                                                          |
| ------------------------------------------------------------------------- | ------------------------------------------------------------- |
| [`tanaab-changelog-advisor`](./skills/changelog-advisor/)                 | `CHANGELOG.md` authoring and maintenance.                     |
| [`tanaab-cloud-reader-format-probe`](./skills/cloud-reader-format-probe/) | Direct file-format checks in the Codex Cloud skill reader.    |
| [`tanaab-plugin-info`](./skills/plugin-info/)                             | Installed Canon version, author, and shipped skill inventory. |
| [`tanaab-readme-advisor`](./skills/readme-advisor/)                       | Repository READMEs and companion guides.                      |
| [`tanaab-skill-author`](./skills/skill-author/)                           | Skill scaffolding, validation, and portfolio review.          |

## Development

See [Development](./DEVELOPMENT.md) for setup, unit and example tests, package checks, cache maintenance, and release preparation.

## Issues, Questions and Support

- Open a task as a GitHub issue in [tanaabased/canon](https://github.com/tanaabased/canon) when the project has canon drift, broken skill behavior, stale references, or missing guidance.
- Route implementation work to the owning project or skill surface instead of overloading this repository with unrelated product fixes.

## Changelog

- See [CHANGELOG.md](./CHANGELOG.md) for release history.
- See the [GitHub releases page](https://github.com/tanaabased/canon/releases) for published release notes.

## License

- [MIT](./LICENSE)

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
