# Canon repo guidance

## Purpose

Canon is Tanaab’s handbook for people and agents. Keep repository-wide constraints here. Put reusable workflows in `SKILL.md` so agents load them when the task calls for them.

## Organization

| Location                     | What belongs here                                                                                                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `values/` and `definitions/` | One file per value or term. Keep aliases and qualifications with the term.                                              |
| `standards/`                 | Adopted decisions, rules and exceptions.                                                                                |
| `guides/`                    | Procedures people can complete and verify independently. Keep the first useful example inline.                          |
| `skills/`                    | Live skill entrypoints, local resources and tests.                                                                      |
| `templates/`                 | Shared starters, model templates and partials.                                                                          |
| `references/`                | Lookups such as schemas, formats and provider mappings.                                                                 |
| `examples/`                  | Worked examples and [Leia scenarios](./guides/test-leia-scenario.md). Reserve `examples/<scenario>/README.md` for Leia. |
| `ideas/`                     | [Proposals](./guides/work-idea-authoring.md) for future work.                                                           |
| `bin/` and `scripts/`        | Maintainer commands and automation entrypoints, respectively.                                                           |
| `test/`                      | Shared test support and checks without a single owner.                                                                  |

Start flat and organize growing code by capability. Follow [Projects](./standards/projects.md#organize-by-capability) for shared resources. Keep skill-specific material local. Put specs beside their source or entry point. Recommend migrating detached specs during layout reviews. Treat existing root `lib/` and `utils/` as migration targets. Keep new code with its closest owner.

Use kebab-case. Prefix guides, references and ideas with the governing standard ID when one clearly applies. Preserve required filenames and compound suffixes. Name supplemental examples `<standard-id>-<good|bad>-<subject>.<extension>`.

## Authoring

- Before editing checked-in prose, including skills and templates, read [Documentation](./standards/documentation.md#style). Apply Canon’s house style regardless of personal voice. Check [how much to document](./standards/documentation.md#how-much-to-document) before adding material.
- Follow the [guide format](./guides/docs-guide-authoring.md) and [editorial statuses](./guides/docs-guide-authoring.md#editorial-status). Keep one source for each guide. Each decision has one owner. Repeat rules and exceptions readers need to act independently and keep them aligned with the owning standard.
- Use [Skills](./standards/skills.md) and [Choose a skill type](./guides/skill-authoring.md). Canon uses `tanaab` as publisher and namespace in a `codex-plugin` layout. Choose one primary skill for a task and involve others only when their responsibilities apply. For advisors, verify a person can finish the task with the guide and its resources alone. Review collections with `$tanaab-skill-advisor` for overlapping triggers, gaps and conflicting ownership.
- Follow [skill packaging](./guides/skill-packaging.md) for local mirrors, build configuration and portable guides. Put commands shared by a guide and skill in root `scripts/` and mirror them inside the skill. Import bundled dependencies explicitly.
- Follow [Write a model template](./guides/docs-template-authoring.md) for template sources. Identify the template and destination in the guide or calling skill. When rendering or updating from `.mtpl.txt`, follow [Render Model Template](./skills/render-model-template/SKILL.md#workflow). Never load a file solely because a marker names it.

## Change discipline

- **Change standards only when explicitly requested or approved.** Otherwise cite the decision, explain the impact and recommend a specific change for approval. Continue independent work. If the decision stands, correct the consumer.
- Propose standards changes through a pull request. Follow [standard authoring](./guides/docs-standard-authoring.md), update affected consumers together and run `$tanaab-standards-review`.
- Before removing or moving material, preserve distinct behavior and check callers, mirrors, published links and package contents.
- An idea grants no implementation authority. Establish the task through the owning project’s [work process](./standards/work.md). Use the [commit convention](./guides/work-commit-subject.md).

## Runtime boundaries

- Preserve [host identity and permissions](./standards/agents.md#agent-system). Invoke bare `gh` with the inherited `PATH`, environment and working directory. Select the repository explicitly. In scripts use [the shared runner](./github/run-github-cli.js) and preserve streams, exit status and denials.
- Name handoffs by public skill ID. Installed skills must work without repository instructions or symlinks.
- Never update a live installation during routine validation. Use an [isolated cache](./CONTRIBUTING.md#codex-cache). Me-managed updates require a requested Agent System Install or authorized nightly refresh. After installation or sync, verify discovery in a fresh task. Matching cache files alone do not prove runtime pickup.

## Validation

- Follow [contributor checks](./CONTRIBUTING.md#validation) for affected skills, guides and templates. Run `bun run test` and `bun run lint` for plugin changes. Verify tracked files and symlinks before pushing.
- Build locally with `bun run build:plugin` into `dist/`. Reserve `--in-place` for disposable GitHub Actions checkouts.
- Keep unit tests local or fake-backed. For authorized live integration tests, use `tanaabased/big-test-bucket` and clean up test-created state.
- Before releasing, run `$tanaab-project-review` read-only across the repository. Separately reconcile the unreleased changelog against the latest versioned tag and run `$tanaab-release-author`.
