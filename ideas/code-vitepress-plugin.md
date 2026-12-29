---
author: pirog
created: 2026-12-21
updated: 2026-12-25
impact: low
standard: code
tags: [vitepress, plugins, skill]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# VitePress plugin authoring

**🌱 Low impact** · By `pirog` · Created 2026-12-21 · Updated 2026-12-25

## Problem

A reusable extension can ship independently of the theme that first needed it. Site and theme guidance alone may miss its public contract.

## Proposal

Consider a dedicated `vitepress-plugin-advisor` under [Coding](../standards/coding.md) when we have a reusable extension with a public interface that we can test independently of its host theme.

### What to investigate

Start with the layout and URL plugins registered by [Default Plus](https://github.com/lando/vitepress-theme-default-plus). Distinguish a Vite plugin, a Markdown extension and a site configuration hook by how each is registered and tested.

- Record which inputs the extension consumes, what it changes and how it interacts with other extensions. Preserve unrelated pages and consumer options.
- Try the packaged extension in a separate site with the feature enabled and disabled. Compare development behavior and production output. Check malformed options and repeated registration.
- Keep [site configuration](../guides/docs-vitepress-site.md) and [theme exports](../guides/code-vitepress-theme.md) with their existing guides.

## Deliverable

One extension installed in a second site, with a test that shows what the extension owns. Use the result to decide whether a dedicated advisor would help.
