<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-catalog.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">Tanaab Canon</h1>

<p align="center">
  <img src="./assets/canon-book.png" alt="Tanaab Canon" width="360" />
</p>

<p align="center">
  Canon is Tanaab’s company handbook for the humans and agents who work here.
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/releases/latest"><img src="https://img.shields.io/github/v/release/tanaabased/canon?label=STABLE&amp;color=blue" alt="Latest stable release" /></a>
  <a href="https://github.com/tanaabased/canon/releases"><img src="https://img.shields.io/npm/v/@tanaab/canon/edge?label=EDGE&amp;color=blue" alt="Canon edge version on npm" /></a>
  <a href="https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml?query=event%3Apull_request"><img src="https://img.shields.io/github/actions/workflow/status/tanaabased/canon/pr-examples-tests.yml?event=pull_request&amp;label=LEIA" alt="Leia scenario test status" /></a>
</p>

<p align="center">
  <a href="./docs/installation.md#codex"><img src="https://img.shields.io/badge/CODEX-plugin-6f42c1" alt="Install the Codex plugin" /></a>
  <a href="./docs/installation.md#openclaw"><img src="https://img.shields.io/badge/OPENCLAW-plugin-6f42c1" alt="Install the OpenClaw plugin" /></a>
</p>

## Overview

Canon collects Tanaab’s values, standards and working examples. Most of the guidance today covers software development and project workflows. Read the handbook directly or install the skills in Codex or OpenClaw to apply the guidance in your project.

