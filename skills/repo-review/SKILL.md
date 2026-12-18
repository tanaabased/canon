---
name: tanaab-repo-review
description: Review a repository, its architecture or its tests. Use Canon advisors and direct evidence to find conflicting requirements, duplicated responsibilities and missing coverage. Use for a read-only audit or improvement plan.
license: MIT
metadata:
  type: review
  org: tanaab
  standard: review
  owner: review
  tags: [review, audit, architecture, optimization]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🔎'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/repo-review
---

<!--
canon-template: skill-review.md.txt
canon-partials:
  - skill-packaged-execution.md.txt
  - skill-output.md.txt
-->

# Repo Review

## Modes

| Mode     | Effect                                  | Instructions      |
| -------- | --------------------------------------- | ----------------- |
| `review` | Report findings without making changes. | [Review](#review) |

Start with [Scope](#scope) and [Method](#method).

## Scope

What needs attention in the requested repository, and who owns the fix? Default to the whole local checkout. Honor narrower questions, paths, advisors and exclusions. Follow a dependency far enough to check a claim without expanding the audit to everything it touches.

Read applicable repository instructions and accepted decisions in `.github/OPTIMIZATION.md` or the designated equivalent when present. Note the revision and existing edits when available. Use one inventory for the review, including relevant untracked files. Count a missing item as a defect only when an applicable contract requires it. Inspect hosted settings only on explicit request for an identified repository. Leave files and external state unchanged. Skip checks that would install, generate, publish or otherwise change state.

## Method

1. [Select advisors](#select-advisors) for the caller's request.
2. Run an [individual review](#individual-review) for each selected advisor that can run. [Investigate directly](#direct-review) where the requested behavior still needs evidence, even if no advisor can run.
3. When two or more advisors ran, perform a [collective review](#collective-review) across their work.
4. [Reconcile findings](#reconcile-findings) and report the result.

### Select advisors

Start with the caller's paths, exclusions, named advisors and requested subjects. Use the host's catalog or the Canon collection explicitly supplied for review. Read the candidates' `SKILL.md` front matter. Keep `metadata.type: advisor` and select one copy per public name from the chosen source. A skill file in the audited repository is a review target unless the caller selected that collection as the source.

Translate the request into filters on `standard` (governing domain), `owner` (maintaining domain) and `tags` (topics). Honor explicit names and filters. Combine separate areas by union and qualifiers by intersection. Use the catalog's actual IDs.

| Request            | Selection                                                                                |
| ------------------ | ---------------------------------------------------------------------------------------- |
| Review the repo    | All applicable advisors within scope                                                     |
| Code and docs      | `standard` is `code` or `docs`                                                           |
| Docs-owned work    | `owner` is `docs`                                                                        |
| Frontend           | `tags` includes `frontend`                                                               |
| Backend JavaScript | `tags` includes both `backend` and `javascript`                                          |
| Review our tests   | Include the `test` standard and advisors whose search criteria cover the requested tests |

For broad requests, use descriptions and search criteria to check applicability, including required but absent targets. Keep explicit filters intact when matches are sparse. Record the resolved filters, selected names and any uncovered subjects. Flag incomplete catalogs, unreadable skills and missing review modes. Continue with the remaining advisors.

## Review

### Individual review

Read each selected advisor and follow its `review` mode once within the requested scope. Let it find targets, choose guidance and verify its findings. Keep the review read-only. Never run setup, normalization or another repository review.

Retain the files inspected, evidence, exclusions and gaps. Even when checks pass, keep track of decisions other artifacts rely on, who makes them, who consumes them and what verifies them.

### Direct review

For a repository audit or a question about behavior, check what the individual reviews left uncovered. Stay within explicit filters. If the caller requested only particular advisors, report missing coverage instead of substituting a direct check. Never count direct work as an advisor run.

Start with the observable contract. Read applicable local guidance and any relevant owner criteria, including legacy Review Criteria. Trace evidence in the implementation and its consumers. Report unavailable criteria separately from what the evidence establishes.

- **Architecture.** Follow a real operation from entrypoint through decisions and state changes to the result. Trace a failure and a representative change. Show where coupling spreads either one. Check dynamic callers and deliberate boundaries before proposing a move or deletion. File size and import cycles alone don't establish a defect.
- **Tests.** Group checks by the behavior they protect. Try a plausible wrong result against the fixture and assertion. Check what mocks bypass and what only an installed journey can prove. Assess flaky dependencies and maintenance costs. Distinguish local feedback from hosted runtime and measured cost from estimates. Before consolidating tests, name the remaining protection.
- **Repository.** Compare the promised workflows with what users can actually install, run and verify. Check required but absent pieces, competing owners and the compatibility of proposed tooling changes. Revisit accepted tradeoffs only when the evidence or constraints have changed.

### Collective review

1. **Find relationships.** Group evidence across advisors by shared decisions, dependencies, handoffs and overlapping responsibilities. Include successful checks. Look for obligations each side assumes the other handles. Follow actual relationships instead of comparing every pair of advisors. If none connect, say so and stop this pass.
2. **Trace representative scenarios.** Prioritize the caller's question, consequential failures, widely used dependencies and changes that require coordination. Follow a real use from entrypoint to observable result, including what reaches the user. Where relevant, trace a failure through recovery or retry, then follow a realistic change through the places that would need updating. Distinguish observed results from predictions.
3. **Assess each relationship.** Use the relevant questions below. Check the underlying evidence on both sides, even when the individual reports agree.
4. **Challenge the conclusion.** Check local decisions and look for counterexamples, overlooked consumers and intentional differences in permissions, versions or environments. Distinguish what a caller may do from what the delegated service does on its behalf. Check dynamic and generated uses before recommending removal. Explain what a change would improve, what it might lose and how to verify the result. Leave unresolved comparisons open when evidence is missing.

| Concern      | Questions                                                                                                                                                                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Ownership    | Who owns each decision? Prefer one appropriate owner and one authoritative source. Where ownership is shared, who decides what and how are conflicts resolved? Distinguish distributed copies from independent authorities.                            |
| Consistency  | Do promises, inputs, defaults, outputs and behavior agree under the same conditions? Could the governing guidance itself be stale?                                                                                                                     |
| Completeness | Can someone finish the task across handoffs? Where could a required value, resource, permission or recovery step go missing?                                                                                                                           |
| Cohesion     | What changes together? Would moving a responsibility reduce coordination or keep independent work from having to change together?                                                                                                                      |
| Simplicity   | What could be removed, combined or reused while preserving behavior? Compare the work saved with the new dependencies, configuration and maintenance that would result.                                                                                |
| Verification | What failure would each check catch? Would the check pass with a plausible defect, such as an unwanted sort when the fixture is already sorted? Before dropping a check, show where its protection remains. Distinguish measured costs from estimates. |

### Reconcile findings

Check the original request against actual coverage. Reuse completed work and revisit only gaps or conflicting evidence. Distinguish samples from complete reviews. Count each defect once, with its evidence, impact and primary owner. Identify any unresolved ownership decision.

Compare proposed fixes for conflicts. Where one change would resolve several findings, group the affected IDs under that change. Order fixes by dependency and payoff. Correct the source before its consumers and name a focused check for each change. Retain small, supported fixes even when they can ship together. Separate preferences from defects and explain intentional differences worth keeping.

## Output

<!-- canon-partial: skill-output.md.txt -->

Return the report in chat as separate Markdown cards in the order below. Use tables for summaries and inventories. Give findings and recommendations their own headings and supporting details.

### Markdown cards

Read [Format a Markdown card](./guides/docs-markdown-cards.md) and the matching [report example](./examples/cards.md) before formatting. Use only the current review's evidence. Leave an unquoted blank line between cards.

Give each finding a unique short ID. Use ❌ **Critical** for broken behavior or serious risk, ⚠️ **Improvement** for a substantive correction and ℹ️ **Minor fix** for concrete cleanup. Count each finding once where first reported. Refer to its ID elsewhere. Keep preferences and coverage gaps out of the totals.

1. **🔎 REPO REVIEW** — Lead with the target and verdict. Summarize the scope, resolved filters or named advisors, selected and completed counts, distinct files inspected and whether a collective review ran. Use paths or patterns if counts are unknown. Separate source inspection from executed checks and live evidence. Show the total findings and breakdown by severity, including collective findings.
2. **🔎 INDIVIDUAL REVIEWS** — When several advisors were selected, list each advisor, files inspected, result and finding count. Number the rows to match the detail cards. Files shared by advisors count once in the overall summary. Mark skipped reviews as unchecked with the reason.
3. **🔎 01 · ADVISOR NAME** — Give each advisor that ran a separate numbered card. Use the same format for direct findings under their subject (for example, **🔎 01 · TESTS**). Identify the files reviewed. Give each finding an H3 with severity, ID and short title. Explain the problem, cite a path and line or verified link, and give the impact, fix and verification. Combine details for small fixes. If every applicable check passed, keep the card to the reviewed scope and **✅ All applicable checks passed.** Add at most one short sentence about what passed.
4. **🔎 COLLECTIVE REVIEW** — Include only when at least two advisors ran. Summarize the relationships examined, relevant concerns, results and related finding IDs in a table. Detail new findings as above and identify the owner. Explain important decisions worth keeping. Keep a clean result brief. If no relationships apply, say so instead of claiming checks passed.
5. **📋 RECOMMENDATIONS** — When there are actionable findings, group every ID into numbered steps in implementation order, including minor fixes. Identify dependencies, independent work and completion checks. Confirm the review made no changes.

Use **🔎 REPO REVIEW INCOMPLETE** for missing coverage. Keep supported findings and identify the affected checks and next safe action. Never mark an incomplete or skipped review as passed. Stop after the summary only if no applicable review could run. If the target itself is inaccessible, return only **❌ REPO REVIEW FAILED** with the cause and recovery step.

<!-- /canon-partial -->
