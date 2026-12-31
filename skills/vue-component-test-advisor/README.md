<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Vue Component Test Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Vue Component Test Advisor icon" width="180" />
</p>

<p align="center">
  Test the interactions people rely on in Vue components.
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

Check both sides of a disclosure panel’s public interface.

- [Configure discovery](./guides/vue-component-test.md#discovery) for colocated Vue tests.
- [Exercise the control](./guides/vue-component-test.md#interaction) and verify its state and events.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                       |
| ----------- | ------------------------------------------------------------------ |
| `write`     | Create or update a Vue interaction test.                           |
| `review`    | Report defects and gaps without editing the repository.            |
| `normalize` | Correct confirmed problems in the selected files and recheck them. |

Use `preview` with `write` or `normalize` to see proposed changes. Review leaves the project unchanged.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation). Open the Vue project and point to the component or the directory where it belongs. Try one request at a time.

```text
# test an interaction
Use $tanaab-vue-component-test-advisor to test that DisclosurePanel opens and emits the new state.

# review a test
Use $tanaab-vue-component-test-advisor to review Notice.test.ts for missing assertions on the close event.

# preview a repair
Use $tanaab-vue-component-test-advisor to preview moving the detached disclosure tests beside DisclosurePanel.vue.

# refresh the contributor guide
Use $tanaab-vue-component-test-advisor to refresh docs/contributing/vue-component-test.md and flag conflicts.
```

To do the work by hand, follow [Test a Vue component](./guides/vue-component-test.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                                        | Purpose                    | Management                |
| ----------------------------------------------------------- | -------------------------- | ------------------------- |
| `docs/contributing/vue-component-test.md`                   | Test a Vue component.      | Canon-managed             |
| [Setup inventory](./guides/vue-component-test.md#inventory) | Set up the Vue test suite. | Repository-owned starters |

Approve setup separately, skip it or ask for it later. Existing settings are reused. Ask explicitly to update a starter.

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-vue-component-test-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/vue-component-test-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Source access supports inspection and drafts. Trying the example requires a Vue app and its test dependencies. Adding or refreshing a contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
