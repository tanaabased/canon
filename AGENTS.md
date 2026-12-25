# Canon Repo Guidance

## Purpose

- Canon is Tanaab’s company handbook for humans and agents. Company values, brand, design, writing style, engineering standards, and work practices all belong here.
- It contains executable skills, shared standards and templates, repository tooling, and exploratory ideas.
- Treat `skills/` as the live skill surface.

## Core Model

- `AGENTS.md` is ambient context. Use it for global rules, constraints, and conventions.
- `SKILL.md` is conditional context. Use it for reusable workflows that load only when triggered.
- Do not hide workflow logic in `AGENTS.md`.
- Do not duplicate global repo doctrine across multiple `SKILL.md` files when one ambient rule will do.

## Documentation routing

- Check [what to document](./standards/documentation.md#what-to-document) for a new interface and [how much to document](./standards/documentation.md#how-much-to-document) for a change. If the existing help, examples and docs still answer readers’ questions, leave them alone.
- Keep the common path and essential warnings in the main instructions. Put recurring lookups in the [appropriate reference](./guides/docs-readme.md#choose-a-companion-type). Keep implementation details with the code and temporary investigation notes in the pull request.
- When a narrow case needs more than one short bullet or has its own setup, link from the relevant step to a [worked example](./standards/documentation.md#examples) in the owning component’s `examples/` directory. If in doubt, move the walkthrough there.

## Documentation House Style

- All contributors use the shared [documentation style](./standards/documentation.md#documentation-style) for Canon's checked-in documentation, including root guides, `SKILL.md` instructions, references, ideas, examples, and template prose. Read it before editing those surfaces; a contributor's personal voice does not override this repository style. Explicit user direction still wins.
- This choice governs documentation expression only; contributors retain their own identity, credentials, judgment, permissions, and conversational persona.

## Project Management Model

- Use GitHub to track Tanaab project work. Follow [Work](./standards/work.md#records) for administrative tasks outside a project.
- In Canon terminology, a project is represented by one GitHub repository, a project task by one GitHub issue, a project milestone by one GitHub milestone, a change by a pull request, validation by checks or Actions results, and a release by a tag plus GitHub Release.
- The issue owns the project task’s state. For repository changes, merge the linked completion pull request into the default branch and close the issue as completed. For a project task that needs no repository change, verify the outcome and close the issue as completed.
- Refer to an optional planning board explicitly as a GitHub Projects board; it is a view over project work, not the project's identity or source of truth.
- Use the [GitHub mapping](./references/work-project-management-model.md) for provider terms and [Work](./standards/work.md) for issues, relationships and completion. Follow the [task lifecycle](./guides/work-task-lifecycle.md) for delivery evidence. Cross-project strategic goals remain outside this initial model.

## Runtime Boundaries

- Keep support material local to the owning skill by default.
- Preserve the [identity and permissions supplied by the host](./standards/agents.md#agent-system). Invoke bare `gh` through the inherited `PATH`, environment and working directory. Select the repository with an explicit argument or API endpoint. Use [the shared runner](./lib/run-github-cli.js) in Canon scripts. Preserve the command’s streams and exit status, including host denials.
- Hoist support material to repo root only when it is used by 2+ live skills or 2+ live repo entrypoints, is a true repo-wide contract or shared tooling surface, or is a cold-path human doc with standalone value.
- A hoisted file must reduce total complexity instead of merely moving it.
- Hoisted files with only one meaningful live consumer should be reviewed for demotion.
- Put shared runtime code in root `lib/` or `utils/`. Shared code should depend on shared resources and code; skill workflows compose those modules in their own directories.
- For a workflow handoff, name the skill to load from the catalog. Link to maintained upstream documentation when a reader needs a specific section. Follow the [skill contribution guide](./skills/AGENTS.md) to package shared standards, references, and templates at skill-relative paths.
- Do not rely on `AGENTS.md` files inside skill storage paths to affect runtime behavior.
- Verify skill discovery after installation or cache synchronization. [Codex detects skill changes automatically](https://learn.chatgpt.com/docs/build-skills); if updated guidance is unavailable, try a fresh task, then restart only if it remains unavailable. Cache equality alone does not prove runtime pickup.

## Skill Design

- Prefer small atomic skills with one clear owned surface.
- When writing or reviewing an advisor, check that a human can complete and verify the task using the [primary guide](./standards/skills.md#primary-guidance) and its resources alone. Move any instructions that reader needs out of `SKILL.md` and into the guide or its templates.
- Avoid umbrella routers and mega-skills as the long-term steady state.
- Deterministic orchestrators are acceptable only when they call fixed sub-steps and do not act as dynamic routers.
- Prefer `merge`, `move`, `extract`, or `delete` before `add`.
- When consolidating skills, check their consumers and preserve distinct behavior. Leave aligned material alone.
- Treat description quality as the highest-leverage part of a skill because discovery depends on name plus description.
- Choose one primary owner for a multi-surface task and add companions only when the work truly crosses their surfaces.
- Treat user-facing artifacts such as generated `dist/` outputs and executable example suites as real ownership surfaces during skill design.
- Use the [Skills standard](./standards/skills.md) for skill types, modes and metadata. Apply the [skill contribution instructions](./skills/AGENTS.md) for this repository.
- If ownership needs a routing matrix to stay understandable, the skills are still too broad.
- When optimizing a collection of skills, review both each skill and the portfolio as a whole through Skill Advisor so overlap, contradictions, fragmented variants, and mega-skill behavior are visible.

## Canon Design

- Before retiring a file, reconcile its guidance with the current owner. Check remaining readers, skill links and package contents.
- Keep `definitions/`, `guides/`, `ideas/`, `standards/`, `references/`, `prompts/`, `bin/`, `scripts/`, `templates/`, and `values/` flat by default.
- Use [Write a Canon standard](./guides/docs-standard-authoring.md) for shared decisions in `standards/`. Use [Standards Review](./skills/standards-review/SKILL.md) to check affected consumers.
- For files in root `guides/`, `references/`, and `ideas/` with a clear primary standard, use `<id>-<subject>` in kebab-case. Omit skill types such as `advisor`. Use a descriptive name when ownership is shared or still open. Keep required filenames such as `README.md`.
- Preserve file formats and annotated starter suffixes such as `-example.yml.md`. Apply the convention as files are audited. When renaming a shared path, update its readers and skill-local links and check published links before retiring the old path.
- Add nested folders inside the flat canon buckets only after repeated pressure shows flat naming is no longer the simpler model.
- Use [Coding](./standards/coding.md) for language, runtime and checks, [Testing](./standards/testing.md) for test boundaries, and [Naming](./standards/naming.md) for filenames.
- Use [Projects](./standards/projects.md) for capability ownership and hoisting. Use the [module guide](./guides/code-typescript-module.md) for JavaScript and TypeScript boundaries and the [component test guide](./guides/test-typescript-component.md) to verify how collaborators work together.
- Use the [function guide](./guides/code-typescript-function.md) for individual JavaScript and TypeScript implementations and the [unit test guide](./guides/test-typescript-unit.md) for isolated behavior.
- Use the [documentation inventory](./references/docs-inventory.md) to find affected surfaces. Follow the [code comments guide](./guides/docs-code-comments.md) for inline and API documentation.
- Shared CLI, README, and frontend preference canon lives in [the CLI output guide](./guides/code-cli-output.md), [the README guide](./guides/docs-readme.md), and [frameworks](./standards/coding.md#frameworks) and [styling](./standards/coding.md#styling).
- Apply the module placement rules in every code-bearing scope, including individual skills, together with the Canon conventions below.
- In Canon, put maintainer commands in `bin/`, including those CI also calls. Use `scripts/` for agent or automation entrypoints, `lib/` for orchestration, `utils/` for independently testable units, and `test/` for tests owned by that scope.
- Put commands shared by a guide and its skill in root `scripts/`. [Mirror each entrypoint](./guides/skill-packaging.md) inside the skill so the guide can show one command for both readers. A Bun script can wrap that same entrypoint.
- Keep each scope's `test/` directory flat by default. Put specs, fakes, fixtures, and test-support code directly beneath `test/` with descriptive filenames instead of mirroring source-role folders.
- Apply the same hoisting test to tests as to source; root `test/` is only for root-owned or intentionally cross-scope coverage.
- Keep exploratory Tanaab proposals in the source repository's `ideas/` directory. Consult them for relevant exploration and discussion. Before implementing an idea, establish the task and authorization through the owning repository's normal issue workflow.
- Keep one readable source for each adopted value, definition, and standard. Values guide judgment and definitions supply shared terms.
- Use the shared [editorial status](./guides/docs-guide-authoring.md#editorial-status) in guide and standard front matter.
- Put instructions for a recognizable task in `guides/`. Start new guides there using the [guide format](./guides/docs-guide-authoring.md). Keep proposals for future guides in `ideas/`. A short guide can own an exact convention. Include worked examples alongside the steps they explain. Humans, skills, and repository instructions can use the same guide.
- Use `references/` for information readers look up, such as supported file formats, mappings, and schemas. Keep the first useful example in the guide. Link to the governing standard when a guide or reference applies a shared decision.
- Maintain one complete source for each advisor guide in `guides/`. Use [relative links](./guides/docs-guide-authoring.md#links) within Canon and [mirror required resources](./guides/skill-packaging.md) inside the skill. Follow the [adoption rules](./standards/skills.md#guide-adoption) for repository copies.
- In `definitions/`, use one file per independently referenced concept. Name it for the term (for example, `task.md`). Keep aliases and qualifications in the same entry. Link to the definition wherever the term needs explaining. Keep provider mappings and workflow instructions with their owners.
- In `values/`, name the file for the adopted value. Prefer one word when that is its name. Preserve a multiword name in kebab-case.
- Put reusable agent-facing workflows in `skills/`, and keep those skills focused on triggered behavior rather than general canon explanation.
- Use skills as workflow entrypoints. Keep skill-specific procedures in the owning `SKILL.md` or its explicitly required resources; root `prompts/` is for reusable request starters with value beyond one skill, not otherwise undiscoverable workflow policy.
- Use root `templates/` for shared artifacts contributors copy, fill in, import, or adapt. Follow [Write a guided template](./guides/docs-template-authoring.md) for naming and directives. Preserve reader-compatible formats such as fenced YAML in Markdown. Follow the Skill Standard for skill-local resource paths.
- Write walkthroughs so a person can follow the setup and steps, recognize the expected result and clean up if needed. Prefer [Leia](./guides/test-leia-scenario.md) when those steps can reliably verify installed behavior. Reserve `examples/<scenario>/README.md` for Leia scenarios. Use standalone Markdown for manual walkthroughs.
- Keep supplemental examples flat in `examples/`. Name them `<standard-id>-<good|bad>-<short-description>.<extension>`, such as `code-good-function-encapsulation.js`. Use the native extension for source and retain compound suffixes such as `.yml.md` for annotated examples.
- When rendering a `.mtpl.txt` file, follow [Render Model Template](./skills/render-model-template/SKILL.md#workflow). Keep template-specific choices in the template.
- After changing templates, run `bun run check:templates`. For changed partials, run `bun run sync:templates` before committing, review the reported consumers and check again. Keep updated copies in the same change as their owner.
- If the reusable artifact is a whole starter repository with committed structure, scripts, examples, and docs, prefer a template repository over a repo-root template file.
- Keep `bin/` and `scripts/` code-only. Put import-only modules in `lib/` or `utils/` and machine-readable data with its smallest appropriate owner.
- Keep repo-level scripts support-focused. Do not turn them into accidental product surfaces without intent.
- If a script may be bundled or exported, import its repo-owned runtime dependencies explicitly so `bun build` can follow them.

## Change Discipline

- When reviewing Canon, trace a disputed instruction to the source that governs it. Cite the conflicting passages and their practical effect. Correct the consumer when the decision still stands. If the difference suggests a better company decision, propose the source change for review first, then carry an adopted change through affected guides and skills.
- Apply the shared [commit-subject convention](./guides/work-commit-subject.md) when authoring issue-backed commits.
- When guidance is duplicated, move shared doctrine upward or delete the duplicate instead of preserving parallel copies.
- Call out ambiguity directly when two skills claim overlapping ownership.
- Before rolling a new canon release, invoke `$tanaab-project-review` for a read-only review of the whole repository and check the recommended order of fixes.
- Treat repository review findings and release readiness as separate conclusions. Reconcile the unreleased changelog against the latest versioned tag and run `tanaab-release-author` independently.

## Validation

- For skill work, check discovery shape, section structure, and bundled-resource paths.
- When manual or GitHub-hosted integration testing requires a disposable live repository, use `tanaabased/big-test-bucket`; keep ordinary unit tests local or fake-backed and clean up test-created state.
- For managed plugin changes, run `bun run test` and `bun run lint`. Package skills only in the disposable GitHub Actions checkout. Release jobs and PR rehearsals pack with lifecycle scripts disabled, check the extracted payload with `bun run check:package`, and run `tanaabased/actions/validate-codex-plugin@v1`.
- Do not update the live Codex installation during routine development or validation. Cache drift against a task worktree is expected and does not authorize Install or direct cache sync. For disposable verification, pass an isolated `--codex-home`, an explicit `--cache-path`, and `--missing-target create` to `bun run codex:check` and `bun run codex:sync`.
- For Me-managed installations, routine live updates belong to explicitly operator-requested Agent System Install against the trusted Me binding or the authorized nightly refresh, using merged `main` from the designated source checkouts with unchanged installation inputs. Report isolated validation separately from live runtime adoption.
