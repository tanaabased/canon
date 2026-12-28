# Pull Request Review cards

These examples use a fictional export tool. Each card is a separate review.

> ## 🔎 PULL REQUEST REVIEW
>
> **#42 · `8bf04d2` · `REQUEST_CHANGES`**
>
> **Required fix.** `cli/export.ts:18` tells callers the default is CSV. Running without flags now produces JSON. Correct the help text and compare it with an export using the default.
>
> **CI.** All required jobs passed. The export tests specify a format and miss the default.

> ## 🔎 PULL REQUEST REVIEW
>
> **#42 · `e5dd7a1` · `COMMENT`**
>
> **Resolved.** The help and the new default-format test agree on JSON.
>
> **Missing evidence.** The Windows job passed on `8bf04d2`. Run 125, attempt 1 on `e5dd7a1` was automatically canceled for lack of capacity. No replacement or previous request surfaced. Please rerun that job.

> ## 🔎 PULL REQUEST REVIEW
>
> **#42 · `e5dd7a1` · `APPROVE`**
>
> The Windows job passed on attempt 2. All required checks now pass on this head. The default and explicit CSV exports match the help and changelog. No blockers remain.
>
> **Optional.** The quickstart repeats the CSV example at `README.md:76`. You could drop the second copy.

> ## ❌ REVIEW UNAVAILABLE
>
> **#42** · I couldn’t read the private PR. Provide read access or share the diff, base and head commits, linked requirements and check results.
