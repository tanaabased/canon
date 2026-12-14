# Writing a review report

## Report Format

Use these sections in order for chat and requested Markdown reports: **Scope**, **Coverage**, **Findings**, **Plan**, **Limits**. Keep the summary compact without reducing the investigation or substantive recommendations. A report format does not authorize writing files, changing the reviewed project, publishing findings, or running live checks; preserve the invoking skill's permissions.

- **Scope:** Name the target, revision, relevant dirty state, requested boundary, and any requested breadth/depth targets. A subsystem or integration-only review must say so prominently. Scores refer to this declared scope; never silently narrow it after inspecting a sample.
- **Coverage:** Use the four-row summary below before findings. Report achieved inspection, not requested scores; name material shortfalls against requested targets. Without numeric targets, follow the skill's normal scope and completeness requirements rather than inventing a default score or asking for one.
- **Findings:** Present consequential findings and deliberately retained decisions with source evidence, consequences, uncertainty, and recommendations. Preserve the specialist's substance within this section: architecture explanations, responsibility maps, and diagrams; test-value and cost analysis; or project-wide synthesis. Group where useful without forcing findings into the coverage buckets or inventing findings to fill them.
- **Plan:** Sequence concrete improvements by dependencies and payoff, with validation and existing work that already owns a change. Architecture proposals and current-to-proposed maintenance walkthroughs belong here when useful. If no changes are justified, say so instead of manufacturing stages.
- **Limits:** State material unknowns, unrun checks, and what would resolve them without repeating the coverage table. Distinguish source inspection, executed tests, hosted CI, and live runtime evidence. Preserve the reviewer's completion/disposition rules; findings can be useful while requested coverage remains incomplete.

## Coverage Summary

Always use **code**, **tests**, **documentation**, and **devops**, in that order, with columns **Bucket**, **Breadth**, **Depth**, and **Notes**. Keep one row per bucket; do not rename, merge, or omit rows. Classify by responsibility rather than file extension and give a surface one primary home, cross-referencing coupled evidence without double-counting it.

| Bucket        | Includes                                                                                                                            |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| code          | Implementation, architecture, schemas, state ownership, runtime behavior, adapters, and integrations.                               |
| tests         | Test cases, assertions, fixtures, verification coverage, reliability, and local test selection.                                     |
| documentation | User docs, skills, agent instructions, and shared guidance; executable code and tests bundled with skills retain their own buckets. |
| devops        | CI, builds, packaging, deployment, releases, operational tooling, repository configuration, and package metadata.                   |

Use integer scores out of 10 as coarse, evidence-backed inspection estimates, not measured percentages, product-quality grades, test-coverage targets, or an aggregate score. Notes must support the estimates. Discovery, file listings, and passing tests alone do not constitute substantive review.

- **Breadth:** How much of the applicable surface within the declared scope was substantively inspected? **0** means none, **5** roughly half, **10** all of it. Estimate across meaningful responsibilities or groups, not raw file counts. A healthy sample cannot justify whole-scope coverage.
- **Depth:** How thoroughly was the inspected portion investigated against this review's applicable questions? **0** means no substantive inspection, **2** an initial read, **5** representative behavior and contracts, **8** consequential relationships and failure paths, **10** thorough examination of all applicable review questions with no material inspection gaps. Deep inspection of one subsystem can have high depth and low breadth. A 10/10 pair claims complete inspection within the declared scope, not defect-free software or proven live behavior.
- **Unexamined or excluded:** Use breadth **0/10**, depth **—**, and `Skipped: <surface and reason>`. For a genuinely inapplicable bucket, use **N/A** for both and `Not applicable: <reason>`; exclusion or missing access is not inapplicability. Missing required surfaces remain reviewable findings, not automatic N/A.
- **Notes:** Keep a single compact entry using the applicable labels `Reviewed:`, `Focused:`, `Sampled:`, and `Skipped:`. Name substantive areas and material gaps; short paths or globs are fine. A glob must not imply every matching file was read when only a sample was inspected. `Reviewed: everything` is appropriate only when supported. Use Limits for details that do not fit the row.

Users may request breadth/depth targets for the whole review or individual buckets. Preserve those targets separately from achieved scores; do not relabel incomplete work to meet a requested number. A whole-repository request accounts for every applicable bucket and explicitly reports unfinished coverage. “No findings” applies only to examined scope; a generic “not exhaustive” disclaimer does not disclose the actual boundary.

### Examples

These hypothetical summaries demonstrate presentation, not actual repository findings or scoring benchmarks. Each follows Scope and precedes Findings; the full report continues with Plan and Limits.

**Project Review — whole repository requested; assessment incomplete**

| Bucket        | Breadth | Depth | Notes                                                                           |
| ------------- | ------- | ----- | ------------------------------------------------------------------------------- |
| code          | 8/10    | 7/10  | Focused: commands and adapters; skipped: background workers.                    |
| tests         | 6/10    | 8/10  | Reviewed: parser/persistence assertions and fixtures; skipped: worker coverage. |
| documentation | 5/10    | 6/10  | Reviewed: skills and agent guidance; skipped: user guides.                      |
| devops        | 6/10    | 5/10  | Reviewed: PR checks, manifests, and builds; skipped: release/recovery tooling.  |

Hypothetical finding: Both adapters independently maintain the same persistence mapping. Consolidate that owner; finish the named gaps before claiming whole-project convergence.

**Architecture Review — workflow integration only; other subsystems excluded**

| Bucket        | Breadth | Depth | Notes                                                                                            |
| ------------- | ------- | ----- | ------------------------------------------------------------------------------------------------ |
| code          | 10/10   | 8/10  | Reviewed: integration dispatch, persistence, and recovery; traced a new field through consumers. |
| tests         | 5/10    | 5/10  | Sampled: dispatch failure assertions; skipped: other integration cases.                          |
| documentation | 5/10    | 5/10  | Reviewed: invoking skill; skipped: operator guidance.                                            |
| devops        | 0/10    | —     | Skipped: delivery tooling, outside the requested integration boundary.                           |

Hypothetical finding: Dispatch validates unrelated records before selecting its target, so one malformed record blocks independent work. Narrow validation while preserving ownership checks. No repository-wide conclusion follows.

**Testing Review — unit/component suites and supporting contracts only**

| Bucket        | Breadth | Depth | Notes                                                                                                  |
| ------------- | ------- | ----- | ------------------------------------------------------------------------------------------------------ |
| code          | 6/10    | 8/10  | Reviewed: authorization and persistence effects; skipped: parser implementation.                       |
| tests         | 6/10    | 8/10  | Reviewed: authorization/persistence groups; skipped: parser cases and out-of-scope installed journeys. |
| documentation | 10/10   | 5/10  | Reviewed: all applicable test guidance; sampled: agreement with implementation.                        |
| devops        | 0/10    | —     | Skipped: CI scheduling and release configuration, outside scope.                                       |

Hypothetical finding: Several component tests replay mocked internal calls without protecting a consequential effect. Remove that overlap while retaining authorization and persistence assertions; complete the parser review before concluding about both suites.
