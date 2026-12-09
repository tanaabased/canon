# Skill Standard

## Validation Contract

Use this file as the source of truth for canon skill validation.

- `[error]` means the skill should fail validation.
- `[warn]` means the skill is probably shaped poorly and should be reviewed.
- `[manual]` means a human should judge the rule because it is not fully machine-checkable.

## Identity and Naming

- `[error]` Canonical type-specific authoring and validation behavior comes from the full templates owned by `tanaab-skill-author`.
- `[error]` Frontmatter `metadata.owner` must identify the skill owner: `tanaab` (default) or explicit `pirog`. Explicit owner ids must be exact lowercase strings.
- `[error]` Treat `metadata.owner` as skill ownership, independently of Canon structure and public namespace. The public namespace defaults to `tanaab` and may be explicitly overridden by the owning project's ambient guidance.
- `[error]` Frontmatter `metadata.type` must be one of the type ids defined by those canonical templates.
- `[error]` Frontmatter `metadata.type` must equal the selected or asserted type id when one is provided.
- `[error]` The generated machine id must use lowercase letters, digits, and hyphens only.
- `[error]` Frontmatter `name` must equal the generated machine id exactly.
- `[error]` Frontmatter `name` must start with the configured public namespace plus `-`; the namespace defaults to `tanaab`.
- `[error]` In a `standalone` container, the skill folder name must equal the generated machine id.
- `[error]` In a `codex-plugin` or `openclaw-plugin` container, the skill folder name must equal the generated machine id with its configured public namespace prefix removed.
- `[error]` Strip an accidental duplicate configured namespace prefix before writing the final machine id.
- `[manual]` A repository may declare durable `owner`, `namespace`, and `container` overrides in `AGENTS.md`, but deterministic scaffolding and validation must also receive them explicitly through `--owner`, `--namespace`, and `--container`. Validation compares the declared owner with the explicitly selected owner, defaulting to `tanaab`.
- `[manual]` Treat project management as a domain or category, not an additional skill type.
- `[manual]` Prefer domain-led names for skills that own projects, tasks, project milestones, or releases. Treat those concepts as lowercase ordinary nouns in prose; retain capitalization only in proper skill, product, or document names.
- `[manual]` Prefer provider-led names when provider-specific mechanics are the owned surface, and retain repository or repo when a technical container, layout, configuration, or tooling baseline is the exact owned surface.
- `[manual]` For project-management surfaces, prefer `integration` for one provider-backed object or mutation boundary and `workflow` for a fixed lifecycle spanning multiple objects.

## Required Files

```text
skill-folder/
├── SKILL.md
├── agents/
│   └── openai.yaml
├── bin/           # optional, public human-facing commands
├── lib/           # optional, skill-specific libraries and orchestration
├── scripts/       # optional, internal agent- or machine-facing commands
├── utils/         # optional, independently testable units
├── test/          # optional, flat tests and test support owned by this skill
├── templates/     # optional, only when unique to this skill
├── assets/        # optional, only when unique to this skill
└── references/    # optional, only when unique to this skill
```

- In plugin-contained skill trees, `skill-folder/` is the unprefixed surface id while frontmatter `name` retains the configured public namespace.

- `[error]` `SKILL.md` must exist.
- `[error]` `agents/openai.yaml` must exist.
- `[warn]` Create optional resource directories only when the skill actually needs them.
- `[manual]` Write reader-facing documentation in `references/*.md`. For a starter the model adapts, use `<name>-example.<extension>.md`, as in `release-example.yml.md`. For Markdown or an extensionless dotfile, use a single `.md` suffix, as in `readme-example.md` or `prettierignore-example.md`. Give the destination path and fenced source. Explain when each consuming skill uses it, which behavior must survive adaptation, and which settings change. Use a longer outer fence for Markdown containing code blocks. Link to a concrete file. Reserve repository `examples/<scenario>/README.md` for runnable Leia scenarios.
- `[manual]` Keep exact-copy and machine-consumed inputs in `templates/` in their original format. Import runtime inputs into the consuming Bun command where practical. Keep catalog icons in `assets/`.
- `[manual]` Choose formats by consumer. Consult the [skill reader format findings](../references/skill-reader-formats.md) and probe unverified extensions in the intended reader before linking them as instructions.
- `[warn]` Do not add auxiliary repo-style docs inside a skill such as `README.md`, `CHANGELOG.md`, or installation guides unless a runtime requires them.

## Required SKILL.md Shape

