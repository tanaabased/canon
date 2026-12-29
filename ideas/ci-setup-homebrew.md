---
author: pirog
created: 2026-12-29
updated: 2026-12-29
impact: medium
standard: ci
tags: [ci]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Set up Homebrew with one action

**🟡 Medium impact** · By `pirog` · Created 2026-12-29 · Updated 2026-12-29

## Problem

[Agent System](https://github.com/tanaabased/openclaw-agent-system/blob/main/.github/workflows/pr-os.yml) and [EMORI](https://github.com/tanaabased/emori/blob/main/.github/workflows/pr-examples-tests.yml) repeat Homebrew setup. A change to `PATH` or update behavior means tracking down every copy.

## Proposal

After the Canon rollout, add `setup-homebrew` to [Tanaab Actions](https://github.com/tanaabased/actions). Reuse an installed `brew` or install it when missing, expose it to subsequent steps and refresh metadata once before installation. Keep project choices in the caller, including whether to use its `Brewfile`.

## Deliverable

A tested action and two migrated workflows showing that a fresh Linux runner and a macOS runner with Homebrew already installed can both run the next `brew` command without extra setup.
