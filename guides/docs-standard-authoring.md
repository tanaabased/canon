---
standard: docs
owner: docs
tags: [docs, standards]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
canon-partials: []
-->

# Write a Canon standard

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A standard lets people working on different tasks make the same decision. For example, a release author and a publishing workflow must agree on which npm channel a GitHub release updates. Otherwise a correctly prepared release can reach the wrong users.

## Steps

1. Name the decision, two consumers that depend on it and what would break if they disagreed. If one guide or template can serve every use, keep the decision there.
2. Compare the decision with **Scope** in the [existing standards](../standards/). Update the owner when one fits. Create a domain only when the decision needs a distinct owner.
3. Use the [standard template](../templates/standard.md.mtpl.txt) for `standards/<domain>.md`. Preserve existing IDs and apply the [editorial status](./docs-guide-authoring.md#editorial-status) independently of downstream work.
4. Trace the decision through [standards compliance](../standards/reviews.md#standards-compliance). For an adopted change, update affected guidance and examples together. If the decision itself is unsettled, flag it for review before changing consumers.

## Rules

- Keep one authoritative home for a decision. A portable guide may repeat enough for someone to finish its task independently. Keep installation commands, detailed procedures and troubleshooting in the guide.
- Make each decision testable against a real result. Distinguish a requirement from a default a project can reasonably override. Keep proposals in `ideas/`. Editorial status tells readers how far the document has progressed.
- Keep `global: true` on the standard alone. Reserve it for decisions every compliance review should consider, such as naming. A widely used tool can still have a narrow scope.
- Link a shared term where its meaning affects a decision. Use **Definitions** for a group of related terms. Keep the meaning in `definitions/` and provider mappings in the relevant reference. Mirror linked definitions in each skill that bundles the standard.
- Treat consumer examples as leads. Discover the rest through declared standards and actual references. Check a template directly when changing its defaults could change the result even if the guide stayed the same.

## Examples

### A default with an exception

An excerpt from a naming standard can state the decision in one sentence.

> Use kebab-case for project-owned filenames unless the surrounding convention, language or host requires a different spelling.

A reviewer should preserve `SKILL.md` and flag an unexplained `NewGuide.md` in a directory of kebab-case guides.

### A shared workflow

The release author selects a revision before publication. Publishers build from that revision even if a branch moves. That ordering belongs in the standard because separate consumers must agree on it. The commands for preparing a release belong in its guide.

## Verification

Try the standard on two independent consumers and one exception or unrelated target. For each, identify the applicable heading, the evidence and the expected outcome. If you need an unstated rule to decide the result, narrow the scope or clarify the decision.

Check the ID and tags against the catalog, then follow links from the source and any skills that bundle it. Check that a domain-filtered review still considers applicable global decisions without expanding its targets.
