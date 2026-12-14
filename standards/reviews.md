---
id: review
tags: [review, audit]
status: in-progress
---

# Reviews

## Scope

Reviews governs how we assess work against its criteria, including how we audit Canon itself. It covers the scope a reviewer claims, the evidence needed for a finding, and how to report gaps. The domain under review owns the criteria being applied.

## Notes to organize

### Review one concern

Use the same procedure whether someone invokes an advisor directly or selects it through Repository Reviewer.

1. Read the complete applicable guide, honoring the repository’s adopted version. Use **Applies to** to find candidates within the requested scope. Look for required artifacts that are missing as well as existing ones.
2. Check the work against the guide’s purpose and rules. Use examples and violations to interpret the rules. Account for exceptions, caveats, and local decisions. A different implementation can satisfy the same rule.
3. Perform applicable read-only verification. Report the evidence, consequence, and suggested correction for each finding. Identify gaps in coverage or unavailable evidence. Leave the work and its guidance unchanged.

Operations use the same evidence and reporting principles with their own target-specific checks.

### Review a repository

Select advisors by the requested skills, standards, tags, and scope. For a whole-repository review, consider every available advisor and check applicability. Report what was selected and what could not be assessed.

- **None.** Report the coverage gap. An empty selection cannot establish compliance.
- **One.** Review that concern across all applicable artifacts, including relationships among them.
- **Several.** Review each concern individually, then compare the findings and artifacts across concerns. Reconcile overlapping findings and conflicting recommendations.

Use the [optimization operations](../references/optimization-operations.md) to examine ownership, duplication, gaps, and opportunities to consolidate or split work. Preserve distinct guarantees. Two tests can exercise the same command while one checks its output and the other proves the installed package works.

### Normalize

Review first. Apply only supported, authorized corrections and verify the affected behavior. When ownership or intent is unresolved, explain the choice before changing it. On preview, show the proposed changes without writing. Adoption and refresh remain separate requests.
