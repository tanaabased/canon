---
id: review
tags: [review, audit, architecture, optimization]
status: in-progress
---

# Reviews

## Scope

This standard defines how advisors, operations and reviewers assess work, including Canon itself. The domain under review owns the criteria. Use the same evidence and reporting standards whether someone requests one concern or a whole repository.

Report what you inspected, any coverage gaps and the evidence, impact and proposed correction for each finding. Review leaves the target unchanged. Normalization requires authorization and verification. See the [review template](../templates/skill-review.md.txt) for the procedure.

## Standards compliance

Set `global: true` in a standard’s front matter when every standards compliance review should consider it. Omit the field otherwise. The standard’s **Scope** determines which decisions apply to each target. Keep this flag on the standard alone.

1. Select the requested standards and find their downstream guides, templates, skills, and other consumers within the requested scope. Follow references for resources without metadata. A review of a global standard starts with every target in scope, including those without a primary standard.
2. For each target, check its primary `standard` and every global standard once. Read global standards from the full catalog even when the request filters by domain, owner, or tag. Keep the same targets. The `owner` identifies who maintains the material and may differ from its governing standard.
3. Apply only relevant rules and their exceptions. Exclude proposals under **Notes to organize**. A standard with only a scope and notes supplies no requirements yet. If rules conflict, cite both and explain the decision needed. Report missing guidance as a coverage gap and continue independent checks.

For example, a review of Work guidance checks commit subjects against Work and considers Naming and Projects. It can check how the guide names a command without inspecting every other command in the project.

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Coverage.** Compare the archived Review Standard and Review Reports with advisor reviews and Repo Review. How should samples, unavailable inputs and skipped checks constrain a conclusion? Reuse evidence across concerns while retaining what each actually checked. Reserve collective comparisons for reviews with several contributors.
- **Tool recommendations.** Compare the archived preferred tool assessment with CLI and plugin reviews. When a recommendation hinges on freshness, distinguish installed, compatible and available versions. Otherwise a routine review can recommend a breaking upgrade. Keep offline evidence visibly limited and avoid a registry sweep for an unrelated change.
