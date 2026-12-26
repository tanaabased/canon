---
author: pirog
created: 2026-12-21
updated: 2026-12-25
impact: medium
standard: docs
tags: [templating, portability, codex, openclaw]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Model templates outside Canon

**🟡 Medium impact** · By `pirog` · Created 2026-12-21 · Updated 2026-12-25

## Problem

Could someone outside Tanaab publish a starter file that Codex and OpenClaw can both use without installing Canon? A project could ship a workflow, config file or README with the choices explained where they matter. The author supplies the decisions a reader needs to make. The model applies them to the target project.

## Proposal

Canon already ships the renderer and prompt guidance. Test whether the format works on its own before extracting it.

### What remains to test in Canon

Keep [the renderer](../skills/render-model-template/SKILL.md) independent of the guides that choose templates. Try the same literal starter, conditional JSON and README with a parent override in Codex and OpenClaw. Compare the skill alone with a short prompt reminder. Check indirect discovery, inspection, local edits and failed updates. Try a portable guide without Canon installed.

### What would justify a separate project?

Extract the renderer and host hooks once other teams can use the format without Canon and both hosts reliably preserve local edits and template markers. Keep Canon's advisor workflows and contributor policies here.

## Deliverable

A comparison of the same examples on both hosts, including any cases where a reminder was necessary. Use that evidence to decide whether a standalone package earns its keep.
