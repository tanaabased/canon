<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 ClawHub Release Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="ClawHub Release Advisor icon" width="180" />
</p>

<p align="center">
  Catch a missing runtime entry or a release that would send the wrong archive to ClawHub.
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

ClawHub Release Advisor helps maintainers ship native OpenClaw plugins alongside their npm packages.

- [Set up independent jobs](./guides/clawhub-release.md#steps) for release and rehearsal.
- [Keep the token out of pull requests](./guides/clawhub-release.md#examples).
- [Check the published version](./guides/clawhub-release.md#verification) before retrying a failed delivery.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                       |
| ----------- | ------------------------------------------------------------------ |
| `write`     | Set up or change the ClawHub release and rehearsal jobs.           |
| `review`    | Report defects and gaps without editing the repository.            |
| `normalize` | Correct confirmed problems in the selected files and recheck them. |

Use `preview` with `write` or `normalize` to see proposed changes. The advisor never publishes packages or changes registry settings.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation). Open the repository, identify the plugin and supply the ClawHub publisher handle if known. Never include a token.

Try one request at a time.

```text
# check the existing workflows
Use $tanaab-clawhub-release-advisor to review this plugin’s ClawHub publish job and pull request rehearsal.

# add the missing destination
Use $tanaab-clawhub-release-advisor to write ClawHub jobs for this plugin. Keep the npm and repository jobs.

# preview an archive fix
Use $tanaab-clawhub-release-advisor to preview normalizing the workflow so it publishes the archive it tested.

# refresh the contributor guide
Use $tanaab-clawhub-release-advisor to refresh docs/contributing/clawhub-release.md and flag conflicts.
```

To do the work by hand, follow [Configure ClawHub releases](./guides/clawhub-release.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                   | Purpose                     | Management    |
| -------------------------------------- | --------------------------- | ------------- |
| `docs/contributing/clawhub-release.md` | Configure ClawHub releases. | Canon-managed |

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-clawhub-release-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/clawhub-release-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Source access supports inspection and drafts. Checking the archive requires the prepared package. Verifying live authorization requires release evidence. Adding or refreshing a contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
