<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Shell CLI Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Shell CLI Advisor icon" width="180" />
</p>

<p align="center">
  Keep shell wrappers from quietly dropping arguments, masking failures or mixing diagnostics into pipeline output.
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/releases/latest"><img src="https://img.shields.io/github/v/release/tanaabased/canon?label=STABLE&amp;color=blue" alt="Latest stable Canon release" /></a>
  <a href="https://github.com/tanaabased/canon/releases"><img src="https://img.shields.io/npm/v/@tanaab/canon/edge?label=EDGE&amp;color=blue" alt="Canon edge version on npm" /></a>
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#codex"><img src="https://img.shields.io/badge/CODEX-skill-6f42c1" alt="Install Canon for Codex" /></a>
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#openclaw"><img src="https://img.shields.io/badge/OPENCLAW-skill-6f42c1" alt="Install Canon for OpenClaw" /></a>
</p>

## Overview

Shell CLI Advisor checks Bash, zsh, sh and PowerShell commands through the interfaces callers use.

- [Adapt a starter](./guides/shell-cli.md#steps) to the command and supported shell.
- [Preserve arguments and exit status](./guides/shell-cli.md#argument-forwarding) through a wrapper.
- [Verify the result](./guides/shell-cli.md#verification) with static checks and observable scenarios.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                       |
| ----------- | ------------------------------------------------------------------ |
| `write`     | Create or update a shell CLI or wrapper.                           |
| `review`    | Report defects and gaps without editing the repository.            |
| `normalize` | Correct confirmed problems in the selected files and recheck them. |

Use `preview` with `write` or `normalize` to see proposed changes. Review leaves the project unchanged.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation). Open the project and identify the command and supported shells. Try one request at a time.

```text
# review a wrapper
Use $tanaab-shell-cli-advisor to review this Bash wrapper for lost empty arguments, quoting errors and hidden child failures.

# add a PowerShell option
Use $tanaab-shell-cli-advisor to add an array-valued -Item parameter so -Item a,b replaces TANAAB_ITEM and update the help and tests.

# preview a repair
Use $tanaab-shell-cli-advisor to preview normalizing this shell command’s diagnostics without changing its pipeline output.

# refresh the contributor guide
Use $tanaab-shell-cli-advisor to refresh docs/contributing/shell-cli.md and flag conflicts.
```

To do the work by hand, follow [Build a shell CLI](./guides/shell-cli.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                               | Purpose                           | Management                |
| -------------------------------------------------- | --------------------------------- | ------------------------- |
| `docs/contributing/shell-cli.md`                   | Build a shell CLI.                | Canon-managed             |
| [Setup inventory](./guides/shell-cli.md#inventory) | Set up the command and its tests. | Repository-owned starters |

Approve setup separately, skip it or ask for it later. Existing settings are reused. Ask explicitly to update a starter.

For a guide limited to one package, name the package in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-shell-cli-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/shell-cli-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Source access supports inspection and drafts. Verifying the shipped command requires its executable and supported runtime. Adding or refreshing a contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
