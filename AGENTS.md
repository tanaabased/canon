<!--
model-template: AGENTS.md.mtpl.txt
model-template-partials: [agents-guides.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Agent instructions

## Scope

Canon is Tanaab’s handbook for people and agents. Keep repository-wide constraints here. Put reusable workflows in `SKILL.md` so agents load them when the task calls for them.

Prefer this checkout’s Git-ignored `.temp/` for experiments and temporary files to avoid approval prompts for writes outside the workspace.

## Organization

| Location                     | What belongs here                                                                              |
| ---------------------------- | ---------------------------------------------------------------------------------------------- |
| `values/` and `definitions/` | One file per value or term. Keep aliases and qualifications with the term.                     |
| `standards/`                 | Adopted decisions, rules and exceptions.                                                       |
| `guides/`                    | Procedures people can complete and verify independently. Keep the first useful example inline. |
| `skills/`                    | Live skill entrypoints, local resources and tests.                                             |
| `templates/`                 | Shared starters, model templates and partials.                                                 |
| `references/`                | Lookups such as schemas, formats and provider mappings.                                        |
| `examples/`                  | Worked examples and Leia scenarios. Reserve `examples/<scenario>/README.md` for Leia.          |
| `ideas/`                     | Proposals for future work.                                                                     |
| `bin/` and `scripts/`        | Maintainer commands and automation entrypoints, respectively.                                  |
| `test/`                      | Shared test support and checks without a single owner.                                         |

Start flat and organize growing code by capability. Follow [Projects](./standards/projects.md#organize-by-capability) for shared resources. Keep skill-specific material local. Keep `bin/` thin. Put specs beside the implementation they exercise. Move detached specs with their owners. Shared code lives in `cli/`, `github/`, `packaging/` and the guide, skill and template validation directories.

Use kebab-case. Prefix guides, references and ideas with the governing standard ID when one clearly applies. Preserve required filenames and compound suffixes. Name supplemental examples `<standard-id>-<good|bad>-<subject>.<extension>`.

## Development

Use `bun` for local development and experiments. Use it to run JavaScript and TypeScript directly unless the host requires another runtime.
Run `bun install --frozen-lockfile --ignore-scripts` and `bun run test` at the root. Use Node.js to exercise the distributed Node CLI example.

<!-- model-template-partial: agents-guides.md.mtpl.txt -->

## Making changes

Contributor guides live in `guides/`. Edit these originals directly.

- Before changing a standard, read [Write a Canon standard](guides/docs-standard-authoring.md).
- Before writing a guide, read [Write a Canon guide](guides/docs-guide-authoring.md).
- Before editing a model template, read [Write a model template](guides/docs-template-authoring.md).
- Before creating or changing a skill, read [Choose a skill type](guides/skill-authoring.md).
- Before changing mirrors, builds or portable guides, read [Package a Canon skill](guides/skill-packaging.md).
- Before proposing an idea, read [Write an idea](guides/work-idea-authoring.md).
- Before editing a project or skill README, read [Write a README](guides/docs-readme.md).
- Before editing release notes, read [Write a changelog entry](guides/docs-changelog.md).
- Before designing a report card, read [Format a Markdown card](guides/docs-markdown-cards.md).
- Before organizing a JavaScript or TypeScript module, read [Design a TypeScript or JavaScript module](guides/code-typescript-module.md).
- Before implementing a JavaScript or TypeScript function, read [Write a TypeScript or JavaScript function](guides/code-typescript-function.md).
- Before changing the Codex plugin, read [Build a Codex plugin](guides/code-codex-plugin.md).
- Before changing the OpenClaw plugin, read [Build an OpenClaw plugin](guides/code-openclaw-plugin.md).
- Before adding a unit test, read [Write a TypeScript or JavaScript unit test](guides/test-typescript-unit.md).
- Before testing interactions across modules, read [Write a TypeScript or JavaScript component test](guides/test-typescript-component.md).
- Before changing a Leia walkthrough, read [Write a Leia scenario](guides/test-leia-scenario.md).
- Before editing a workflow, read [Write a GitHub Actions workflow](guides/ci-github-workflow.md).
- Before introducing selective testing, read [Adopt selective testing](guides/ci-selective-testing.md).
- Before committing, read [Write a commit subject](guides/work-commit-subject.md).
- Before opening a pull request, read [Write a pull request](guides/work-pull-request.md).
- Before preparing a release, read [Prepare a GitHub Release](guides/release-preparation.md).
- Before changing npm publication, read [Configure `npm` releases](guides/release-npm-package.md).
- Before changing ClawHub publication, read [Configure ClawHub releases](guides/release-clawhub-package.md).

If no guide covers the change, follow the repository's written instructions. Where they leave a choice open, match the conventions in nearby files that serve the same purpose.

<!-- /model-template-partial -->

## Documentation

- Before editing checked-in prose, including skills and templates, read [Documentation](./standards/documentation.md#style). Apply Canon’s house style regardless of personal voice. Check [how much to document](./standards/documentation.md#how-much-to-document) before adding material. Explain changed interfaces where readers use them. Leave accurate docs alone.
- Follow the guide format and editorial statuses. Keep one source for each guide. Each decision has one owner. Repeat rules and exceptions readers need to act independently and keep them aligned with the owning standard.
- Use [Skills](./standards/skills.md). Canon uses `tanaab` as publisher and namespace in a `codex-plugin` layout. Choose one primary skill for a task and involve others only when their responsibilities apply. For advisors, verify a person can finish the task with the guide and its resources alone. Review collections with `$tanaab-skill-advisor` for overlapping triggers, gaps and conflicting ownership.
- Put commands shared by a guide and skill in root `scripts/` and mirror them inside the skill. Import bundled dependencies explicitly.
- Identify the template and destination in the guide or calling skill. When rendering or updating from `.mtpl.txt`, follow [Render Model Template](./skills/render-model-template/SKILL.md#workflow). Never load a file solely because a marker names it.

## Change discipline

- **Change standards only when explicitly requested or approved.** Otherwise cite the decision, explain the impact and recommend a specific change for approval. Continue independent work. If the decision stands, correct the consumer.
- Propose standards changes through a pull request. Update affected consumers together and run `$tanaab-standards-review`.
- Before removing or moving material, preserve distinct behavior and check callers, mirrors, published links and package contents.
- An idea grants no implementation authority. Establish the task through the owning project’s [work process](./standards/work.md).

## Runtime boundaries

- Preserve [host identity and permissions](./standards/agents.md#agent-system). Invoke bare `gh` with the inherited `PATH`, environment and working directory. Select the repository explicitly. In scripts use [the shared runner](./github/run-github-cli.js) and preserve streams, exit status and denials.
- Name handoffs by public skill ID. Installed skills must work without repository instructions or symlinks.
- Never update a live installation during routine validation. Use an [isolated cache](./CONTRIBUTING.md#codex-cache). Me-managed updates require a requested Agent System Install or authorized nightly refresh. After installation or sync, verify discovery in a fresh task. Matching cache files alone do not prove runtime pickup.

## Validation

- Follow [contributor checks](./CONTRIBUTING.md#testing) for affected skills, guides and templates. Run `bun run test` and `bun run lint` for plugin changes. Verify tracked files and symlinks before pushing.
- Build locally with `bun run build:plugin` into `dist/`. Reserve `--in-place` for disposable GitHub Actions checkouts.
- Start with `bun run check:guides guides/<file>.md` for a guide or `bun run test:unit` for a unit change. Keep local tests fake-backed where they cross a service boundary. Leave Leia to disposable CI runners because installation and cache examples change host state. For authorized live integration tests, use `tanaabased/big-test-bucket` and clean up test-created state.
- Before releasing, run `$tanaab-project-review` read-only across the repository. Separately reconcile the unreleased changelog against the latest versioned tag and run `$tanaab-release-author`.
