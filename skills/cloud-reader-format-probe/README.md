<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🔎 Cloud Reader Format Probe</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Cloud Reader Format Probe icon" width="180" />
</p>

<p align="center">
  Find out whether Codex Cloud can open the files your skill ships before you rename them or change their format.
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/releases/latest"><img src="https://img.shields.io/github/v/release/tanaabased/canon?label=STABLE&amp;color=blue" alt="Latest stable Canon release" /></a>
  <a href="https://github.com/tanaabased/canon/releases"><img src="https://img.shields.io/npm/v/@tanaab/canon/edge?label=EDGE&amp;color=blue" alt="Canon edge version on npm" /></a>
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/tree/main/skills/cloud-reader-format-probe#usage"><img src="https://img.shields.io/badge/CODEX-Cloud-6f42c1" alt="Run the probe in Codex Cloud" /></a>
</p>

## Overview

Cloud Reader Format Probe asks the installed reader to open [sample files](./references/probe-index.json) and reports what happened in that session.

- [Compare filenames](./SKILL.md#review) that share an extension, such as `bun.lock` and `sample.lock`.
- [Distinguish a rejected format from a missing file](./SKILL.md#review) when you have the matching package inventory.
- [Get a JSON report](./SKILL.md#json) to compare runs across versions.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Usage

[Install Canon for Codex](https://github.com/tanaabased/canon/blob/main/docs/installation.md#codex) and open a fresh Codex Cloud chat where the installed skill is available. A local checkout alone can't test the Cloud reader. If a read fails, an inventory from the exact installed artifact can help explain why.

Invoke `$tanaab-cloud-reader-format-probe` explicitly. Try one request at a time. You can replace the sample paths with others from the index.

```text
# check the full set of installed samples
Use $tanaab-cloud-reader-format-probe to check which installed sample files the Codex Cloud skill reader can open.

# compare a compound extension with its controls
Use $tanaab-cloud-reader-format-probe to review only sample.plist.in, sample.in and sample.plist.

# compare model templates with their originals and a plain text file
Use $tanaab-cloud-reader-format-probe to compare sample.yml, .node-version and LICENSE with their .mtpl.txt copies and sample.txt.

# get machine-readable results for template filenames
Use $tanaab-cloud-reader-format-probe to check the template extension cohort and return JSON only.
```

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