- `[error]` `SKILL.md` must start with YAML frontmatter.
- `[error]` Frontmatter must contain `name`, `description`, `license`, and `metadata`.
- `[error]` Frontmatter `license` must equal `MIT`.
- `[error]` Frontmatter `metadata` must contain `type`, `owner`, `tags`, and `openclaw`.
- `[error]` Do not use top-level `type`, `owner`, or `tags`; Codex warns on unsupported top-level skill attributes.
- `[error]` Under the default `tanaab` namespace, frontmatter `description` must start with `Tanaab-based`.
- `[error]` Under a custom public namespace, preserve product-oriented description prose without injecting the Tanaab description prefix.
- `[error]` `metadata.tags` must be a list of strings.
- `[error]` `metadata.tags` must include the selected `owner` and `type`.
- `[error]` `metadata.tags` must include at least one additional kebab-case category tag beyond supported owner ids and `type`. Do not include a competing supported owner tag or use it as a category.
- `[error]` Section order must match the selected type's canonical template order.
- `[error]` Optional top-level sections declared by the canonical template may be omitted, but if present they must appear in the template's declared order.
- `[error]` `coding` skills must include the canonical `Documentation`, `Testing`, and `GitHub Actions` sections in template order.
- `[manual]` `coding` skills may retain the optional `Deployment` lifecycle when one canonical delivery or publication mechanism materially shapes the owned code surface.
- `[error]` Relative links in `SKILL.md` must resolve.
- `[manual]` `description` should say both what the skill does and when to use it.
- `[manual]` `When to Use` and `When Not to Use` should describe a narrow, concrete owned surface.
- `[warn]` Keep `metadata.tags` short. Prefer one category tag by default instead of a long keyword list.

## Required Reading

- `[manual]` An advisor reads its governing contributor guide in the first workflow step. For the other types, a skill with governing reference documents must include `## Required Reading`. Omit it only when the skill has no such dependencies; a list of optional resources does not satisfy this requirement.
- `[error]` When present, place the section after `## Overview`, in canonical template order. Existing relative-link validation applies to its links.
- `[manual]` Link each required policy directly and mark it **Always** or **Before a named activity or decision**. Read and apply every applicable document before that work; matching a condition makes the read mandatory, not discretionary. Include governing dependencies that would otherwise be hidden behind another reference.
- `[manual]` Read required documents in full unless the entry explicitly identifies a self-contained section. Reuse a complete read already available in the active context; a filename, summary, prior familiarity, or truncated output is not a substitute. If required material is unavailable, report the gap and pause only the dependent work rather than guessing its policy.
- `[manual]` Keep the consequential constraint visible at its point of use and refer to the required policy for detail. Maintain the full rule in one authoritative document; do not copy whole policies into skills or make every reference mandatory indiscriminately.
- `[manual]` Keep `Bundled Resources` as an inventory of supporting material. It neither makes a governing policy optional nor replaces an explicit reading trigger. Remove stale dependencies and resolve conflicting instructions rather than adding more links.
- `[manual]` During skill optimization, trace each workflow decision to its governing policies and check coverage, trigger timing, direct reachability, and consistency. Report required policies with no effective skill consumer and unnecessary required reads as findings.
- `[manual]` Structural validation proves shape and link availability, not reading or compliance. For changes intended to improve instruction following, inspect representative task traces and resulting artifacts, including an applicable conditional case and an inapplicable case. Report behavioral evidence separately; if no trial ran, leave compliance unverified rather than claiming the wording guarantees it.

## Advisors

An advisor owns one kind of repository change. End its public name with `-advisor` and choose a subject tag such as `docs`, `code`, `ci`, or `release`. Lead with the workflow that reads the adopted guide in `contributors/` or falls back to the complete bundled guide. Keep the guide usable by a contributor with only a clone. Include a worked example and the checks that demonstrate the change. Use subject headings where they help.

Offer to seed the whole guide when absent. On adoption, connect it to `CONTRIBUTING.md` and `AGENTS.md` and record the source version. Refresh on request and reconcile local decisions. Put tool selection, review criteria, and handoffs in the wrapper when they serve the surface.

## Workflow Facets

- A workflow facet is a reusable path through one skill-owned surface. Operating modes, lifecycle phases, and output variants may use their natural domain language instead of being renamed generically.
- `Deployment` is an optional coding-skill lifecycle for one canonical delivery or publication mechanism that materially shapes the owned code surface. It is not required for non-deployable coding skills.
- `GitHub Actions` is the required automation projection for a coding skill's owned lifecycle sections, not a separate owner of testing, linting, deployment, or release doctrine.

