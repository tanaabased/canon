# Task Author cards

These examples use fictional data from `example/reports`. Each shows a separate request.

## Inspect an issue

> ## 🔎 ISSUE INSPECTION
>
> **[example/reports#42](https://github.com/example/reports/issues/42) · Reconcile May costs**
>
> - **Recommendation** · Split the draft and the independent review. Each has a separate owner and a checkable result.
> - **Existing work** · [#43](https://github.com/example/reports/issues/43) covers the draft. The review needs that draft first.
> - **Constraint** · Approval stays with the parent. Nothing goes to Finance yet.
>
> No changes made.

## Preview a split

> ## 📝 SPLIT PREVIEW
>
> Keep [example/reports#42](https://github.com/example/reports/issues/42) open and preserve its text and assignee.
>
> - **Reuse [#43](https://github.com/example/reports/issues/43)** · Prepare the May draft. Ready to start.
> - **Create “Check the May draft”** · Use `task.yml`, type Task, blocked by #43. Size 2, Low complexity and Medium impact for a routine check before monthly close.
>
> ```markdown
> ### What needs to be done, and why?
>
> Check the May draft against the invoice before approval.
>
> ### How will we know it is complete?
>
> The totals match or each discrepancy has an explanation.
>
> ### What constraints, inputs, or approvals should we know about?
>
> Use the approved invoice. Leave delivery to Finance on hold.
> ```
>
> Attach both as sub-issues. No changes made.

## Verify a split

> ## ✅ ISSUE SPLIT
>
> [example/reports#42](https://github.com/example/reports/issues/42) stays open for approval. Both sub-issues and their relationship are verified.
>
> - **Reused [#43](https://github.com/example/reports/issues/43)** · Prepare the May draft. Ready to start.
> - **Created [#44](https://github.com/example/reports/issues/44)** · Check the May draft. Size 2, Low complexity, Medium impact. Added #43 as its blocker.

## Draft a new issue

> ## 📝 ISSUE PREVIEW
>
> **Reconcile the May export totals** in `example/reports` using `task.yml`.
>
> ```markdown
> ### What needs to be done, and why?
>
> Compare the May CSV totals with the billing report so Finance can close the month.
>
> ### How will we know it is complete?
>
> A reconciliation lists both totals and explains any difference.
> ```
>
> - **Type** · task
> - **Labels** · `finance`
> - **Native estimates** · Size 2 and Low complexity for a single comparison. Medium impact because it affects the monthly close.
> - **Unset** · Priority and dates
>
> No changes made.

## Preview an edit

> ## 📝 ISSUE PREVIEW
>
> [example/reports#42](https://github.com/example/reports/issues/42) · Reconcile the May export totals · `task.yml`
>
> | Field      | Current | Proposed |
> | ---------- | ------- | -------- |
> | Work size  | Unset   | 2        |
> | Complexity | Unset   | Low      |
>
> The two reports use the same currency and need one comparison. Fill the two native fields. Keep the existing Medium impact, body and labels. No comment proposed.
>
> **Suggested priority** · High. Finance needs this comparison before Friday’s close and has no workaround. Leave Priority unset unless approved.
>
> No changes made.

## Open an issue

> ## ✅ ISSUE CREATED
>
> [example/reports#42](https://github.com/example/reports/issues/42) · Reconcile the May export totals
>
> - **Type** · task
> - **Labels** · `finance`
> - **Verified native fields** · Size 2 · Low complexity · Medium impact
> - **Unset** · Priority and dates

## Normalize an issue

> ## ✅ ISSUE NORMALIZED
>
> [example/reports#42](https://github.com/example/reports/issues/42) · Reconcile the May export totals
>
> | Field      | Before | After |
> | ---------- | ------ | ----- |
> | Work size  | Unset  | 2     |
> | Complexity | Unset  | Low   |
>
> The two reports use the same currency and need one comparison. Verified both native fields. Medium impact, body and labels are unchanged. No comment posted.

## Check an issue that already matches

> ## ✅ ISSUE NORMALIZED
>
> [example/reports#42](https://github.com/example/reports/issues/42) · Already up to date. Verified native size 2, Low complexity and Medium impact.

## Preview form setup

> ## 📋 ISSUE FORMS
>
> Proposed change in `example/reports` under `.github/ISSUE_TEMPLATE/`.
>
> | File         | Proposed action                | Active on `main` |
> | ------------ | ------------------------------ | ---------------- |
> | `config.yml` | Add a repository-owned chooser | No               |
> | `task.yml`   | Keep the existing form         | Yes              |
>
> The chooser would disable blank issues. The Task form would remain available.
>
> ```diff
> --- /dev/null
> +++ b/.github/ISSUE_TEMPLATE/config.yml
> @@ -0,0 +1,4 @@
> +# model-template: config.yml.mtpl.txt
> +# model-template-partials: []
> +# model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
> +blank_issues_enabled: false
> ```
>
> No changes made.

## Seed or refresh forms

> ## 📋 ISSUE FORMS
>
> Verified the changes in `example/reports` on branch `intake` under `.github/ISSUE_TEMPLATE/`.
>
> | File          | Action                               | Active on `main` |
> | ------------- | ------------------------------------ | ---------------- |
> | `bug.yml`     | Refreshed, kept the browser question | Previous version |
> | `feature.yml` | Added                                | No               |
> | `task.yml`    | Kept the local form                  | Yes              |
> | `config.yml`  | Kept the repository chooser          | Yes              |
>
> Merge `intake` to activate the new forms.

## Recover a partial result

> ## ⚠️ ISSUE INCOMPLETE
>
> Created [example/reports#42](https://github.com/example/reports/issues/42) and verified the title and body.
>
> - **Unverified** · The label update timed out.
> - **Next** · Check the saved labels on #42 before applying any missing label. Keep the existing issue.

## Report a rejected write

> ## ❌ ISSUE FAILED
>
> GitHub denied issue creation in `example/reports`. No issue was created.
>
> **Next** · Ask a maintainer to confirm issue creation access.
