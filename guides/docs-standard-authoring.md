---
standard: docs
owner: docs
tags: [docs, standards]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a Canon standard

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A standard lets people working on different tasks make the same decision. For example, a release author and a publishing workflow must agree on which npm channel a GitHub release updates. Otherwise a correctly prepared release can reach the wrong users.

## Steps

1. Name the decision, two consumers that depend on it and what would break if they disagreed. If one guide or template can serve every use, keep the decision there.
2. Compare the decision with **Scope** in the [existing standards](../standards/). Update the owner when one fits. Create a domain only when the decision needs a distinct owner.
3. Use the [standard template](../templates/standard.md.mtpl.txt) for `standards/<domain>.md`. Preserve existing IDs and apply the [editorial status](./docs-guide-authoring.md#editorial-status) independently of downstream work.
4. [Verify the result](#verification) against actual consumers. Update affected guidance and examples together when the decision is settled. Flag unresolved choices before changing consumers.

## Rules

- Open **Scope** with a plain answer to “What is this standard about?” Close with where its decisions and exceptions apply. Between them, add bullets only when they clarify a choice or help readers navigate. Start each with a bold topic and link the relevant section in a short explanation.
- A prerequisite shared across the domain can lead with a rule and one example of the common command. Put task-specific instructions in the guide. For example, Coding can specify ESLint. The module guide explains setup and the configuration template supplies the settings.
- Keep each decision with one standard. When another standard owns part of the answer, state what changes here and link to the relevant section where readers need it. Global standards apply without a link.
- Repeat the rules and exceptions readers need to apply in each guide, skill or template. Check those copies against the governing standard. Put lookups in references, agent-only behavior in skills and proposals in `ideas/`.
- Prefer short headings. Omit the domain name when the title already supplies it, as in **Design** under **Agents**. Keep the template’s hidden role comment directly below each descriptive H2. Include at least one inventory and one set of rules. A single inventory row is enough when it identifies an adopted choice and its use.
- Say whether an inventory limits the available choices or expresses a preference. For a closed list, explain how a new choice becomes approved. Keep each decision in one place.
- Start each rule or exception bullet with a short, bold principle followed by a decision the reader can apply. If the principle fits only one task, check whether the guide should own it. If the explanation cannot distinguish two outcomes, make it more specific.
- Count rules and exceptions separately. Aim for about five or fewer in each list. At ten, look for overlap or misplaced detail. Keep every necessary decision regardless of the count.
- Use the Canon term for the concept and the provider’s term for its implementation. A task owns its outcome. A GitHub issue has an issue number.
- Keep `global: true` on the standard alone. Reserve it for decisions every compliance review should consider, such as naming. A widely used tool can still have a narrow scope.
- Link the first use of a term in its Canon sense to its definition. Skip ordinary uses of the same word. Use **Definitions** when readers need a group of related terms together. Keep the meaning in `definitions/` and provider mappings in the relevant reference. Mirror linked definitions in each skill that bundles the standard.
- Link skills and guides where they help readers act on a decision. Use a dedicated column when the choice in each row helps readers pick a resource. Trace other consumers through declared standards and actual references. Check a template directly when its defaults could change the result.

## Examples

### A default with an exception

An excerpt from a naming standard can state the decision in one sentence.

> - **Use kebab-case by default.** Keep an existing spelling when the surrounding convention, language or host requires it.

A reviewer should preserve `SKILL.md` and flag an unexplained `NewGuide.md` in a directory of kebab-case guides.

### A shared workflow

The release author selects a revision before publication. Publishers build from that revision even if a branch moves. That ordering belongs in the standard because separate consumers must agree on it. The commands for preparing a release belong in its guide.

## Verification

Read the first sentence of **Scope** on its own. Could a newcomer tell what the whole standard covers? “Choose a descriptive name” gives one piece of advice and leaves out how we style names.

Read each section against **Scope**. For each sentence, ask what shared decision or necessary clarification would be lost without it. Before cutting an implementation detail, verify that its guide or template covers it. Drop links to unrelated next steps.

Check that section markers match the content. Follow inventory links from the source standard and confirm the named skills and guides actually use the choice. Empty cells are fine. A template marker alone cannot verify the structure.

Try the standard on two independent consumers and one exception or unrelated target. For each, identify the applicable heading, the evidence and the expected outcome. If you need an unstated rule to decide the result, narrow the scope or clarify the decision.

Check the ID and tags against the catalog. In packaged copies, verify that definitions stay local and links to guides, ideas, skills, templates and unbundled standards and Markdown references point to the reviewed revision. Use `$tanaab-standards-review` to check consumers against their governing standards and all applicable global standards.