## Review Criteria

- `[manual]` Retain and tailor optional `## Review Criteria` when a skill owns a persistent surface it can assess against durable canon. Omit it for incident-specific, event-specific, or execution-only skills without that responsibility. It replaces the former `Optimization` section.
- `[error]` When present, `## Review Criteria` must appear in the position declared by the selected full type template; the former `## Optimization` heading is not supported.
- `[manual]` Keep general criteria concise and surface-specific under `Inspect`, `Compare`, and `Recommend`. Name concrete checks, evidence, and likely corrections; generic labels alone do not tell a reviewer what matters. Keep application instructions in the owning Workflow and execution checks in Testing or Validation.
- `[manual]` Use optional `### Architecture` and `### Testing` subsections as specialist entry points. Architecture identifies consequential responsibilities, authoritative definitions, dependency and failure boundaries, and evidence for structural tradeoffs. Testing identifies the owned behavior or guarantees, appropriate evidence boundaries, and criteria for retaining, replacing, removing, or adding coverage. Tailor these to the surface; do not impose a universal structure or testing matrix.
- `[manual]` Each entry point names its applicability and requires direct reads of the relevant existing sections and governing references before assessment. A short reading instruction is sufficient when the criteria already exist elsewhere. Do not duplicate doctrine, authoring procedures, or the reviewers' cross-owner synthesis.
- `[manual]` Omit inapplicable specialist entry points; do not create empty headings, placeholder checklists, or mandatory sections for every skill. Whether applicable content is substantive and sufficient remains a manual review, not a structural-validator claim.
- `[manual]` Apply the evidence-led lenses in [`optimization-operations.md`](../references/optimization-operations.md) as appropriate to the owned surface: keep, reconcile, deduplicate, consolidate or merge, split, extract, move, tighten, and remove. They are not mandatory output fields, and aligned surfaces must not be changed to satisfy the list.
- `[manual]` Reconcile contradictions and establish one authoritative owner before polishing, reorganizing, or adding another representation.
- `[manual]` Dedicated review skills must require [Review Standard](./review-standard.md) for shared assessment and reporting behavior; surface-specific criteria remain with their owners.

## Preferred Tools

