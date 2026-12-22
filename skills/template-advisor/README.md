<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Template Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Template Advisor icon" width="180" />
</p>

<p align="center">
  Turn a good example into a reusable template that tells the next author exactly what to change.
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

Template Advisor helps you decide which parts of a working file to keep, which values to fill and which sections to include only sometimes.

- [Make instructions specific](./guides/template.md#instructions) about where a value comes from.
- [Share a partial](./guides/template.md#partials) across files without duplicating it.
- [Try both branches](./guides/template.md#try-the-result) to catch broken output before someone copies it.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                               |
| ----------- | -------------------------------------------------------------------------- |
| `write`     | Turn a working file into a guided template or revise one.                  |
| `review`    | Check directives, partials and likely results without changing the source. |
| `normalize` | Fix the template and verify the affected cases.                            |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Open the project and name the source file. Include any partials and an example of the finished result.

Try one prompt at a time. These examples leave your files unchanged.

```text
# find instructions that leave an author guessing
Use $tanaab-template-advisor to review templates/guide.md.mtpl.txt for ambiguous fills and incomplete conditions.

# draft a reusable template with an optional section
Use $tanaab-template-advisor to preview turning the attached deployment checklist into a guided template. Include rollback steps only for reversible releases.

# find missing includes in branches that are usually skipped
Use $tanaab-template-advisor to review the README template and check every declared partial, including the optional layouts.

# preview a fix that leaves literal expressions intact
Use $tanaab-template-advisor to preview normalizing this workflow template. Fix the unmatched condition and preserve GitHub Actions expressions.
```

To do the work by hand, follow [Write a guided template](./guides/template.md).

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-template-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/template-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

The agent can inspect readable files by hand. Running the syntax checker requires Bun and access to the checker and included files.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
