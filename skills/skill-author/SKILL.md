---
name: tanaab-skill-author
description: Tanaab-based authoring, optimization, and validation of canon skills. Use when a user wants to create or standardize a skill, review a skill collection, refresh its preferred-tool recommendations, or validate it against the current contract.
license: MIT
metadata:
  type: meta
  owner: tanaab
  tags:
    - tanaab
    - meta
    - skills
  openclaw:
    emoji: '🛠️'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/skill-author
    requires:
      bins:
        - bun
---

# Skill Author

## Overview

Use this skill when the skill itself is the artifact being created, standardized, or validated.

- `type` selects the canonical shape; `owner` selects skill ownership (`tanaab` by default, or explicit `pirog`). Public `namespace` and `container` retain Tanaab and detected-container defaults but may be explicitly overridden by an owning project.
- Choose the narrowest type that fits; keep `generic` as the fallback.
- Treat project management as a domain and category rather than a separate skill type. Use `integration` for one provider-backed object or mutation boundary and `workflow` for a fixed multi-object lifecycle.
- Prefer domain-led names for project, task, project milestone, and release surfaces; treat those concepts as lowercase ordinary nouns in prose. Retain provider-led names when provider mechanics are the actual product surface, and retain repository or repo when the technical container or baseline is the exact owned surface.
- Validation is a first-class workflow phase and a valid standalone mode.
- Treat a workflow facet as a reusable path through one owned surface; keep domain-appropriate mode, lifecycle, and variant language instead of forcing one label onto every skill.
- Retain and tailor the optional `Review Criteria` facet when the skill can audit an existing persistent surface against durable canon; remove it for incident-specific, event-specific, or execution-only workflows.
- Apply the shared optimization operations as evidence-led lenses, not required output fields, and reconcile contradictions before adding another representation.
- When multiple skills share a repository, review both each skill and the portfolio so overlap, fragmented variants, duplicated doctrine, and mega-skill behavior are visible.
- Let the shared standard define the base contract and let local templates and scripts own type-specific authoring behavior.
- Keep support material local unless it clearly passes the hoist test for repo-root canon, and apply that same ownership test to skill-local tests.
- For `coding` skills, define one owned code surface plus the required `Documentation` and `Testing` lifecycles; add optional `Deployment` when one canonical delivery mechanism materially shapes that surface, then map those lifecycles through the required `GitHub Actions` reference section.
- Keep skill ownership independent of public namespace and Canon structure. In plugin-contained skill trees, retain the configured namespace in frontmatter and prompts while omitting it from the skill folder name.
- Give every skill a skill-specific `metadata.openclaw.emoji` and an HTTPS source homepage; add load-time gates only for hard runtime dependencies.
- If the reusable artifact is really a whole starter repository with committed structure, scripts, examples, and docs that users adopt wholesale, challenge whether it should be a repo template instead of a live skill.
- When a skill implies durable, always-on repo policy, it may bundle `references/repo-agents-lines.md` as short copyable guidance for a target repo's `AGENTS.md`.

## Required Reading

Read and apply every applicable document before the dependent work. A summary or resource listing does not replace the read; reuse complete reads already available in the active context.

