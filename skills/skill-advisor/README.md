<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Skill Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Skill Advisor icon" width="180" />
</p>

<p align="center">
  Turn a recurring request into a skill your agent can find and follow. Catch competing triggers before the wrong skill gets picked.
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

Skill Advisor checks how an agent discovers a skill and what it can do once it gets there.

- [Choose a skill type](#types) by the result callers need.
- [Review a collection](#usage) for overlapping descriptions and missing guidance.
- [Check packaging](./guides/skill-packaging.md) so the skill can still reach its guides and scripts after installation.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                            |
| ----------- | ----------------------------------------------------------------------- |
| `write`     | Create or revise a skill, its README and host metadata.                 |
| `review`    | Check a skill or collection for gaps and overlap without editing files. |
| `normalize` | Fix confirmed problems and review the affected skills again.            |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Types

| Type                                                 | Choose when the agent should                                |
| ---------------------------------------------------- | ----------------------------------------------------------- |
| [`advisor`](./guides/skill-advisor-authoring.md)     | Apply a guide to one kind of artifact.                      |
| [`operation`](./guides/skill-operation-authoring.md) | Carry out a task on a specific target.                      |
| [`review`](./guides/skill-review-authoring.md)       | Coordinate advisors or investigate a question.              |
| [`generic`](./guides/skill-generic-authoring.md)     | Provide another reusable behavior, such as a writing voice. |

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Open the repository containing the skills. For a new advisor, provide its primary guide. If it’s missing, write the guide first or ask Guide Advisor for help.

Try one prompt at a time. These examples leave your files unchanged.

```text
# find competing triggers and gaps across the collection
Use $tanaab-skill-advisor to review the skills in this repository for overlapping triggers and missing guidance.

# see a proposed operation and its companion files
Use $tanaab-skill-advisor to preview writing a read-only operation that summarizes one GitHub issue. Show the proposed files.

# check that the agent can follow every selected guide
Use $tanaab-skill-advisor to review the type routing in skills/skill-advisor and flag any missing templates.

# preview setup for a single skill
Use $tanaab-skill-advisor to preview seeding the build configuration for skills/example without changing plugin settings.

# see focused fixes without changing the files
Use $tanaab-skill-advisor to preview normalizing the descriptions of the two overlapping skills identified in the review. Preserve their distinct responsibilities.
```

To do the work by hand, follow [Choose a skill type](./guides/skill-authoring.md).

## Seeding

When you package a skill for a plugin using Canon’s build process, the advisor can offer a missing build configuration. Each [skill type’s guide](#types) lists the file in its inventory. Review the proposed file before approving it. Decline to leave the skill unchanged or request setup later. Existing configurations change only on request.

| File                                | Purpose                                      | Management               |
| ----------------------------------- | -------------------------------------------- | ------------------------ |
| `build.config.js` beside `SKILL.md` | Package this skill’s resources and commands. | Repository-owned starter |

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-skill-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/skill-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

A source review covers the files you provide. Checking the packaged skill and running the optional structural validator require local tools and files. Ask which checks were skipped.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
