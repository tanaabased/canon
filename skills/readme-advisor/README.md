<h1 align="center">README Advisor</h1>

<p align="center">
  <img src="./assets/icon-large.png" alt="Tanaab Canon" width="180" />
</p>

<p align="center">
  Help readers find the right starting point for your project.
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/tree/main"><img src="https://img.shields.io/badge/DEV-main-blue" alt="Canon development branch" /></a>
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#codex"><img src="https://img.shields.io/badge/CODEX-skill-6f42c1" alt="Install Canon for Codex" /></a>
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#openclaw"><img src="https://img.shields.io/badge/OPENCLAW-skill-6f42c1" alt="Install Canon for OpenClaw" /></a>
</p>

## Overview

README Advisor helps maintainers write and check landing pages for projects and individual components. It compares the page with what readers can install or use.

- [Choose a layout](./guides/readme.md#choose-a-type) for a catalog, action, skill or other component.
- [Review a README](#usage) for missing catalog entries or outdated workflow inputs.
- [Decide what to move](./guides/readme.md#decide-when-to-move-a-section) into a companion document.

## Documentation

- [Usage](#usage)
- [From GitHub](#from-github)
- [Write a README](./guides/readme.md)
- [Canon issues](https://github.com/tanaabased/canon/issues)
- [Contributing](https://github.com/tanaabased/canon/blob/main/CONTRIBUTING.md)
- [Changelog](https://github.com/tanaabased/canon/blob/main/CHANGELOG.md)
- [License](https://github.com/tanaabased/canon/blob/main/LICENSE)

## Usage

Ask for a read-only review, a preview or edits to the selected page. To write it yourself, follow the [README guide](./guides/readme.md).

Install the skill to add a contributor guide or request a refresh of a Canon-managed copy. An unmarked guide stays under repository control until you approve its replacement after reviewing the diff. Invoking the skill from GitHub doesn't support either action. Anyone can follow an existing guide through the repository's `CONTRIBUTING.md` or `AGENTS.md` without Canon.

In Codex or OpenClaw, identify the repository and the reader’s main task.

```text
Use $tanaab-readme-advisor to review this README against the published interfaces and examples.
```

Expect findings tied to the files and commands checked, with proposed fixes and any gaps in coverage. Review leaves files unchanged.

See [supported modes](./SKILL.md#modes).

## From GitHub

Give the agent read access to the skill, its guide and templates, and the relevant project files.

```text
Read https://github.com/tanaabased/canon/blob/main/skills/readme-advisor/SKILL.md and the linked files needed for this request.
If you can't read them, tell me what's missing.
Review this repository README against the attached CLI help. Flag stale commands and missing prerequisites.
```

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
