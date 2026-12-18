# Review Standard

Use this contract for skills that still reference legacy review criteria. Repo Review defines its own method and report format. Authoring skills that use a named assessment section need only that section, not the full review report. Review Criteria section shape remains in [Skill Standard](./skill-standard.md#review-criteria).

## Shared Loading Rule

For a migrated advisor, use its **Review** instructions and the complete applicable guide in place of the legacy **Review Criteria** and specialist headings below. Reviewing a skill never authorizes a write.

Reviewers use the same sequence: **observed contract → owning skill → applicable Review Criteria → required sections and references → assessment → cross-owner synthesis**.

1. Select owners from the behavior or contract under review, not its language, filename, runner, or a fixed routing registry. A mixed surface can require several owners; keep one primary owner per finding.
2. Read the owner's general Review Criteria and the specialist entry point relevant to the selected depth: Architecture for structural assessment, Testing for test assessment. Use specialist criteria only where needed.
3. For an advisor-owned change, read the target repository’s adopted contributor guide, or the bundled guide when absent. Use the same guide as the contributor when comparing the change. Follow applicable Required Reading triggers and the criteria's direct links through governing sections and references before judging the surface. Load only material needed for that assessment, including further required policy dependencies. A summary or resource inventory does not replace the read. Reading authoring guidance does not execute its workflow or authorize repairs, live checks, installation, or publication.
4. When an owner, section, or specialist entry point is missing or insufficient, use available authoritative guidance and source evidence for bounded findings and name the remaining coverage gap. Distinguish a genuinely inapplicable concern from unavailable criteria. Missing guidance is not itself a product defect or proof of alignment; do not silently invent policy, require every skill to gain every section, or block unrelated assessment.
5. The reviewer reconciles overlaps, missing journeys, conflicts, and cross-owner consequences, consolidating findings into one proportionate plan. Report evidence limits and unresolved applicable criteria alongside the findings; convergence applies only to the assessed scope.

## Review Completeness

- Preserve the requested scope and place the [coverage summary](../guides/review-reports.md#coverage-summary) before findings. A healthy sample does not establish whole-scope alignment; a scoped review does not require unrelated investigation. Keep this accounting lightweight in the review, not a permanent registry.
- Investigate consequential signals through their definitions, callers, consumers, and relevant evidence far enough to support or reject a finding. Missing evidence remains a gap. Choose the smallest worthwhile change after investigation; a small recommendation or concise output must not silently narrow the investigation.
- When multiple reviews are requested, share inventory and unchanged evidence but answer each review's distinct questions. Reconcile overlaps without substituting one investigation for the others. Report incomplete coverage explicitly rather than presenting it as convergence; no finding count or report-length target applies.
- When maintaining review instructions, exercise a broad and a smaller scoped case. Inspect actual source traces and results for coverage, consequential reasoning, scope control, and actionable recommendations or justified retention. Reuse prior evidence explicitly; distinguish manual application from fresh independent-model trials and structural validation. Do not grade against exact wording or a fixed finding list.
