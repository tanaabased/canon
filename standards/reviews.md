---
id: review
tags: [review, audit, architecture, optimization, standards]
status: in-progress
---

<!--
canon-template: standard.md.mtpl.txt
canon-partials: []
-->

# Reviews

## Scope

This standard defines how advisors, operations and reviewers assess work, including Canon itself. The domain under review owns the criteria. Use the same evidence and reporting standards whether someone requests one concern or a whole repository.

## Findings

Report what you inspected, any coverage gaps and the evidence, impact and proposed correction for each finding. Review leaves the target unchanged. Normalization requires authorization and verification.

## Verification

State what was sampled, what could not be checked and how that limits the conclusion. Trust an owning operation's verified result for the effects it covers. Check again for an unmet criterion, a known defect, an explicit request or a consequential risk such as a silently dropped field. For delayed visibility, bound retries and distinguish a pending result from a failed write. A successful publication alone cannot prove installation or runtime activation.

## Tool recommendations

Assess only tools relevant to the requested work. Recommend a missing preferred tool or a newer compatible release when it offers a concrete benefit. Explain when behavior, compatibility, an intentional pin or migration cost warrants keeping the current choice.

For version claims, distinguish what the project runs, the latest compatible release and the latest available release. Check actual usage, lockfiles and action refs against runtime and platform requirements. A declared range, a moving tag or a passing minimum version check alone cannot establish freshness.

Use registry or release evidence for the selected channel, stable by default. Reuse each lookup within the review and cite the source and date. Respect offline requests. Mark missing evidence as unverified. Treat an incompatible upgrade as a separate migration.

Group current tools together. For each proposed adoption or update, name the owner, current and proposed versions or usage, benefit, smallest change and targeted check. A recommendation grants no permission to install, edit lockfiles, migrate or publish.

## Standards compliance

Use `tanaab-standards-review` to check whether Canon's guides, skills and other consumers follow the decisions that govern them, including applicable global standards.
