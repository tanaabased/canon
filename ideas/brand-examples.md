---
author: pirog
created: 2026-12-25
updated: 2026-12-25
impact: medium
standard: brand
tags: [design, voice, examples, accessibility, themes]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Brand in practice

**🟡 Medium impact** · By `pirog` · Created 2026-12-25 · Updated 2026-12-25

## Problem

Could someone recognize Tanaab in a product announcement, a docs page and an agent reply without seeing the logo?

## Proposal

Revisit [Brand](../standards/brand.md) as we build the [website](https://github.com/tanaabased/website) and [Theme](https://github.com/tanaabased/theme).

### What to collect

- **Positioning.** Compare the homepage pitch with a product README. Who are we talking to, what do we promise and what can we show to back it up?
- **Voice.** Put a launch announcement beside a support reply and an incident notice. Show where a joke helps and where it gets in the reader’s way.
- **Visual identity.** Try the same message on a landing page, in a narrow docs layout and on a social card. Which choices make it recognizable and readable across all three?

Keep a few real examples with the decisions they illustrate. Include a rejected version when the comparison explains a choice better than another rule.

### What belongs where

Bring a decision into Canon when it helps people make the same choice across different projects or media. Keep the logos, color tokens, typography, components and live demonstrations in [Theme’s styleguide](https://theme.tanaab.dev/styleguide). Keep page copy and campaigns on the website.

### Accessibility across themes

Compare two interfaces that share a theme. Try [WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA as the baseline unless the project requires more. Record a concrete failure and show where a fix would help both interfaces.

- Check contrast, semantic colors, text and target sizes, focus styles and reduced motion against the [theme guide](../guides/code-vitepress-theme.md). Keep constraints on specific tokens with the theme.
- Check names, labels, keyboard behavior, focus order and ARIA state in [Vue components](../guides/code-vue-component.md). Use [ARIA in HTML](https://www.w3.org/TR/aria-in-html/) and the [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) for examples.
- Check that [VitePress pages](../guides/docs-vitepress.md) use semantic HTML and reuse accessible components.

Consider a dedicated advisor only if reviews repeatedly miss the same issue across these boundaries or several projects duplicate the same accessibility checks in `AGENTS.md`.

## Deliverable

A small set of annotated examples from real work. Show at least one choice that carries across media and one that depends on the audience.
