---
standard: docs
owner: docs
tags: [docs, standards]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a Canon standard

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A standard lets people working on different tasks make the same decision. For example, a release author and a publishing workflow must agree on which `npm` channel a GitHub release updates. Otherwise a correctly prepared release can reach the wrong users.

## Steps

1. Name the decision, two consumers that depend on it and what would break if they disagreed. If one guide or template can serve every use, keep the decision there.
2. Compare the decision with **Scope** in the target project's `standards/*.md`. If an existing decision answers the question, correct any conflicting consumer directly. Create a domain only when the decision needs a distinct owner.
3. Change a standard only when explicitly requested or approved. Otherwise cite the current decision, explain the impact and recommend a change for approval.
4. Use the [standard template](../templates/standard.md.mtpl.txt) for `standards/<domain>.md`. Preserve existing IDs. Choose the standard's own editorial status from the template independently of downstream progress.
5. Update affected guidance, defaults and examples together. [Verify the result](#verification) and propose the changes in one pull request.

## Rules

### Ownership

- Keep each decision with one standard. When another standard owns part of the answer, explain the local effect and link to the relevant section. Global standards apply without a link.
- Keep `global: true` on the standard alone. Reserve it for decisions every compliance review should consider, such as naming. A widely used tool can still have a narrow scope.
- Start `tags` with the standard ID. That can be the whole list. Add a topic only when you can name distinct tasks someone would want to find together. For example, `cli` groups shell and JavaScript tools. A provider name that returns everything in `ci` adds nothing.
- A prerequisite shared across the domain can lead with a rule and one example of the common command. Put task-specific instructions in the guide. For example, Coding can specify ESLint. The module guide explains setup and the configuration template supplies the settings.
- Repeat the rules and exceptions readers need to apply in each guide, skill or template. Check those copies against the governing standard. Put lookups in references, agent-only behavior in skills and proposals in `ideas/`.

### Structure

- Open **Scope** with a plain answer to “What is this standard about?” Close with where its decisions and exceptions apply. Between them, add bullets only when they clarify a choice or help readers navigate. Start each with a bold topic and link the relevant section in a short explanation.
- Prefer short headings, such as **Design** under **Agents**. Put the template’s role comment directly below each inventory, rules or exceptions H2. Leave **Scope** and **Definitions** unmarked.
- Include at least one inventory and one set of rules. One row naming an adopted choice and its use can be enough. Use the adopted decision to tell readers whether the list gives examples, expresses a preference or limits their choices. For a closed list, explain how to add a choice.
- Start each rule or exception bullet with a short, bold principle followed by a decision the reader can apply. If the principle fits only one task, check whether the guide should own it. If the explanation cannot distinguish two outcomes, make it more specific.
- Aim for about five rules or exceptions per list. At ten, check for overlap or task-specific detail. Check the whole standard for repetition across lists. Keep every necessary decision.

### References

- Use the Canon term for the concept and the provider’s term for its implementation. A task owns its outcome. A GitHub issue has an issue number.
- Link the first use of a term in its Canon sense to its definition. Skip ordinary uses of the same word. Use **Definitions** when readers need a group of related terms together. Keep the meaning in `definitions/` and provider mappings in the relevant reference.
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

Check the ID against the catalog. Try each extra tag as a filter. Count a guide and its advisor once. Drop unused topics, combine synonyms and look for a broader term when only one or two tasks match. Keep a small group when it answers a distinct question. Update dependent tags and filter examples together.

Verify links and local definitions in affected skill bundles. Run `$tanaab-standards-review` to check consumers against their governing standards and all applicable global standards.

## Related material

- To explain how to apply a decision in a repeatable procedure, see [Write a Canon guide](https://github.com/tanaabased/canon/blob/main/guides/docs-guide-authoring.md).
- To update a starter affected by the decision, see [Write a model template](https://github.com/tanaabased/canon/blob/main/guides/docs-template-authoring.md).
- To check whether a proposed tool change justifies switching, see [Recommend a tool change](https://github.com/tanaabased/canon/blob/main/guides/code-tool-updates.md).
