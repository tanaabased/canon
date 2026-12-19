# Task Author cards

These examples use fictional data from `example/reports`. Each shows a separate request.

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
> - **Estimates** · Size 2 and Low complexity for a single comparison. Medium impact because it affects the monthly close.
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
> The two reports use the same currency and need one comparison. Keep the body and labels unchanged. No comment proposed.
>
> No changes made.

## Open an issue

> ## ✅ ISSUE CREATED
>
> [example/reports#42](https://github.com/example/reports/issues/42) · Reconcile the May export totals
>
> - **Type** · task
> - **Labels** · `finance`
> - **Fields** · Size 2 · Low complexity · Medium impact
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
> The two reports use the same currency and need one comparison. Verified both fields. The body and labels are unchanged. No comment posted.

## Check an issue that already matches

> ## ✅ ISSUE NORMALIZED
>
> [example/reports#42](https://github.com/example/reports/issues/42) · Already up to date.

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
> @@ -0,0 +1,3 @@
> +# canon-template: config.yml.mtpl.txt
> +# canon-partials: []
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
