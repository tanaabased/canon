# Milestone Author cards

These examples use fictional data from `example/reports`. Each shows a separate request.

## Inspect

> ## 🎯 MILESTONE STATUS
>
> [Export selected rows](https://github.com/example/reports/milestone/4) · **Open · 3 issues · 3 remaining**
>
> | Issue                                                                | Status     | Blocked by                                          |
> | -------------------------------------------------------------------- | ---------- | --------------------------------------------------- |
> | [#12 Define row order](https://github.com/example/reports/issues/12) | 🟢 Ready   | —                                                   |
> | [#18 Export CSV](https://github.com/example/reports/issues/18)       | 🔴 Blocked | [#12](https://github.com/example/reports/issues/12) |
> | [#19 Export JSON](https://github.com/example/reports/issues/19)      | 🔴 Blocked | [#12](https://github.com/example/reports/issues/12) |
>
> **Next up** · Settle row order in #12 so both exporters can proceed in parallel.

## Ready to close

> ## 🎯 MILESTONE STATUS
>
> [Export selected rows](https://github.com/example/reports/milestone/4) · **Open · 5 issues · 0 remaining**
>
> - ✅ 3 completed
> - ⚪ 1 duplicate
> - ⚪ 1 not planned
>
> All issues are closed. Want me to close it?

## Plan

> ## 📋 MILESTONE PLAN
>
> **Export selected rows** would deliver CSV and JSON downloads in selection order.
>
> ### Ready now
>
> - [#12 Define row order](https://github.com/example/reports/issues/12)
>
> ### After #12 · in parallel
>
> - [#18 Export CSV](https://github.com/example/reports/issues/18)
> - [#19 Export JSON](https://github.com/example/reports/issues/19)
>
> **Coverage** · Both exporters test selection order. Scheduled exports are out of scope. Both dependencies are proposed. No changes made.

## Preview a new milestone

> ## 📝 MILESTONE PREVIEW
>
> **Export selected rows** in `example/reports` would group three unassigned issues.
>
> ### Create
>
> - Open **Export selected rows** with the description “Download CSV and JSON in selection order.” Leave the due date unset.
>
> ### Assign
>
> - [#12 Define row order](https://github.com/example/reports/issues/12)
> - [#18 Export CSV](https://github.com/example/reports/issues/18)
> - [#19 Export JSON](https://github.com/example/reports/issues/19)
>
> ### Add dependencies
>
> - [#18 Export CSV](https://github.com/example/reports/issues/18) waits for [#12 Define row order](https://github.com/example/reports/issues/12).
> - [#19 Export JSON](https://github.com/example/reports/issues/19) waits for [#12 Define row order](https://github.com/example/reports/issues/12).
>
> No changes made.

## Create

> ## ✅ MILESTONE CREATED
>
> [Export selected rows](https://github.com/example/reports/milestone/4) has three existing issues assigned and two verified dependencies.
>
> ### Ready now
>
> - [#12 Define row order](https://github.com/example/reports/issues/12)
>
> ### After #12 · in parallel
>
> - [#18 Export CSV](https://github.com/example/reports/issues/18)
> - [#19 Export JSON](https://github.com/example/reports/issues/19)
>
> **Next up** · Agree on selection order in #12.

## Update

> ## ✅ MILESTONE UPDATED
>
> [Export selected rows](https://github.com/example/reports/milestone/4) now includes a cross-format check.
>
> - [#24 Compare downloads](https://github.com/example/reports/issues/24) joined the milestone. Verified that it waits for [#18 Export CSV](https://github.com/example/reports/issues/18) and [#19 Export JSON](https://github.com/example/reports/issues/19).

## Pause for a decision

> ## 🎯 MILESTONE
>
> [Export selected rows](https://github.com/example/reports/milestone/4) is missing [#24 Compare downloads](https://github.com/example/reports/issues/24), which belongs to [Release checks](https://github.com/example/reports/milestone/3).
>
> Move #24 to this milestone or leave it in Release checks? No changes made.

## Recover a partial result

> ## ⚠️ MILESTONE INCOMPLETE
>
> [Export selected rows](https://github.com/example/reports/milestone/4) includes [#19 Export JSON](https://github.com/example/reports/issues/19). Its dependency update timed out.
>
> **Next** · Check whether #19 waits for [#12 Define row order](https://github.com/example/reports/issues/12) in both issues before attempting any further change.

## Report a rejected write

> ## ❌ MILESTONE FAILED
>
> GitHub denied creation of **Export selected rows** in `example/reports`. No milestone or assignments changed.
>
> **Next** · Ask a maintainer to confirm milestone write access.