- `[manual]` Use optional `## Preferred Tools` for packages, actions, skills, or other reusable assets that materially help the owned surface. Omit it when there are no concrete recommendations; do not add empty inventories to every skill.
- `[error]` When present, this section follows the order declared by the type template. Advisors select the contributor guide first.
- `[manual]` Keep each entry to a short bullet: **linked tool and necessary compatibility minimum or range — when to prefer it; material exceptions.** Follow [compatibility and link guidance](./docs-authoring.md#compatibility-and-links): link maintained upstream docs and avoid patch-pinned documentation URLs. Include runtime, behavioral, or platform limits when they affect selection.
- `[manual]` When a workflow chooses a tool, require [Tool Selection](./tool-selection.md) at that decision.
- `[manual]` Keep selection policy with the narrowest skill owner and mechanics upstream. Reference the entry from the workflow or lifecycle that uses it; update affected templates and remove contradictory defaults in the same change. A broader catalog may link the same tools for discovery without repeating their contracts.
- `[manual]` When the skill has Review Criteria, connect its concrete adoption and version-freshness checks to Preferred Tools and require [Preferred Tool Assessment](./review-standard.md#preferred-tool-assessment) before that assessment. Keep tool-specific compatibility and behavior checks with the owning skill.

## Required OpenClaw Metadata

- `[error]` `metadata.openclaw` must be a mapping.
- `[error]` `metadata.openclaw.emoji` must be a nonempty skill-specific string.
- `[error]` `metadata.openclaw.homepage` must be a nonempty HTTPS URL.
- `[error]` Optional `metadata.openclaw.os` must be a list containing only `darwin`, `linux`, or `win32`.
- `[error]` Known lists beneath optional `metadata.openclaw.requires` must contain nonempty strings.
- `[manual]` Add OpenClaw dependency gates only for hard load-time requirements. Do not require Bun universally for prose-only skills.
- `[manual]` Preserve supported or custom OpenClaw fields that the canonical validator does not own.
- `[manual]` Keep OpenClaw skill metadata in `SKILL.md`, not `agents/openai.yaml`. Add a native OpenClaw plugin manifest only when the package also owns a native OpenClaw code-plugin surface.

## Required OpenAI Metadata

- `[error]` `agents/openai.yaml` must contain `interface.display_name`, `interface.short_description`, `interface.default_prompt`, and `interface.brand_color`.
- `[error]` `agents/openai.yaml` must contain `interface.icon_small` and `interface.icon_large`.
- `[error]` Under the default `tanaab` namespace, `interface.short_description` must start with `Tanaab-based`.
- `[error]` Under a custom public namespace, preserve product-oriented short-description prose without injecting the Tanaab description prefix.
- `[error]` `interface.icon_small` and `interface.icon_large` must point to existing relative skill asset paths.
- `[error]` `interface.default_prompt` should explicitly mention the skill by `$<machine-id>`.
- `[error]` Under the default `tanaab` namespace, `interface.brand_color` must equal `#00c88a`; under a custom namespace it must be a six-digit hexadecimal product brand color.
- `[error]` Optional `policy.allow_implicit_invocation` must be a boolean when present.
- `[error]` Optional `dependencies.tools` entries must declare at least `type` and `value` when present.
- `[warn]` `display_name` should be unprefixed by default unless the user explicitly wants `Tanaab` in the human-facing title.
- `[manual]` `short_description` should describe the skill outcome after any namespace-required description prefix.
- `[manual]` Use `policy.allow_implicit_invocation: false` only when a skill should require explicit `$<machine-id>` invocation.
- `[manual]` Use `dependencies.tools` only for real tool dependencies that improve execution, such as an MCP server the skill directly needs.

## Resource Placement Rules

- `[error]` Start every skill from the canonical full type template owned by `tanaab-skill-author`.
- `[error]` Type-specific authoring and validation behavior must come from those canonical templates rather than ad hoc parallel registries.
- `[error]` Use the shared owner contract from this standard and Skill Author. Do not introduce owner profiles, owner-specific templates, or a separate owner-data folder.
- `[error]` Use kebab-case for repo-authored filenames in `bin/`, `lib/`, `scripts/`, `utils/`, `test/`, `assets/`, `references/`, `prompts/`, and `templates/` unless a tool requires a fixed conventional filename.
- `[error]` `scripts/` is code-only. Do not store static registry data there as JS object literals.
- `[error]` Repo-level script filenames must end in `-cli.js` or `-task.js`; import-only modules belong in `lib/`.
- `[warn]` Keep support material local to the owning skill by default.
- `[warn]` Hoist support material to repo root only on proven reuse across live surfaces, repo-wide contract or tooling status, or standalone human value.
- `[warn]` Machine-readable data should live with the smallest justified owner. Hoist it into repo-root `references/` only when multiple live consumers or independent human value justify it.
- `[error]` Bundleable repo scripts must import shared templates, assets, and machine-readable canon explicitly so `bun build` can follow the dependency graph.
- `[warn]` Keep the default scaffold minimal.
- `[warn]` Keep skill-owned code beneath the skill directory and organize it by role: public human-facing commands in `bin/`, internal agent- or machine-facing commands in `scripts/`, orchestration in `lib/`, and independently testable units in `utils/`.
- `[warn]` Keep a skill's tests in its own `test/` directory unless the tested implementation genuinely belongs to a higher shared scope.
- `[warn]` Keep a skill's `test/` directory flat by default, with specs, fixtures, fakes, and support code as siblings rather than mirrored source-role folders.
- `[warn]` Do not use `scripts/` as a blanket container for skill libraries, utilities, or tests.
- `[warn]` Shebang-bearing skill-local `bin/` and `scripts/` entrypoints plus executable starter templates should be committed executable.
- `[warn]` Do not mark repo-authored files executable unless they actually start with a shebang.
- `[warn]` If a skill bundles `references/repo-agents-lines.md`, keep it to durable ambient repo rules rather than conditional workflow steps.
- `[warn]` `generic` is the fallback type. Prefer a narrower type when one clearly fits.
- `[warn]` Additional skill types should add a new canonical full template under `tanaab-skill-author` instead of inventing an unrelated structure without a strong reason.
- `[manual]` Check whether each new or retained hoisted file still passes the hoist test instead of merely reflecting historical placement.

## Project-Management Skill Names and Types

- Treat project management as a domain and category, not a skill type.
- Lead skill names with the domain concept when the skill owns a project, task, project milestone, or release workflow.
- Lead with GitHub when GitHub-specific mechanics are the owned product surface, such as Actions or workflow topology.
- Retain repository or repo in a technical skill name when the repository container, layout, configuration, or tooling baseline is the exact owned surface. Do not rename such a surface to project authoring merely to remove provider vocabulary.
- Use an `integration` skill for one provider-backed object or mutation boundary whose inputs, authorization, and remote failures dominate the workflow.
- Use a `workflow` skill for a fixed lifecycle that coordinates evidence or handoffs across multiple objects without becoming a dynamic router.
- Keep separate skills when tools, permissions, mutation boundaries, or failure modes differ materially, even when they participate in the same project lifecycle.
- Keep project-container mutation, task-state assessment, release authoring, and whole-project review in their owning skills.

## Scope and Size Rules

- `[warn]` A skill should own one concrete task surface.
- `[warn]` Prefer a repo template over a live skill when the reusable artifact is a whole starter repository with committed structure, scripts, examples, and docs that users should adopt wholesale.
- `[warn]` For `coding` skills, broad discovery language is acceptable only when it still funnels into one dominant implementation pattern.
- `[warn]` For `coding` skills, multiple materially different documentation, direct-test, or deployment mechanisms are a split signal unless they are minor flavor variations of one pattern. Multiple GitHub Actions paths require a clear lifecycle owner and may still indicate a split.
- `[warn]` If a skill needs a routing matrix, broad arbitration rules, or heavy relationship language to stay understandable, split it.
- `[warn]` Do not add `## Relationship to Other Skills` by default. If a skill needs that section to make sense, challenge the scope first.
- `[manual]` Keep ordinary task-result validation separate from maintaining the skill itself. Qualify implementation tests, skill validation, and cache refresh as maintenance-only; do not make routine use run Canon repository checks.
- `[warn]` Keep `SKILL.md` lean. Assume the agent is already capable and add only task-specific context that materially improves performance.
- `[warn]` Prefer references for detailed facts, schemas, and long examples instead of stuffing them into `SKILL.md`.
- `[warn]` Prefer scripts when deterministic reliability matters or the same code keeps being rewritten.
- `[warn]` Keep bundled references one hop from `SKILL.md`; link to them directly instead of hiding them behind deeper navigation.
- `[manual]` Skills that deliver issue-backed commits must link to the shared [commit-subject convention](./git-commit-subjects.md) from their authoring workflow rather than duplicating its rules.
- `[manual]` For `coding` skills, load the [documentation change gate](./docs-authoring.md#documentation-change-gate) before deciding whether prose needs to change. Keep documentation-specific guidance reachable from `## Documentation`; `## Bundled Resources` is an inventory, not the primary discovery path. A required lifecycle section is not a requirement to change docs on every task.
- `[manual]` For `coding` skills, testing artifacts belong in `## Testing` even when they are README- or Markdown-backed, unless the skill explicitly treats them as durable user-facing examples.
- `[manual]` For `coding` skills, `Documentation` and `Testing` should each describe one canonical mechanism and one minimal example when an example materially shapes the skill.
- `[manual]` When a coding skill retains `Deployment`, keep one canonical mechanism and one minimal example. Keep surface-local build, package, artifact, and delivery decisions with the coding owner, and route independent trigger, permission, job, matrix, or reusable-workflow design to the workflow owner.
- `[manual]` Keep `GitHub Actions` as a reference map from the owned lifecycle sections to their automation paths. Use descriptive H3 headings only when two or more materially different workflow paths are present, and do not repeat the lifecycle doctrine under those headings.
- `[manual]` Name each canonical `.github/workflows/<file>.yml` target in `GitHub Actions`; treat workflow-file boundaries and their resulting check identities as part of the contract rather than incidental placement.
- `[manual]` Link workflow starters from `SKILL.md` to an annotated example with the intended `.github/workflows/` destination.
- `[manual]` Check whether the skill mostly restates one repo template's structure, scripts, examples, and docs; if so, prefer the template as source of truth and keep only a thin discovery or adaptation skill if needed.
- `[manual]` Check shebang and executable-bit alignment for `bin/`, `scripts/`, starter templates, and other directly executable surfaces.
- `[manual]` Check that tests pass the same ownership and hoisting test as the code they validate.
- `[manual]` Check that scope-local tests remain flat unless an external tool requires a fixed nested path.
- `[manual]` Optional `references/repo-agents-lines.md` should stay short, copyable, and scoped to always-on repo policy that should influence many tasks.
- `[manual]` Hoisting decisions should be reviewed as placement choices, not assumed to be improvements.
- `[manual]` Bulk standardization should preserve the skill's core purpose and workflow unless the task explicitly asks for a behavioral rewrite.
