---
id: review
tags: [review, audit, architecture, optimization]
status: in-progress
---

# Reviews

## Scope

This standard defines how advisors, operations and reviewers assess work, including Canon itself. The domain under review owns the criteria. Use the same evidence and reporting standards whether someone requests one concern or a whole repository.

Report what you inspected, any coverage gaps and the evidence, impact and proposed correction for each finding. Review leaves the target unchanged. Normalization requires authorization and verification.

## Verification

State what was sampled, what could not be checked and how that limits the conclusion. Trust an owning operation's verified result for the effects it covers. Check again for an unmet criterion, a known defect, an explicit request or a consequential risk such as a silently dropped field. For delayed visibility, bound retries and distinguish a pending result from a failed write. A successful publication alone cannot prove installation or runtime activation.

## Tool recommendations

Assess only tools relevant to the requested work. Recommend a missing preferred tool or a newer compatible release when it offers a concrete benefit. Explain when behavior, compatibility, an intentional pin or migration cost warrants keeping the current choice.

For version claims, distinguish what the project runs, the latest compatible release and the latest available release. Check actual usage, lockfiles and action refs against runtime and platform requirements. A declared range, a moving tag or a passing minimum version check alone cannot establish freshness.

Use registry or release evidence for the selected channel, stable by default. Reuse each lookup within the review and cite the source and date. Respect offline requests. Mark missing evidence as unverified. Treat an incompatible upgrade as a separate migration.

Group current tools together. For each proposed adoption or update, name the owner, current and proposed versions or usage, benefit, smallest change and targeted check. A recommendation grants no permission to install, edit lockfiles, migrate or publish.

## Standards compliance

Set `global: true` in a standard’s front matter when every standards compliance review should consider it. Omit the field otherwise. The standard’s **Scope** determines which decisions apply to each target. Keep this flag on the standard alone.

1. Select the requested standards and find their downstream guides, templates, skills, and other consumers within the requested scope. Follow references for resources without metadata. A review of a global standard starts with every target in scope, including those without a primary standard.
2. For each target, check its primary `standard` and every global standard once. Read global standards from the full catalog even when the request filters by domain, owner, or tag. Keep the same targets. The `owner` identifies who maintains the material and may differ from its governing standard.
3. Apply only relevant rules and their exceptions. Exclude proposals under **Notes to organize**. A standard with only a scope and notes supplies no requirements yet. If rules conflict, cite both and explain the decision needed. Report missing guidance as a coverage gap and continue independent checks.

For example, a review of Work guidance checks commit subjects against Work and considers Naming and Projects. It can check how the guide names a command without inspecting every other command in the project.
