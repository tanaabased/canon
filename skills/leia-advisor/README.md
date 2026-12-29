<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Leia Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Leia Advisor icon" width="180" />
</p>

<p align="center">
  Catch a broken install by running the same commands you give your users.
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

Turn a user journey into a readable example that Leia can run against the shipped product.

- [Choose the right scenario](./guides/leia.md#scope-and-placement) for a failure a source checkout could hide.
- [Check the result](./guides/leia.md#assertions-and-output) even when a command exits successfully.
- [Verify the example](./guides/leia.md#verification) against the intended build.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                                       |
| ----------- | ---------------------------------------------------------------------------------- |
| `write`     | Create or update an executable example.                                            |
| `review`    | Find missing checks, wrong executables and gaps in coverage without editing files. |
| `normalize` | Repair the selected scenarios and verify them where execution is allowed.          |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Name the scenario, candidate build and expected outcome. Try one request at a time.

```text
# review the current behavior
Use $tanaab-leia-advisor to review examples/install/README.md. Would it catch a missing executable in the package?

# implement the requested change
Use $tanaab-leia-advisor to write an example that installs the local tarball into a temporary directory and checks the installed command's version.

# preview a correction
Use $tanaab-leia-advisor to preview normalizing examples/install/README.md to catch a missing executable.

# refresh the contributor guide
Use $tanaab-leia-advisor to refresh docs/contributing/leia.md and flag conflicts.
```

To do the work by hand, follow [Write a Leia scenario](./guides/leia.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                            | Purpose                                                | Management                |
| ----------------------------------------------- | ------------------------------------------------------ | ------------------------- |
| `docs/contributing/leia.md`                     | Write a Leia scenario.                                 | Canon-managed             |
| [Package inventory](./guides/leia.md#inventory) | Set up the Leia runner and local example instructions. | Repository-owned starters |

You can approve package files separately, skip them or ask for setup later. Existing configurations are reused and edited only on request.

For a package-specific guide, name the package in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-leia-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/leia-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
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
