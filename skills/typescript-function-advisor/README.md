<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 TypeScript Function Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="TypeScript Function Advisor icon" width="180" />
</p>

<p align="center">
  Catch a default that replaces zero or an in-place sort that quietly changes the caller’s data.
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

Work on one function in the language its callers already use.

- [Distinguish missing and invalid inputs](./guides/typescript-function.md#inputs-and-results) while preserving valid values.
- [Control mutation](./guides/typescript-function.md#effects-and-mutation) without breaking intentional in-place operations.
- [Verify the result](./guides/typescript-function.md#verification) against the caller's contract.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                       |
| ----------- | -------------------------------------------------- |
| `write`     | Add or update a function in its owning module.     |
| `review`    | Report contract violations without editing files.  |
| `normalize` | Correct verified defects and recheck the function. |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Name the function and its expected behavior. Include the relevant source and tests. Try one request at a time.

```text
# review the current behavior
Use $tanaab-typescript-function-advisor to review requestLimit for incorrect defaults and unexpected input changes.

# implement the requested change
Use $tanaab-typescript-function-advisor to write requestLimit in request-limit.js. Default to 20 and preserve zero.

# preview a correction
Use $tanaab-typescript-function-advisor to preview normalizing orderedNames so it keeps the original input order.

# refresh the contributor guide
Use $tanaab-typescript-function-advisor to refresh docs/contributing/typescript-function.md and flag conflicts.
```

To do the work by hand, follow [Write a TypeScript or JavaScript function](./guides/typescript-function.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                                           | Purpose                                                 | Management                |
| -------------------------------------------------------------- | ------------------------------------------------------- | ------------------------- |
| `docs/contributing/typescript-function.md`                     | Write a TypeScript or JavaScript function.              | Canon-managed             |
| [Package inventory](./guides/typescript-function.md#inventory) | Set up missing tools and checks for the owning package. | Repository-owned starters |

You can approve package files separately, skip them or ask for setup later. Existing configurations are reused and edited only on request.

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-typescript-function-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/typescript-function-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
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
