<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 TypeScript Module Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="TypeScript Module Advisor icon" width="180" />
</p>

<p align="center">
  Move code without breaking imports or making every library consumer load your CLI.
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

Trace an import from the caller to the code that owns the behavior.

- [Migrate a layout](./guides/typescript-module.md#migrate-an-existing-layout) by capability and verify test discovery.
- [Choose a home](./guides/typescript-module.md#placement) for shared code without adding unnecessary layers.
- [Check dependencies](./guides/typescript-module.md#dependencies) for private imports and unwanted startup work.
- [Preserve public exports](./guides/typescript-module.md#public-interface) for runtime and type consumers.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                        |
| ----------- | ------------------------------------------------------------------- |
| `write`     | Create or change a module and check its callers.                    |
| `review`    | Report broken boundaries and missing exports without editing files. |
| `normalize` | Correct verified problems and recheck the affected imports.         |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Name the module and the callers to preserve. Include the relevant source and tests. Try one request at a time.

```text
# review the current behavior
Use $tanaab-typescript-module-advisor to review report.ts for accidental exports and dependencies on the CLI.

# implement the requested change
Use $tanaab-typescript-module-advisor to extract the parser from report.ts while keeping loadNames available to existing callers.

# preview a correction
Use $tanaab-typescript-module-advisor to preview normalizing imports that reach into the reports package’s private files.

# refresh the contributor guide
Use $tanaab-typescript-module-advisor to refresh docs/contributing/typescript-module.md and flag conflicts.
```

To do the work by hand, follow [Design a TypeScript or JavaScript module](./guides/typescript-module.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                                         | Purpose                                                 | Management                |
| ------------------------------------------------------------ | ------------------------------------------------------- | ------------------------- |
| `docs/contributing/typescript-module.md`                     | Design a TypeScript or JavaScript module.               | Canon-managed             |
| [Package inventory](./guides/typescript-module.md#inventory) | Set up missing tools and checks for the owning package. | Repository-owned starters |

You can approve package files separately, skip them or ask for setup later. Existing configurations are reused and edited only on request.

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-typescript-module-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/typescript-module-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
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
