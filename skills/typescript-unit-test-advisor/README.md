<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 TypeScript Unit Test Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="TypeScript Unit Test Advisor icon" width="180" />
</p>

<p align="center">
  Catch regressions that a green test suite can hide, from discarded zeroes to assertions that only check a mock.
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

Check that a TypeScript or JavaScript test catches a real mistake without setting up the whole application.

- [Isolate a decision](./guides/typescript-unit-test.md#isolation) from clocks and external services.
- [Choose assertions](./guides/typescript-unit-test.md#assertions) that survive harmless refactors.
- [Verify discovery](./guides/typescript-unit-test.md#verification) under the package's normal test command.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                    |
| ----------- | --------------------------------------------------------------- |
| `write`     | Add or update a focused unit test.                              |
| `review`    | Find weak expectations and missing cases without editing files. |
| `normalize` | Repair the selected tests and rerun them.                       |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Name the function and its expected behavior. Include the relevant source and tests. Try one request at a time.

```text
# review the current behavior
Use $tanaab-typescript-unit-test-advisor to review the unit tests for requestLimit and identify missed edge cases.

# implement the requested change
Use $tanaab-typescript-unit-test-advisor to write a test that fails if requestLimit replaces zero with the default.

# preview a correction
Use $tanaab-typescript-unit-test-advisor to preview normalizing the tests that depend on the system clock.

# refresh the contributor guide
Use $tanaab-typescript-unit-test-advisor to refresh docs/contributing/typescript-unit-test.md and flag conflicts.
```

To do the work by hand, follow [Write a TypeScript or JavaScript unit test](./guides/typescript-unit-test.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                                            | Purpose                                                 | Management                |
| --------------------------------------------------------------- | ------------------------------------------------------- | ------------------------- |
| `docs/contributing/typescript-unit-test.md`                     | Write a TypeScript or JavaScript unit test.             | Canon-managed             |
| [Package inventory](./guides/typescript-unit-test.md#inventory) | Set up missing tools and checks for the owning package. | Repository-owned starters |

You can approve package files separately, skip them or ask for setup later. Existing configurations are reused and edited only on request.

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-typescript-unit-test-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/typescript-unit-test-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Source access supports inspection and drafts. Running checks requires the project and its dependencies. Adding or refreshing a contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