- **Before creating or validating skill files or host metadata:** [skill format](./references/skill-format.md).
- **Always:** [Skill Standard](./standards.old/skill-standard.md), including its required-reading contract.
- **Before reviewing or optimizing a skill or collection:** [Optimization Operations](./references/optimization-operations.md).
- **Before choosing a project-management skill name:** [Project-Management Skill Names and Types](./standards.old/skill-standard.md#project-management-skill-names-and-types).
- **Before authoring issue-backed commits:** [Commit Subjects](./guides.old/work-commit-subjects.md).
- **Before maintaining a dedicated review skill:** [Review Standard](./standards.old/review-standard.md).
- **Before reviewing preferred-tool recommendations:** [Review Standard — Preferred Tool Assessment](./standards.old/review-standard.md#preferred-tool-assessment) and [Documentation Standards — Compatibility and Links](./standards.old/docs-authoring.md#compatibility-and-links).
- **Before changing skill prose or references, or reviewing their style:** [Documentation Standards](./standards.old/docs-authoring.md), including style selection for the target repository.
- **Before changing skill-owned JavaScript or TypeScript:** [Coding Stack Preferences](./standards.old/code-stack-preferences.md), [JavaScript Repo Structure](./guides.old/code-javascript-repo-structure.md), and [JavaScript Function Data Flow](./guides.old/code-javascript-guide.md#modules-and-functions).
- **Before choosing validation checks:** [Verification Boundaries](./standards.old/verification-boundaries.md).
- **Before creating or editing a Canon skill template:** [Template Placeholders](./references/template-placeholders.md).
- **Before scaffolding or reviewing type shape:** the matching [advisor](./templates/advisor.md), [generic](./templates/generic.md), [coding](./templates/coding.md), [integration](./templates/integration.md), [workflow](./templates/workflow.md), or [meta](./templates/meta.md) template; read only the selected type.

## When to Use

- Create a new skill from scratch.
- Choose or refine a skill's `type`.
- Apply explicit project-owned skill ownership, public namespace or standalone, Codex-plugin, or OpenClaw-plugin container policy.
- Standardize an existing skill's `SKILL.md`, `agents/openai.yaml`, naming, `metadata.owner`, or `metadata.openclaw`.
- Validate a newly created, standardized, or migrated skill directory.
- Review whether skill support material and tests should stay local or be hoisted under the shared hoist test.
- Split a broad skill into narrower skills with clearer owned surfaces.
- Review whether a proposed skill surface is better expressed as a repo template than as a live skill.
- Review whether a skill should bundle short repo `AGENTS.md` lines because its surface implies durable ambient repo policy.
- Decide whether a new or standardized skill should retain and tailor the full template's optional `Review Criteria` facet.
- Decide whether a coding skill should retain the optional `Deployment` lifecycle because it owns one canonical delivery or publication mechanism.
- Optimize a repository-local collection of skills individually and collectively, including keep, merge, split, move, extract, tighten, rename, or remove recommendations.
- Refresh preferred-tool recommendations for a bounded set of skills against authoritative upstream evidence.

## When Not to Use

- Do not use this skill for ordinary work that merely happens inside an existing skill.
- Do not use this skill for a whole-project audit outside skill surfaces; use Project Review and let it select Skill Author when a skill collection is present.
- Do not treat shared references or helper CLIs as optional when they already cover the requested change.
- Do not force a live skill when the real reusable artifact is a whole starter repo that users should adopt directly.

## Evaluation Criteria

- Use the smallest type that clearly fits the skill's owned surface.
- For project-management skills, keep domain naming separate from implementation detail and choose `integration` or `workflow` from the actual permission and lifecycle boundary.
- Keep structure and metadata aligned with the shared canon contract.
- Require explicit policy reads under the [required-reading contract](./standards.old/skill-standard.md#required-reading); a valid link alone does not establish that the workflow loads or follows the policy.
- Keep skill ownership separate from product-facing namespace, description, prompt, folder, and brand identity.
- Keep OpenClaw display metadata in `SKILL.md` and Codex interface metadata in `agents/openai.yaml`.
- Keep validation results tied to the shared contract and canonical local templates rather than personal preference.
- Keep material local by default and hoist only on proven reuse, repo-wide contract status, or standalone human value.
- For `coding` skills, allow broad discovery language only when it still funnels into one dominant implementation pattern.
- For `coding` skills that retain `Deployment`, keep package, build, artifact, and delivery decisions surface-local and route independent workflow-graph work to the workflow owner.
- Place annotated starters in `references/` and exact-copy inputs in `templates/` as described in the [Skill Standard](./standards.old/skill-standard.md).
- For `coding` skills, keep `GitHub Actions` as a thin reference map to owned lifecycle sections and annotated workflow examples rather than another doctrine owner.
- Name canonical `.github/workflows/*.yml` targets in that reference map so workflow boundaries and check identities remain stable.
- Prefer a repo template when the reusable contract is a committed starter repository with structure, scripts, examples, and docs that users adopt as a whole; keep a live skill only for cross-repo decision-making that remains after the template choice.
- Bundle repo `AGENTS.md` lines only for durable always-on repo rules, not for conditional workflow steps that belong in the skill itself.
- Keep `Review Criteria` only when the skill owns persistent alignment, and make its read-only inspection, comparison, recommendation, and evidence requirements specific to that surface.
- Make `Review Criteria` name the surface's highest-value concrete compliance checks and likely corrections. Keep it concise, but do not leave generic labels that require an aggregator to guess which parts of the full skill contract matter.
- For a skill collection, compare surfaces collectively as well as individually. Merge only when the skills own the same underlying surface and differ mainly by mode, lifecycle, or output variant; preserve separate skills when tools, permissions, audiences, failure boundaries, or primary owners materially differ.

## Anti-Patterns

- Do not treat type selection as runtime routing.
- Do not force the `tanaab` public namespace or brand onto a product-owned skill when its repository declares another namespace.
- Do not keep a separate validator skill when validation is only a lifecycle phase of skill authoring.
- Do not use `generic` as the default when a narrower type clearly fits.
- Do not add a project-management type or a provider-neutral umbrella skill when existing integration and workflow types already express the owned boundary.
- Do not duplicate contract rules in skill prose when the standard or CLI already enforces them.
- Do not hoist a file to repo root just because it might be reused later.
- Do not let a `coding` skill accumulate multiple materially different documentation, testing, or deployment mechanisms unless the variations are minor flavors of one pattern; do not use `GitHub Actions` to conceal that split.
- Do not embed complete copyable GitHub Actions YAML in a coding skill when it belongs in an owning template.
- Do not keep a live skill whose main job is to restate one repo template's structure, scripts, examples, and docs.
- Do not use repo `AGENTS.md` guidance as a dumping ground for task-triggered workflow detail.
- Do not require `Review Criteria` for incident-specific or event-specific skills, and do not leave a generic template section untailored.
- Do not merge adjacent skills merely because they share vocabulary, and do not keep duplicated or contradictory doctrine in multiple skills when one clear owner can serve both.

## Iteration Loop

- Start with the smallest fitting type.
- For authorized authoring, scaffold or patch the skill, then validate immediately.
- For validation-only requests, run validation and report findings without applying repairs.
- Tighten scope before adding new sections, resources, or hoisted canon.
- For `coding` skills, challenge the scope before adding a second materially different documentation, direct-test, or deployment pattern, and use GitHub Actions H3 headings only when mapping multiple justified workflow paths.
- Challenge skill-vs-template ownership before adding doctrine for a surface that already looks like a reusable starter repo.
- Review criteria applicability before finalizing a new or standardized skill; retain and tailor the full-template section or remove it deliberately.
- When optimizing a collection, inventory every skill before proposing portfolio changes and prefer clarification, movement, or extraction before adding another skill.

Use the local skill directory as `<skill-path>` when the host exposes it.

When running a command copied from the skill reader, use the temporary directory as `<skill-path>`.

<!-- packaged-execution -->

## Workflow

- After explicit authorization, make the smallest contract-aligned individual and portfolio changes, deliberately retain and tailor or remove each Review Criteria facet, and update every affected skill ID, prompt, link, metadata reference, and consumer.

When authoring issue-backed commits, apply the shared [commit-subject convention](./guides.old/work-commit-subjects.md).

1. For a preferred-tool recommendation review, follow [Review Preferred Tools](#review-preferred-tools) and stop at its proposal. Otherwise determine whether the task is create, standardize, validate, or optimize, and whether the target is one skill or a repository-local skill collection. Choose `type` whenever the task changes or asserts skill identity, read any durable project `owner`, `namespace`, or `container` override from the applicable `AGENTS.md`, and challenge whether the surface is really a live skill or would be better owned by a repo template. For project-management surfaces, apply [Project-Management Skill Names and Types](./standards.old/skill-standard.md#project-management-skill-names-and-types) before choosing a domain- or provider-led name.

2. Complete the applicable Required Reading before making dependent decisions. When authoring in the Canon source checkout, read `skills/AGENTS.md` before scaffolding or editing a skill.

3. For validation-only requests, run the validator, review its manual checks, and stop at the findings. For optimization requests, follow the read-only Inspect, Compare, and Recommend phases of [Review Criteria](#review-criteria), then stop at the proposal. Neither request authorizes repairs; implement only after explicit implementation authorization.

4. For authorized creation, standardization, or implementation of an optimization plan, scaffold or patch the skill.

- For a clean scaffold, run [`bun <skill-path>/scripts/init-skill.js`](./scripts/init-skill.js). When running from a temporary copy, pass the intended skills directory with `--output-dir` and supply `--openclaw-homepage`.
- Pass project-declared identity context explicitly with `--owner <tanaab|pirog>`, `--namespace <id>` and `--container <standalone|codex-plugin|openclaw-plugin>`; do not expect deterministic scripts to parse `AGENTS.md` prose.
- Supply a skill-specific OpenClaw emoji. Let the scaffolder derive the canonical homepage, or provide an explicit homepage for a custom output directory.
- Patch manually when the task is a partial migration or standardization pass.
- In Canon, add or update the skill's `build.config.js` according to `skills/AGENTS.md`.
- Tailor `Required Reading` to the actual governing policies with explicit Always or Before triggers. Keep essential constraints at the decision point, detailed policy in its authoritative reference, and optional background in the resource inventory.
- Review the scaffolded `Review Criteria` section under the [shared contract](./standards.old/skill-standard.md#review-criteria). Retain and tailor general criteria for persistent surfaces; add Architecture or Testing entry points only when applicable, linking existing authoritative sections before writing new criteria. Remove unused scaffolding and report applicable content gaps without inventing policy.
- Retain `Preferred Tools` only for concrete recommendations under the [shared contract](./standards.old/skill-standard.md#preferred-tools), connect them to the relevant workflow and Review Criteria checks, and remove unused scaffold guidance. For an upstream recommendation review, follow [Review Preferred Tools](#review-preferred-tools).
- Keep support material local by default.
- Organize skill-owned JavaScript by role at the skill root: public commands in `bin/`, internal commands in `scripts/`, orchestration in `lib/`, independently testable units in `utils/`, and tests in `test/`.
- Keep skill-owned `test/` directories flat by default, with specs, fixtures, fakes, and support JavaScript as siblings.
- Hoist only when the file is reused across live surfaces, is a repo-wide contract or tooling surface, or has standalone human value.
- Review existing hoisted files with one meaningful live consumer for demotion.

5. Validate before finishing authorized authoring.

- Run [`bun <skill-path>/scripts/validate-skill.js`](./scripts/validate-skill.js) against the generated or updated skill.
- Fix every `[error]` before finishing.
- Pass the same explicit owner, namespace, and container used for scaffolding; validation defaults to `tanaab` ownership.
- Review `[warn]` and `[manual]` results explicitly instead of treating them as silent success.
- Confirm the skill still owns one narrow surface and only references canon it actually needs.

### Review Preferred Tools

Use this workflow for requests to refresh what selected skills recommend. Keep the review read-only; Project Review owns adoption and freshness in a consuming project.

1. Complete the applicable Required Reading. Use the skills or upstream repositories named in the request; if neither supplies a bounded scope, ask for one rather than scanning an organization or every installed skill.
2. Start from those skills' existing tool links and explicitly supplied new sources. Inspect authoritative releases, maintained documentation, and package or action contracts under [Preferred Tool Assessment](./standards.old/review-standard.md#preferred-tool-assessment). Distinguish shipped compatible capabilities from unreleased or inaccessible candidates; record reviewed releases and uncertainty in the report, while proposed guidance links maintained documentation.
3. Assign each justified recommendation to the narrowest existing skill owner. Assess applicability, runtime and platform limits, behavior, migration cost, and maintenance benefit; retain existing choices when replacement has no material payoff.
4. Reconcile each proposed change with its point-of-use instructions, Review Criteria facet, templates, and shared references. Remove stale or duplicated guidance; keep API and input details upstream. Report ownership gaps without inventing another skill.
5. Return justified changes and material deferrals with owners, affected paths, upstream evidence, and proportional validation. Stop before editing guidance, installing tools, migrating projects, or publishing anything; implementation requires a later explicit request.

## Review Criteria

- **Inspect:** Inventory every in-scope skill's discovery text, owned surface, type, metadata, section shape, bundled resources, code and test placement, Review Criteria applicability, and live consumers. Trace workflow decisions to governing references and their reading triggers, including dependencies hidden behind other references.
- **Compare:** Evaluate each skill against the shared standard and selected type template, including [Preferred Tools](./standards.old/skill-standard.md#preferred-tools) ownership, applicability, adoption and freshness checks, and point-of-use consistency, then compare the collection for contradictions, duplicated doctrine, fragmented variants, unclear ownership, and mega-skill behavior; treat generic facet boilerplate as drift.
- **Recommend:** Label evidence-backed findings with the applicable shared operation. Preserve clear owners; reconcile contradictions; deduplicate or consolidate repeated doctrine; split overloaded skills; extract or move misplaced resources; tighten scope and discovery; and rename or remove only when identity or live use warrants it. Flag missing, vague, late, or inventory-only policy reads, conflicting summaries, unnecessary required material, and governing policies without effective consumers.

### Portfolio Review

- Inventory every local `SKILL.md` before deciding that a collection is aligned.
- Merge skills only when they own the same underlying surface and their differences are modes, lifecycle phases, or output variants of one contract.
- Keep skills separate when they require materially different tools, permissions, audiences, failure boundaries, or primary owners.
- Prefer move, extract, deduplicate, consolidate, or tighten before adding a new skill; split only when one skill owns genuinely separable surfaces.
- Treat rename and removal as identity migrations: prove the old identity is obsolete, update all consumers, and validate the resulting portfolio rather than only the edited directory.

## Bundled Resources

- [./standards.old/skill-standard.md](./standards.old/skill-standard.md): naming, structure, metadata, and validation contract
- [./references/optimization-operations.md](./references/optimization-operations.md): shared evidence-led operations for persistent-surface and portfolio optimization
- [./references/work-project-management-model.md](./references/work-project-management-model.md): domain terms and GitHub mappings
- [./templates/meta.md](./templates/meta.md): canonical full-template model for `meta` skills; sibling templates define the other type shapes
- [./scripts/init-skill.js](./scripts/init-skill.js): deterministic scaffolder for canonical full templates
- [./scripts/validate-skill.js](./scripts/validate-skill.js): validation entrypoint for skill directories
- [./lib/skill-contract.js](./lib/skill-contract.js): canonical type, template, naming, and bundled-asset contract
- [./lib/skill-scaffolder.js](./lib/skill-scaffolder.js): deterministic skill creation and post-write validation workflow
- [./lib/skill-validator.js](./lib/skill-validator.js): skill-directory validation orchestration

## Validation

- Run the existing validator for every surviving skill, review its manual checks, search for stale identities and references, and confirm the collection has clear non-contradictory ownership. Verify reading coverage against the full applicable policies; for instruction-following changes, assess representative task traces and artifacts under the standard's required-reading contract. Keep structural results and behavioral evidence separate, and report unrun trials as unverified.

- Confirm the skill has one distinct owned surface, the correct explicit type and section order, and domain- or provider-led naming that matches the shared standard.
- Confirm owner, namespace, container, public identity, and OpenClaw metadata match applicable project guidance without accidental Tanaab branding or unnecessary load-time gates.
- Confirm coding skills keep their required lifecycle sections and map automation to named workflow paths without duplicating doctrine or absorbing another owner's topology.
- Confirm a repo template or short ambient `AGENTS.md` projection was used instead when either is the more honest reusable artifact.
- Confirm bundled resources and flat skill-local tests remain with their smallest justified owner, and recheck any affected hoisted surface.
- Confirm `Review Criteria` is either surface-specific for persistent alignment or intentionally absent when it does not apply.
- For portfolio work, confirm every skill was reviewed individually and collectively and that recommendations preserve materially different owners.
- Run `validate-skill.js`; report findings without repairs for validation-only or optimization requests, and fix all `[error]` results before finishing authorized authoring.
