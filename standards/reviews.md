---
id: review
tags: [review, audit, architecture, optimization, standards]
status: needs-review
---

<!--
canon-template: standard.md.mtpl.txt
canon-partials: []
-->

# Reviews

## Scope

A review should tell readers what they can rely on and what still needs attention.

- **Coverage.** Choose the [review](#review-types) that owns the question and distinguish [findings](#findings) from gaps.
- **Evidence.** Check [verification](#verification) and [tool recommendations](#tool-recommendations) before proposing a change.

These decisions apply to advisors, operations and reviewers, including reviews of Canon itself. The domain under review owns the criteria.

## Review types

<!-- canon-section: inventory -->

Use these reviews for common questions. A skill can also define a review for a specific target.

| Review               | Use                                                                                         | Skills                                                                               | Guides                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Advisor review       | Check one kind of artifact against its guide and applicable resources.                      |                                                                                      | <ul><li>[Write an advisor skill](../guides/skill-advisor-authoring.md)</li></ul> |
| Project review       | Combine applicable advisor reviews and check decisions shared across the selected surfaces. | <ul><li>[`$tanaab-project-review`](../skills/project-review/README.md)</li></ul>     |                                                                                  |
| Standards compliance | Check shared decisions against the guidance and artifacts that apply them.                  | <ul><li>[`$tanaab-standards-review`](../skills/standards-review/README.md)</li></ul> |                                                                                  |

## Findings

<!-- canon-section: rules -->

- **Keep reviews read-only.** Report proposed changes. Normalization requires authorization and verification.
- **Show the evidence.** State the scope, sample and limits. For each finding, identify the evidence, impact and proposed correction. Count a shared cause once and name all affected targets.
- **Separate gaps from defects.** Explain what could not be verified and how it limits the result. Continue independent checks. Report optional improvements separately from violations.

## Verification

<!-- canon-section: rules -->

- **Verify the claim.** A successful publication alone cannot prove installation or activation. Reuse an owning operation’s verified result for the effects it covers.
- **Recheck for a reason.** Check again for an unmet criterion, known defect, explicit request or consequential risk such as a silently dropped field. Bound retries for delayed visibility and distinguish a pending result from a failed one.

## Tool recommendations

<!-- canon-section: rules -->

- **Recommend a concrete benefit.** Assess only relevant tools. Explain why a preferred tool or newer compatible release would help, or why compatibility, behavior, an intentional pin or migration cost favors the current choice.
- **Compare like with like.** Distinguish the running version, latest compatible release and latest available release. Check actual usage, lockfiles and action refs. A range, moving tag or passing minimum check alone cannot establish freshness.
- **Make recommendations actionable.** For each change, name the owner, current and proposed usage or versions, benefit, smallest change and targeted check. A recommendation grants no permission to install, change lockfiles, migrate or publish.

Use dated registry or release evidence for the selected channel, stable by default. Reuse each lookup within a review and group current tools together. Honor offline requests and mark missing evidence as unverified. Treat an incompatible upgrade as a separate migration.

## Standards compliance

<!-- canon-section: rules -->

- **Check the governing decisions together.** Use [`$tanaab-standards-review`](../skills/standards-review/README.md) to compare consumers with their governing standards, including applicable global standards.
