---
name: tanaab-standards-review
description: Audit Canon standards and their consumers for compliance with domain and global rules. Trace conflicts and gaps across guides, skills and templates.
license: MIT
metadata:
  type: review
  org: tanaab
  standard: test
  owner: test
  tags: [test, review, standards]
  status: complete
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🔎'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/standards-review
---

<!--
model-template: skill-review.md.mtpl.txt
model-template-partials:
  - skill-packaged-execution.md.mtpl.txt
  - skill-output.md.mtpl.txt
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Standards Review

## Modes

| Mode     | Effect                                  | Instructions      |
| -------- | --------------------------------------- | ----------------- |
| `review` | Report findings without making changes. | [Review](#review) |

Start with [Scope](#scope) and [Method](#method).

## Scope

Does each selected standard stay within its scope, and do its consumers follow its decisions? Default to the full catalog and the current Canon checkout, including relevant uncommitted work. Honor the requested revision, paths, domains, owners, tags and exclusions. Keep the review read-only. Do not run setup, normalization or other reviews.

## Method

1. [Select standards](#select-standards) and record the catalog, scope and limits.
2. [Check scope](#check-scope) for each selected standard, including every global standard, then [find consumers](#find-consumers) and [identify criteria](#identify-criteria) for each target.
3. Run an [individual review](#individual-review) for each applicable standard.
4. [Compare related results](#collective-review) wherever consumers or standards share a decision.
5. [Reconcile findings](#reconcile-findings) and report what remains unchecked.

## Review

### Select standards

Read the full target catalog in `standards/*.md` once. Index by front matter `id`, which can differ from the filename. Keep the full list of `global: true` standards before filtering. Never substitute the skill's bundled resources for the catalog. If no catalog is available, report the coverage gap and stop. If it is incomplete, state which comparisons remain unverified, including unknown globals.

- For a domain, start with guides' `standard` and skills' `metadata.standard` and include other material that applies the decision directly. A request for a global standard starts with every target within the caller’s limits. If the caller requests only one decision, focus on it and the global checks.
- For owner or tag filters, use guide front matter or skill `metadata`. Use the catalog's topics for domain requests and consumer tags for requests about tagged artifacts. Combine alternative subjects by union and qualifiers by intersection.
- Respect path limits throughout. Read outside them to verify a claim without adding those files as review targets. Distinguish a valid filter with no matches from an unknown ID or missing evidence.

### Check scope

Read the first sentence of **Scope** on its own. Flag an opening that gives one piece of advice or leaves readers guessing what the standard covers. Name the missing subject.

Compare each section with **Scope** once per standard, even if no downstream files match. Identify the independent consumers that need to agree and what would break if they differed. Check that defined terms keep their meaning across the standard and the provider-specific guidance.

When two standards cover the same decision, keep the local application or exception. Flag a restatement if a link to the owning section would suffice. Verify that the linked section answers the reader’s question. A global standard applies even when unlinked.

Check individual sentences and links even in a section that belongs. Separate adoption from implementation. If removing a sentence leaves the shared decision clear, flag redundant setup steps, template defaults or detours into other tasks. Keep scope navigation, necessary examples, exceptions and context needed to apply the decision. One command illustrating a shared prerequisite can stay. Never run it during review.

Cite the passage, explain why it belongs elsewhere and name its owner. Check neighboring standards for shared decisions, guides for task steps, templates for generated details, references for lookups and skills for agent instructions. Verify the destination before recommending a cut. If it lacks the detail, recommend moving it first. A rule repeated downstream for standalone use can still belong in the standard.

Report misplaced content against the source. Do not enforce it as policy unless the appropriate owner confirms the decision. If the scope is missing or ambiguous, report a gap and continue with independent checks. Leave template conformance and edits to `tanaab-standard-advisor`.

### Find consumers

Use one inventory of the following locations where present. Include explicit targets elsewhere. Resolve mirrors to their source and count it once. Check a distributed result separately when rendering, packaging or local changes could affect the decision.

| Where to look                            | What to trace                                                                            |
| ---------------------------------------- | ---------------------------------------------------------------------------------------- |
| `standards/`                             | How each selected standard applies global decisions in its own text and rules.           |
| `guides/`, `skills/`                     | Guide front matter, skill metadata, instructions, companion files and local resources    |
| `templates/`, `examples/`, `references/` | Defaults, partials, examples and contracts that readers or tools rely on                 |
| Root files, `docs/`, `.github/`          | Project instructions, documentation, configuration, forms and workflows                  |
| `definitions/`, `values/`                | Shared meaning and context. Check these as consumers only where a decision governs them. |

Follow references into code, tests and other resources when they determine the result. Exclude proposals, dependencies and disposable output. Treat linked skills and guides as leads wherever they appear. Empty cells and omitted columns are valid. Look for direct uses even without metadata or a backlink.

When a target reveals an additional governing standard, check that standard’s scope before using it. Keep the original target set.

### Identify criteria

Match each target's `standard` to its governing ID. The `owner` maintains the material and can differ. Check other domains governing the artifact or a shared resource. For unmarked material, use its purpose, references and the standards' scopes.

Apply every global standard to every selected target, even under narrow filters. Record when a check is inapplicable. Loading a standard as a rulebook does not add it to the target set.

Review each in-scope standard as a consumer of every applicable global standard except itself. For example, check tool names in prose, headings, tables and examples against Naming, even when all linked identifiers are correct. Check the ownership, placement and sharing the standard prescribes against Projects.

Read the `<!-- canon-section: inventory -->` comment below a descriptive H2 as the role of that section through the next H2. Use the same convention for `rules` and `exceptions`. Check every occurrence, regardless of heading title.

| Role         | What to compare                                                                                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `inventory`  | Check choices and uses against each applicable decision. Only a stated restriction excludes alternatives. Never infer one from preferences, examples or row count. |
| `rules`      | Check the required outcomes, defaults and ordering against observable results.                                                                                     |
| `exceptions` | Apply shared exceptions and any conditions beside the original decision before judging differences.                                                                |

Compare terms throughout the selected material with the relevant entries in `definitions/`, even when unlinked. Flag conflicting meanings. For example, a task owns its outcome and a GitHub issue records it. In standards, suggest a missing link at the first use of a defined concept as a minor fix. Skip ordinary uses of the same word.

For unmarked or mislabeled sections, use only unambiguous decisions. Report uncertain interpretations as gaps. Never infer a requirement from an example, a caveat or a list of consumers.

Editorial status describes the document's progress. Use explicit decisions even during revision. Exclude proposals, illustrative choices and scope-only drafts. When adoption or precedence is unclear, report the decision needed instead of enforcing an assumption.

### Individual review

Check each applicable decision once per target. Compare the promised outcome to the guidance, effective defaults and observable result. Follow a consequential choice through any template, partial and rendered example. Check for omissions, contradictions, stale copies and independent rules that could drift. Keep justified exceptions and useful repetition.

If a standard is missing, unreadable or has a duplicate ID, identify affected targets and skip only checks that depend on resolving it. Treat missing evidence or unclear requirements as coverage gaps. An absent required artifact is a finding when the requirement and absence are both established.

### Collective review

Compare consumers of the same decision and standards governing the same result, including passing checks. Trace a real handoff. Where a standard delegates a task, check that the reference explains when to follow it and reaches the owner. Can someone follow both instructions, reach the intended result and change the decision in one authoritative place? Check who owns each responsibility, who assumes another party handles it and where a change could fail to propagate. Test apparent conflicts against exceptions and counterexamples. Cite both sides when standards disagree and leave the policy choice open.

### Reconcile findings

Recheck scope, exclusions, globals and skipped comparisons once. Distinguish sampling from full coverage. Count a shared cause once, retain all affected targets and separate supported findings from gaps. Identify whether to correct a consumer, clarify an existing standard or establish a missing decision. Recommend changes in dependency order, with a focused verification for each. Never change policy during review.

## Output

<!-- model-template-partial: skill-output.md.mtpl.txt -->

Report in chat. Cite the governing heading and exact source or consumer evidence, impact, owner and proposed correction for each finding. Use ❌ **Critical** for broken behavior or serious risk, ⚠️ **Improvement** for substantive corrections and ℹ️ **Minor fix** for concrete cleanup. Give each finding one ID. Exclude preferences and gaps from totals.

### Markdown cards

Read [Format a Markdown card](./guides/docs-markdown-cards.md) before formatting. Consult the matching [report example](./examples/cards.md). Use current evidence and verified paths. Leave an unquoted blank line between cards.

1. **🔎 STANDARDS REVIEW** — Verdict, scope, filters, global standards, distinct targets, sampling and severity counts. Append **INCOMPLETE** when gaps remain.
2. **⚠️ COVERAGE GAPS** — Only for unresolved gaps. State the skipped check, affected targets and how to close it. Stop here if no checks could run.
3. **🔎 INDIVIDUAL REVIEWS** — Summarize per-standard coverage, results and counts in a table. Identify inapplicable checks. Use a separate **🔎 DOMAIN** card for each standard with findings. Distinguish the standard’s own scope findings from downstream violations.
4. **🔎 COLLECTIVE REVIEW** — Only for shared decisions or handoffs. Describe the relationship, result and any new findings. Refer to existing IDs.
5. **📋 RECOMMENDATIONS** — Only for actionable findings. Group IDs by fix and give the order and verification.

For a clean review, use a brief summary with the checks passed. When no consumers match, report any source findings or gaps first. Otherwise explain the selection and scope checks in the summary alone. If the checkout itself is inaccessible, return only **❌ STANDARDS REVIEW FAILED** with the cause and next step.

<!-- /model-template-partial -->

## Related skills

- To review a single standard or make an explicitly approved revision, use `$tanaab-standard-advisor`.
- To inspect project files with the relevant advisors, use `$tanaab-project-review`.
