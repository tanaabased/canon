---
name: tanaab-project-review
description: Review a project or selected paths with Canon’s checklist and advisors. Check naming, ownership, code, docs, tests and config for conflicts and coverage gaps.
license: MIT
metadata:
  type: review
  org: tanaab
  standard: test
  owner: test
  tags: [test, review]
  status: complete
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

Use `review` for everyday feedback. Add `enforce` or ask for a full Canon compliance check to assess every applicable requirement in scope. Both are read-only. Requesting more detail changes the report only. Start with [Scope](#scope) and [Method](#method).

## Scope

Which project requirements hold, where do they conflict and what remains unchecked? Default to the whole local checkout. Honor narrower questions, paths, advisors and exclusions. Follow a dependency far enough to check a claim without expanding the audit to everything it touches.

Read applicable repository instructions and accepted decisions in `.github/OPTIMIZATION.md` or the designated equivalent when present. Note the revision and existing edits when available. Use one inventory for the review, including relevant untracked files. Count a missing item as a defect only when an applicable contract requires it. Inspect hosted settings only on explicit request for an identified repository. Leave files and external state unchanged. Skip checks that would install, generate, publish or otherwise change state.

## Method

1. Select [advisors](#select-advisors) by scope. Start both reviews with the ordinary checks in the [project review checklist](./references/project-review.md).
2. [Check coverage](#check-coverage) against the requested concerns and repository inventory.
3. Run an [individual review](#individual-review) for each selected advisor that can run.
4. When two or more advisors ran, perform a [collective review](#collective-review) across their work. Record the ordinary findings and recommendations before checking adoption.
5. With `enforce`, extend that review to every remaining scoped check and complete the [project and naming inventories](./references/project-review.md#project-and-naming-inventories). [Reconcile findings](#reconcile-findings) and report once.

### Select advisors

Start with the caller's paths, exclusions, named advisors and requested subjects. Use the host's catalog or the Canon collection explicitly supplied for review. Read the candidates' `SKILL.md` front matter. Keep `metadata.type: advisor` and select one copy per public name from the chosen source. A skill file in the audited repository is a review target unless the caller selected that collection as the source.

Translate the request into filters on `standard` (governing domain), `owner` (maintaining domain) and `tags` (topics). Honor explicit names and filters. Combine separate areas by union and qualifiers by intersection. Use the catalog's actual IDs.

| Request          | Selection                                                                                |
| ---------------- | ---------------------------------------------------------------------------------------- |
| Review the repo  | All applicable advisors within scope                                                     |
| Code and docs    | `standard` is `code` or `docs`                                                           |
| Docs-owned work  | `owner` is `docs`                                                                        |
| Frontend         | `tags` includes `frontend`                                                               |
| TypeScript CLIs  | `tags` includes both `cli` and `typescript`                                              |
| Review our tests | Include the `test` standard and advisors whose search criteria cover the requested tests |

For broad requests, use descriptions and search criteria to check applicability, including required but absent targets. Keep explicit filters intact when matches are sparse. Record the filters and selected names.

## Review

### Check coverage

Map concerns to checks, targets and the selected advisors’ search criteria. The ordinary checks are a starting point. Never use them to drop an advisor, skip its template comparisons or suppress a recommendation. With `enforce`, include absent requirements even when an advisor found no targets.

Apply [Projects](./standards/projects.md) and [Naming](./standards/naming.md) to the work inspected. For an explicit inventory, use the relevant checklist tables. Keep supporting checks inside the requested groups.

Assess project-wide rules and operation-owned criteria directly from read-only evidence. Use advisor results for the checks they own.

For a broad audit, also identify substantial work within the requested scope, such as a CLI or a test suite. For named advisors or explicit catalog filters, assess only the selected responsibilities. Group by responsibility. A file may be covered for one concern and unchecked for another. Reading a CLI entrypoint to verify a README example doesn't assess its implementation.

Honor exclusions and skip unrelated concerns. Treat generated copies separately only when the output itself is in scope. Route a missing required artifact to its owner. An unmatched file alone doesn't justify a new advisor.

- If an in-scope concern needs an advisor and none matches, identify the missing check. Suggest extending an existing advisor when it owns that responsibility or creating one for a distinct concern.
- If the right advisor lacks a `review` mode, recommend migrating it. If a filter, incomplete catalog, missing resource or unavailable evidence prevents assessment, name that limit and how to resolve it before proposing a new advisor.

Record the gap and continue independent reviews. Never replace missing checks with general advice, legacy criteria or a standalone investigation.

### Individual review

Read each selected advisor and follow its `review` mode once within the requested scope. Let it find targets, choose guidance and verify its findings. Keep the review read-only. Never run setup, normalization or another repository review.

For public interfaces, trace a caller through the declared contract, implementation and tests. Where options change the shape of a result, compare each distinct shape with the public type and the operations it promises callers. Group equivalent cases. Retain the files inspected, evidence, exclusions, gaps and optional inventory updates, including those from passing reviews. Even when checks pass, keep track of decisions other artifacts rely on, who makes them, who consumes them and what verifies them.

### Collective review

1. **Find relationships.** Connect shared decisions, dependencies and handoffs across advisors, including passing checks. For skills and guides in scope, check every declared handoff against what the destination actually covers. Compare routes for the same task, including inline instructions. Skills and guides can offer different follow-ups. Flag work both sides assume the other handles. If nothing connects, say so and stop this pass.
2. **Trace a real use.** Prioritize the caller's question, consequential failures and widely shared dependencies. Follow the implementation and its tests through to the user-visible result. Where relevant, trace a retry or recovery and a change that requires coordinated updates. Distinguish observations from predictions.
3. **Check both sides.** Apply the relevant questions below to the evidence, even when the reports agree. Record missing evidence as a gap and continue independent comparisons.
4. **Challenge the conclusion.** Look for counterexamples and deliberate differences in versions, environments or permissions. Distinguish caller permissions from delegated access. Check dynamic and generated consumers before recommending removal. Explain the tradeoff and how to verify the change.

| Concern      | Questions                                                                                                                                                                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Ownership    | Who owns each decision? Prefer one appropriate owner and one authoritative source. Where ownership is shared, who decides what and how are conflicts resolved? Distinguish distributed copies from independent authorities.                            |
| Consistency  | Do promises, inputs, defaults, outputs and behavior agree under the same conditions? Could the governing guidance itself be stale?                                                                                                                     |
| Completeness | Can someone finish the task across handoffs? Where could a required value, resource, permission or recovery step go missing?                                                                                                                           |
| Cohesion     | What changes together? Would moving a responsibility reduce coordination or keep independent work from having to change together?                                                                                                                      |
| Simplicity   | What could be removed, combined or reused while preserving behavior? Compare the work saved with the new dependencies, configuration and maintenance that would result.                                                                                |
| Verification | What failure would each check catch? Would the check pass with a plausible defect, such as an unwanted sort when the fixture is already sorted? Before dropping a check, show where its protection remains. Distinguish measured costs from estimates. |

### Reconcile findings

Compare the inventory with actual coverage. Carry ordinary findings and recommendations into the enforced report. Explain any withdrawal with stronger evidence. Reuse current results and revisit only missed targets, contradictory results and affected callers. Stop when each scoped check has a supported result or another pass adds no evidence. Record remaining unknowns as coverage gaps. Never loop to clear a confirmed defect or run a correction.

For each check and target, record **Verified**, **Needs work**, **Exception**, **N/A** or **Unchecked**. Count it once. If a confirmed defect also has missing evidence, count it under **Needs work** and report the unchecked part in coverage gaps. Keep supporting evidence and link each defect to its finding ID. A check can have several findings and one finding can explain several failed checks.

Merge overlapping gaps, including skipped advisor checks needed for the requested claims. Report excluded checks as scope limits. Remove gaps resolved by another advisor covering the same concern. Keep any explicitly requested advisor that could not run visible. Revisit conflicting evidence with the responsible advisors. Distinguish samples from complete reviews. Count each defect once, with its evidence, impact and primary owner. Identify any unresolved ownership decision.

Keep supported findings in both reviews, including maintainability improvements and minor fixes. A working implementation can still need improvement. Preserve host requirements, published interfaces and deliberate exceptions. Cite the reason the project must or explicitly chose to keep a difference. An instruction to keep specs in `test/` describes the current layout. Only a specific constraint or approved exception exempts it from adoption.

- **Review.** Recommend migrating a working legacy convention as an optional update. Explain the benefit and what must change with it. Keep broken behavior, concrete maintenance problems and unmet requirements as findings. A missing mandatory artifact such as a Tanaab project’s `SECURITY.md` is a finding even if seeding it requires approval.
- **With `enforce`.** Report each unmet applicable Canon requirement as a finding, even when the project consistently follows an older convention. Identify adoption work separately from breakage. Cite conflicting local instructions and flag any decision needed. Optional adoption stays optional.

Merge optional updates by effective destination across advisors. Combine compatible suggestions and resolve conflicting advice with the applicable templates and project requirements. If a defect already covers the same change, keep only the defect.

Compare proposed fixes for conflicts. Where one change would resolve several findings, group the affected IDs under that change. Order fixes by dependency and payoff. Correct the source before its consumers and name a focused check for each change. Retain small, supported fixes even when they can ship together. Separate preferences from defects and explain intentional differences worth keeping.

## Output

<!-- model-template-partial: skill-output.md.mtpl.txt -->

Return the report in chat as separate Markdown cards in the order below. Use tables for summaries and inventories. Give findings and recommendations their own headings and supporting details.

### Markdown cards

Read [Format a Markdown card](./guides/docs-markdown-cards.md) before formatting. Consult the matching [report example](./examples/cards.md). Use only the current review's evidence. Leave an unquoted blank line between cards.

Give each finding a unique short ID. Keep finding IDs distinct from check IDs in the report. Use ❌ **Critical** for broken behavior or serious risk, ⚠️ **Improvement** for a substantive correction and ℹ️ **Minor fix** for concrete cleanup. Count each finding once where first reported. Refer to its ID elsewhere. Keep preferences and coverage gaps out of the totals. For optional updates, use an unordered list in the relevant advisor or direct check card. Start each bullet with ℹ️ **Optional update**. Exclude them from finding IDs, severity totals and numbered fixes.

1. **🔎 PROJECT REVIEW** — Lead with the target and verdict. Identify enforced reviews. Summarize the scope, resolved filters or named advisors, selected and completed counts, distinct files inspected and whether a collective review ran. Use paths or patterns if counts are unknown. Separate source inspection from executed checks and live evidence. Show the total findings and breakdown by severity, including direct and collective findings. When optional updates exist, show their distinct count separately, even with zero findings.
   - With `enforce` or on request, include a table of check counts by group and status. Use the checklist group numbers and names. Omit empty columns. For one group summarize the checks in one line. Omit the group breakdown when no checklist rows apply. Keep these counts separate from finding totals.
2. **⚠️ COVERAGE GAPS** — Include only when coverage is incomplete. Use one row per distinct gap with **Concern**, **Unchecked**, **Reason** and **Next step**. Name affected paths or patterns when known. Keep these actions here, outside the numbered fixes.
3. **Checklist groups** — With `enforce` or on request, show every scoped row by numbered group with **Check**, **Applies**, **Status** and **Evidence**. Otherwise show group cards only for direct findings or suggestions. Detail direct findings below the table. Refer to advisor and collective findings by ID without repeating them.
4. **🔎 INDIVIDUAL REVIEWS** — For multiple advisors, give each a numbered row with files inspected, result and finding count. Count shared files once overall. Mark skipped reviews as unchecked and explain gaps in the coverage card. Summarize passing checks here, or in the opening card for one advisor. Retain paths or patterns when omitting a detail card.
5. **🔎 01 · ADVISOR NAME** — Show a card for each advisor with findings or optional updates. Include passing advisors without updates only on request. Keep the advisor's row number and identify the files reviewed. Give each finding an H3 with severity, ID and short title. Cite a path and line or verified link and explain the impact, fix and verification. Combine details for small fixes. If all applicable checks passed, say so on its own line above any optional updates.
6. **🔎 COLLECTIVE REVIEW** — Include only when at least two advisors ran. Summarize the relationships examined, relevant concerns, results and related finding IDs in a table. Detail new findings as above and identify the owner. Explain important decisions worth keeping. Keep a clean result brief. If no relationships apply, say so instead of claiming checks passed.
7. **📋 RECOMMENDATIONS** — When there are actionable findings, group every ID into numbered steps in implementation order, including minor fixes. Identify dependencies, independent work and completion checks. Confirm the review made no changes.

When gaps remain, lead with **🔎 PROJECT REVIEW INCOMPLETE** and follow it with the coverage card. Keep supported findings. Never mark an incomplete or skipped review as passed. A compact report can group IDs with the same outcome. Keep unresolved IDs visible. Derive totals from the final rows. If gaps prevent all checks, stop after the coverage card. If nothing applies and no gaps remain, explain why in the summary alone. If the target or checklist is unreadable, return only **❌ PROJECT REVIEW FAILED** with the cause and recovery step.

<!-- /model-template-partial -->

## Related skills

- To plan or apply a migration using these checks, use `$tanaab-project-migrator`.
- To check how Canon’s standards apply across its own materials, use `$tanaab-standards-review`.
- To review one pull request against its scope and current checks, use `$tanaab-pull-request-review`.