- [Audit a project](./skills/project-review/README.md#usage) for gaps between the README and the code. [See a sample report](./skills/project-review/examples/cards.md#full-review).
- [Preview a GitHub issue](./skills/task-author/README.md#usage) before you publish it.
- [Check a milestone change](./skills/milestone-author/README.md#usage) before moving issues.
- [Write a status card](./guides/docs-markdown-cards.md#examples) for a README, issue form or chat.

## Documentation

- [Installation](./docs/installation.md)
  - [Codex](./docs/installation.md#codex)
  - [OpenClaw](./docs/installation.md#openclaw)
- [Quickstart](#quickstart)
- [Skills and guides](#skills-and-guides)
- [How Canon works](#how-canon-works)
- [Support and issues](https://github.com/tanaabased/canon/issues) for Canon. Report product bugs in the affected project.
- [Security](#security)
- [Contributing](./CONTRIBUTING.md)
- [Changelog](./CHANGELOG.md) and [releases](https://github.com/tanaabased/canon/releases)
- [License](./LICENSE)

## Quickstart

[Install Canon](./docs/installation.md) for your host. Start a fresh Codex task or OpenClaw chat and try the first prompt. You should see the version your agent loaded and how many skills it ships.

```text
# check the installation
Use $tanaab-plugin-info to show the loaded Canon version and skill count.
```

Open a project you work on and try either example. The issue preview needs read access to its GitHub repository.

```text
# catch stale instructions
Use $tanaab-project-review to compare this README with the commands in this project. Show any mismatches without editing files.
```

```text
# turn a bug report into an issue draft
Use $tanaab-task-author to preview a bug in this repository. On version 2.1, exporting three selected rows saves only two. Do not publish it.
```

## How Canon works

| Material                        | Question it answers                 |
| ------------------------------- | ----------------------------------- |
| [Mission](./MISSION.md) (draft) | Why do we exist?                    |
| [Values](./values/)             | What matters to us?                 |
| [Definitions](./definitions/)   | What do we mean?                    |
| [Standards](./standards/)       | What have we decided?               |
| [Guides](./guides/)             | How do we do it?                    |
| [References](./references/)     | What do we need to look up?         |
| [Templates](./templates/)       | Where do we start?                  |
| [Examples](./examples/)         | What does it look like in practice? |
| [Skills](#skills-and-guides)    | How do agents do it?                |
| [Ideas](./ideas/)               | What might we do next?              |

<a id="skills"></a>

<!-- model-template-partial: readme-catalog.md.mtpl.txt -->

## Skills and guides

Ask for a skill by name in Codex or OpenClaw. To do the work yourself, follow the linked guide where available.

The [Codex](./.codex-plugin/plugin.json) and [OpenClaw](./openclaw.plugin.json) manifests point to this checkout’s skill collection. Installed releases may contain a different set.

### Project and task management

| Skill                                                                        | Owns                                                                | Guide                                                                      |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| [`tanaab-commit-message-advisor`](./skills/commit-message-advisor/README.md) | Initial and issue-backed `git` commit subjects.                     | [Write a commit subject](./guides/work-commit-subject.md)                  |
| [`tanaab-idea-advisor`](./skills/idea-advisor/README.md)                     | Proposals, impact and overlap before work begins.                   | [Write an idea](./guides/work-idea-authoring.md)                           |
| [`tanaab-milestone-author`](./skills/milestone-author/README.md)             | Milestone planning, issue assignments and dependencies.             | [Plan and create a GitHub milestone](./guides/work-milestone-authoring.md) |
| [`tanaab-project-author`](./skills/project-author/README.md)                 | GitHub repositories, settings, About, issue definitions and labels. | [Set up a GitHub project repository](./guides/work-project-authoring.md)   |
| [`tanaab-project-migrator`](./skills/project-migrator/README.md)             | Preview, apply and verify a project’s migration to Canon.           | —                                                                          |
| [`tanaab-project-review`](./skills/project-review/README.md)                 | Compare advisor findings and identify gaps in repository coverage.  | —                                                                          |
| [`tanaab-pull-request-advisor`](./skills/pull-request-advisor/README.md)     | Pull request titles, descriptions and suggested metadata.           | [Write a pull request](./guides/work-pull-request.md)                      |
| [`tanaab-pull-request-labeler`](./skills/pull-request-labeler/README.md)     | Preview or apply selective CI labels to one pull request.           | [Select tests for a pull request](./guides/ci-pull-request-labeling.md)    |
| [`tanaab-pull-request-review`](./skills/pull-request-review/README.md)       | Review a change and recommend a GitHub verdict.                     | [Review a pull request](./guides/test-pull-request-review.md)              |
| [`tanaab-standards-review`](./skills/standards-review/README.md)             | Check Canon content against domain and global standards.            | —                                                                          |
| [`tanaab-task-author`](./skills/task-author/README.md)                       | Issue creation, inspection, normalization, splits and form setup.   | [Split an issue](./guides/work-task-decomposition.md)                      |

### Code and interface authoring

| Skill                                                                                              | Owns                                                                      | Guide                                                                                    |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [`tanaab-codex-plugin-advisor`](./skills/codex-plugin-advisor/README.md)                           | Codex manifests, bundled resources, discovery and upgrades.               | [Build a Codex plugin](./guides/code-codex-plugin.md)                                    |
| [`tanaab-leia-advisor`](./skills/leia-advisor/README.md)                                           | Executable Markdown scenarios and installed product checks.               | [Write a Leia scenario](./guides/test-leia-scenario.md)                                  |
| [`tanaab-openclaw-plugin-advisor`](./skills/openclaw-plugin-advisor/README.md)                     | Native OpenClaw manifests, SDK registration, commands and packages.       | [Build an OpenClaw plugin](./guides/code-openclaw-plugin.md)                             |
| [`tanaab-shell-cli-advisor`](./skills/shell-cli-advisor/README.md)                                 | Shell CLI entrypoints, wrappers, help, logging, and safety.               | [Build a shell CLI](./guides/code-shell-cli.md)                                          |
| [`tanaab-typescript-cli-advisor`](./skills/typescript-cli-advisor/README.md)                       | TypeScript and JavaScript CLI source, distribution, help, and versioning. | [Build a TypeScript or JavaScript CLI](./guides/code-typescript-cli.md)                  |
| [`tanaab-typescript-component-test-advisor`](./skills/typescript-component-test-advisor/README.md) | Subsystem behavior, internal wiring and fixture boundaries.               | [Write a TypeScript or JavaScript component test](./guides/test-typescript-component.md) |
| [`tanaab-typescript-function-advisor`](./skills/typescript-function-advisor/README.md)             | Function contracts, data flow, errors and mutation.                       | [Write a TypeScript or JavaScript function](./guides/code-typescript-function.md)        |
| [`tanaab-typescript-module-advisor`](./skills/typescript-module-advisor/README.md)                 | Module placement, imports, exports and dependency direction.              | [Design a TypeScript or JavaScript module](./guides/code-typescript-module.md)           |
| [`tanaab-typescript-unit-test-advisor`](./skills/typescript-unit-test-advisor/README.md)           | Isolated behavior, assertions, fixtures and unit test discovery.          | [Write a TypeScript or JavaScript unit test](./guides/test-typescript-unit.md)           |
| [`tanaab-vitepress-theme-advisor`](./skills/vitepress-theme-advisor/README.md)                     | Reusable VitePress layouts, components, styles and config exports.        | [Build a VitePress theme](./guides/code-vitepress-theme.md)                              |
| [`tanaab-vue-advisor`](./skills/vue-advisor/README.md)                                             | Vue 3 components and accessible interactions.                             | [Build a Vue component](./guides/code-vue-component.md)                                  |
| [`tanaab-vue-component-test-advisor`](./skills/vue-component-test-advisor/README.md)               | Rendered Vue interactions, visible state and emitted events.              | [Test a Vue component](./guides/test-vue-component.md)                                   |

For project setup, see [module setup](./guides/code-typescript-module.md#before-you-start) and the [configuration inventory](./guides/code-typescript-module.md#inventory).

### GitHub and delivery

| Skill                                                                              | Owns                                                                 | Guide                                                             |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| [`tanaab-clawhub-release-advisor`](./skills/clawhub-release-advisor/README.md)     | ClawHub archives, release jobs and channel tags for native plugins.  | [Configure ClawHub releases](./guides/release-clawhub-package.md) |
| [`tanaab-github-action-advisor`](./skills/github-action-advisor/README.md)         | GitHub Action metadata, implementation and caller tests.             | [Build a GitHub Action](./guides/code-github-action.md)           |
| [`tanaab-github-workflow-advisor`](./skills/github-workflow-advisor/README.md)     | GitHub Actions triggers, permissions, jobs and reusable workflows.   | [Write a GitHub Actions workflow](./guides/ci-github-workflow.md) |
| [`tanaab-npm-release-advisor`](./skills/npm-release-advisor/README.md)             | npm package identity, tarball validation, channels, and publication. | [Configure npm releases](./guides/release-npm-package.md)         |
| [`tanaab-release-author`](./skills/release-author/README.md)                       | Release setup, readiness, drafts and publication.                    | [Prepare a GitHub Release](./guides/release-preparation.md)       |
| [`tanaab-selective-testing-advisor`](./skills/selective-testing-advisor/README.md) | Selective testing, PR label workflows and full-suite fallbacks.      | [Adopt selective testing](./guides/ci-selective-testing.md)       |

### Documentation and meta

| Skill                                                                              | Owns                                                          | Guide                                                         |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| [`tanaab-agents-md-advisor`](./skills/agents-md-advisor/README.md)                 | Agent instructions, scope and local guide links.              | [Write agent instructions](./guides/docs-agents-md.md)        |
| [`tanaab-changelog-advisor`](./skills/changelog-advisor/README.md)                 | `CHANGELOG.md` authoring and maintenance.                     | [Write a changelog entry](./guides/docs-changelog.md)         |
| [`tanaab-cloud-reader-format-probe`](./skills/cloud-reader-format-probe/README.md) | Direct file-format checks in the Codex Cloud skill reader.    | —                                                             |
| [`tanaab-contributing-advisor`](./skills/contributing-advisor/README.md)           | Contributor setup, development, testing and guide links.      | [Write a contributor document](./guides/docs-contributing.md) |
| [`tanaab-guide-advisor`](./skills/guide-advisor/README.md)                         | Writing and checking Canon guides.                            | [Write a Canon guide](./guides/docs-guide-authoring.md)       |
| [`tanaab-markdown-card-advisor`](./skills/markdown-card-advisor/README.md)         | Markdown cards for reports and status updates.                | [Format a Markdown card](./guides/docs-markdown-cards.md)     |
| [`tanaab-plugin-info`](./skills/plugin-info/README.md)                             | Canon tour, example prompts, version, author, and skill list. | —                                                             |
| [`tanaab-readme-advisor`](./skills/readme-advisor/README.md)                       | Project and component READMEs and companion guides.           | [Write a README](./guides/docs-readme.md)                     |
| [`tanaab-render-model-template`](./skills/render-model-template/README.md)         | Rendering files from `.mtpl.txt` model templates.             | —                                                             |
| [`tanaab-skill-advisor`](./skills/skill-advisor/README.md)                         | Writing, reviewing, normalizing and validating skills.        | [Choose a skill type](./guides/skill-authoring.md)            |
| [`tanaab-standard-advisor`](./skills/standard-advisor/README.md)                   | Writing and checking shared Canon standards.                  | [Write a Canon standard](./guides/docs-standard-authoring.md) |
| [`tanaab-template-advisor`](./skills/template-advisor/README.md)                   | Model templates, conditions, fills and partials.              | [Write a model template](./guides/docs-template-authoring.md) |
| [`tanaab-vitepress-docs-advisor`](./skills/vitepress-docs-advisor/README.md)       | Markdown pages, theme components and navigation.              | [Write VitePress documentation](./guides/docs-vitepress.md)   |
| [`tanaab-vitepress-site-advisor`](./skills/vitepress-site-advisor/README.md)       | Site setup, local themes and documentation migration.         | [Build a VitePress site](./guides/docs-vitepress-site.md)     |

<!-- /model-template-partial -->

## Security

[Report a vulnerability privately](./SECURITY.md#reporting-a-vulnerability). Keep the details out of public issues and pull requests.

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
