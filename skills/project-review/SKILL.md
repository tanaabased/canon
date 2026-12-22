---
name: tanaab-project-review
description: Review a project's repository or selected paths with Canon advisors. Audit code, documentation, tests and configuration. Report conflicts, duplicated responsibilities and gaps in advisor coverage.
license: MIT
metadata:
  type: review
  org: tanaab
  standard: test
  owner: test
  tags: [test, review, audit, architecture, optimization]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🔎'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/project-review
---

<!--
model-template: skill-review.md.mtpl.txt
model-template-partials:
  - skill-packaged-execution.md.mtpl.txt
  - skill-output.md.mtpl.txt
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Project Review

## Modes

| Mode     | Effect                                  | Instructions      |
| -------- | --------------------------------------- | ----------------- |
| `review` | Report findings without making changes. | [Review](#review) |

Start with [Scope](#scope) and [Method](#method).

## Scope

What do the selected advisors find, how do their results fit together and what remains unchecked? Default to the whole local checkout. Honor narrower questions, paths, advisors and exclusions. Follow a dependency far enough to check a claim without expanding the audit to everything it touches.

Read applicable repository instructions and accepted decisions in `.github/OPTIMIZATION.md` or the designated equivalent when present. Note the revision and existing edits when available. Use one inventory for the review, including relevant untracked files. Count a missing item as a defect only when an applicable contract requires it. Inspect hosted settings only on explicit request for an identified repository. Leave files and external state unchanged. Skip checks that would install, generate, publish or otherwise change state.

## Method

1. [Select advisors](#select-advisors) for the caller's request.
2. [Check coverage](#check-coverage) against the requested concerns and repository inventory.
3. Run an [individual review](#individual-review) for each selected advisor that can run.
4. When two or more advisors ran, perform a [collective review](#collective-review) across their work.
5. [Reconcile findings](#reconcile-findings) and report the result.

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

For broad requests, use descriptions and search criteria to check applicability, including required but absent targets. Keep explicit filters intact when matches are sparse. Record the filters and selected names.

## Review

### Check coverage

Map each requested concern to the selected advisors' search criteria and review instructions. For a broad audit, also identify substantial work within the requested scope, such as a CLI or a test suite. When the caller limits the review to named advisors, assess only their responsibilities. Group by responsibility. A file may be covered for one concern and unchecked for another. Reading a CLI entrypoint to verify a README example doesn't assess its implementation.

Honor exclusions and skip unrelated concerns. Treat generated copies separately only when the output itself is in scope. A missing required artifact is for the responsible advisor to assess. An unmatched file alone doesn't justify a new advisor.

- If an in-scope concern has no matching advisor, identify the missing check. Suggest extending an existing advisor when it owns that responsibility or creating one for a distinct concern.
- If the right advisor lacks a `review` mode, recommend migrating it. If a filter, incomplete catalog, missing resource or unavailable evidence prevents assessment, name that limit and how to resolve it before proposing a new advisor.

Record the gap and continue independent reviews. Never replace missing checks with general advice, legacy criteria or a standalone investigation.

### Individual review

Read each selected advisor and follow its `review` mode once within the requested scope. Let it find targets, choose guidance and verify its findings. Keep the review read-only. Never run setup, normalization or another repository review.

Retain the files inspected, evidence, exclusions, gaps and optional inventory updates, including those from passing reviews. Even when checks pass, keep track of decisions other artifacts rely on, who makes them, who consumes them and what verifies them.

### Collective review

Compare evidence from different advisors. Trace architecture and test behavior where those relationships warrant it. If one side of a comparison lacks coverage, record the gap and continue with supported comparisons.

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

Compare actual checks with the original scope. Merge overlapping gaps, including skipped checks reported by advisors. Remove gaps resolved by another advisor covering the same concern. Keep any explicitly requested advisor that could not run visible. Revisit conflicting evidence with the responsible advisors. Distinguish samples from complete reviews. Count each defect once, with its evidence, impact and primary owner. Identify any unresolved ownership decision.

Merge optional updates by effective destination across advisors. Combine compatible suggestions and resolve conflicting advice with the applicable templates and project requirements. If a defect already covers the same change, keep only the defect.

Compare proposed fixes for conflicts. Where one change would resolve several findings, group the affected IDs under that change. Order fixes by dependency and payoff. Correct the source before its consumers and name a focused check for each change. Retain small, supported fixes even when they can ship together. Separate preferences from defects and explain intentional differences worth keeping.

## Output

<!-- model-template-partial: skill-output.md.mtpl.txt -->

Return the report in chat as separate Markdown cards in the order below. Use tables for summaries and inventories. Give findings and recommendations their own headings and supporting details.

### Markdown cards

Read [Format a Markdown card](./guides/docs-markdown-cards.md) and the matching [report example](./examples/cards.md) before formatting. Use only the current review's evidence. Leave an unquoted blank line between cards.

Give each finding a unique short ID. Use ❌ **Critical** for broken behavior or serious risk, ⚠️ **Improvement** for a substantive correction and ℹ️ **Minor fix** for concrete cleanup. Count each finding once where first reported. Refer to its ID elsewhere. Keep preferences and coverage gaps out of the totals. Use an unordered list in the most relevant advisor card. Start each bullet with ℹ️ **Optional update**. Exclude them from finding IDs, severity totals and numbered fixes.

1. **🔎 PROJECT REVIEW** — Lead with the target and verdict. Summarize the scope, resolved filters or named advisors, selected and completed counts, distinct files inspected and whether a collective review ran. Use paths or patterns if counts are unknown. Separate source inspection from executed checks and live evidence. Show the total findings and breakdown by severity, including collective findings. When optional updates exist, show their distinct count separately, even with zero findings.
2. **⚠️ COVERAGE GAPS** — Include only when coverage is incomplete. Use one row per distinct gap with **Concern**, **Unchecked**, **Reason** and **Next step**. Name affected paths or patterns when known. Keep these actions here, outside the numbered fixes.
3. **🔎 INDIVIDUAL REVIEWS** — When several advisors were selected, list each advisor, files inspected, result and finding count. Number the rows to match the detail cards. Files shared by advisors count once in the overall summary. Mark skipped reviews as unchecked. Give the reason in the coverage card.
4. **🔎 01 · ADVISOR NAME** — Give each advisor that assessed targets a separate numbered card. Identify the files reviewed. Give each finding an H3 with severity, ID and short title. Explain the problem, cite a path and line or verified link, and give the impact, fix and verification. Combine details for small fixes. If every applicable check passed, give the reviewed scope and **✅ All applicable checks passed.** Keep the verdict on its own line above any optional updates.
5. **🔎 COLLECTIVE REVIEW** — Include only when at least two advisors ran. Summarize the relationships examined, relevant concerns, results and related finding IDs in a table. Detail new findings as above and identify the owner. Explain important decisions worth keeping. Keep a clean result brief. If no relationships apply, say so instead of claiming checks passed.
6. **📋 RECOMMENDATIONS** — When there are actionable findings, group every ID into numbered steps in implementation order, including minor fixes. Identify dependencies, independent work and completion checks. Confirm the review made no changes.

When gaps remain, lead with **🔎 PROJECT REVIEW INCOMPLETE** and follow it with the coverage card. Keep supported findings. Never mark an incomplete or skipped review as passed. If gaps prevented every advisor from running, stop after the coverage card. If the selected advisors have no applicable targets and no gaps remain, explain why in the summary alone. If the target itself is inaccessible, return only **❌ PROJECT REVIEW FAILED** with the cause and recovery step.

<!-- /model-template-partial -->
