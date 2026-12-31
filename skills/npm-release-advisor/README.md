<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 npm Release Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="npm Release Advisor icon" width="180" />
</p>

<p align="center">
  Catch a missing build, a repacked archive or a release that could move the wrong npm tag before consumers install it.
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

npm Release Advisor helps maintainers set up and review the path from a GitHub Release to the package consumers install.

- [Prepare and test the archive](./guides/npm-release.md#verification) that the workflow will publish.
- [Configure trusted publishing](./guides/npm-release.md#trusted-publisher) for the right repository and workflow.
- [Check which channels move](./standards/releases.md#github-releases) when a release is published.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                       |
| ----------- | ------------------------------------------------------------------ |
| `write`     | Set up or change `npm` packaging and publication steps.            |
| `review`    | Report defects and gaps without editing the repository.            |
| `normalize` | Correct confirmed problems in the selected files and recheck them. |

Use `preview` with `write` or `normalize` to see proposed changes. The advisor never publishes packages or changes registry settings.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation). Open the repository and name the package if it contains several. Supply the publisher settings without secrets if you want them checked.

Try one request at a time.

```text
# check the current release path
Use $tanaab-npm-release-advisor to review this package’s npm release workflow and flag unverified publisher settings.

# draft a release job and a pull request rehearsal
Use $tanaab-npm-release-advisor to write npm release steps for this public library. Keep the repository sync job.

# preview an archive fix
Use $tanaab-npm-release-advisor to preview normalizing the npm job so it publishes the tarball it tested.

# refresh the contributor guide
Use $tanaab-npm-release-advisor to refresh docs/contributing/npm-release.md and flag conflicts.
```

To do the work by hand, follow [Configure `npm` releases](./guides/npm-release.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                   | Purpose                    | Management               |
| -------------------------------------- | -------------------------- | ------------------------ |
| `docs/contributing/npm-release.md`     | Configure `npm` releases.  | Canon-managed            |
| `package.json` in the selected package | Set up a missing manifest. | Repository-owned starter |

You can approve manifest setup separately, skip it or ask for setup later. Existing configurations are reused and edited only on request.

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-npm-release-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/npm-release-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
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
