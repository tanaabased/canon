# Skill model and migration

A contributor with only a clone should have the same guidance for making a change as an agent with Canon installed. This proposal records the design for the skill migration in [Canon #144](https://github.com/tanaabased/canon/issues/144). The current [Skill Standard](../standards.old/skill-standard.md) governs existing skills while the new shapes are tried.

## Skill types

Choose the type by the reason someone invokes the skill. Use subject tags such as `docs`, `code`, `test`, and `metadata` for what it covers. For example, a changelog advisor can use `docs` even though the unreleased heading also carries release metadata.

| Type       | Deliverable                                                                                                                                    | Naming and variants                                                                                        |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Advisor    | Guidance for making and verifying one kind of change, plus a complete guide a repository can adopt. The advisor can make the requested change. | End the name in `-advisor`. Start with one shape across subjects.                                          |
| Operation  | A specific result for a target, such as a release draft, a milestone plan, a label change, or the installed plugin version.                    | Keep the name people would use for the job, such as `release-author`, `task-decomposer`, or `plugin-info`. |
| Assessment | A judgment or observation supported by evidence. A reviewer can explain a regression. A probe can report which files a reader opened.          | Use a descriptive ending such as `-reviewer`, `-check`, or `-probe`.                                       |

### Working section order

- **Contributor guide:** Open with the change the guide covers. The two worked drafts try the same three headings: `Conventions`, `Usage example`, and `Verification`. Use subject-specific subheadings within them. For documentation, show a finished artifact from representative inputs. For code, show how a caller uses it, the relevant implementation, and a check that catches a plausible regression. Revisit this outline with the remaining guidance in hand before encoding it in Skill Author.
- **Advisor wrapper:** Put the trigger and scope in the discovery description. Lead with `Workflow` to select the adopted or bundled guide and carry out the requested work. Put surface-specific inspection and verification in the portable guide. Use separate `Adopt the guide` and `Update the guide` sections. Update preserves local decisions and reuses adoption's root-entry and version rules. List real handoffs under `Related skills`.
- **Operation:** target and inputs, expected result, procedure, verification. Add preview, authorization, partial-failure recovery, and handoffs where the operation needs them. Prefer the Agent System entrypoint when applicable and preserve the supported standalone path. A read-only lookup can stay short.
- **Assessment:** question and scope, applicable criteria, evidence to inspect, findings and limits. Keep the method specific to the judgment. For an ordinary change, assess against the repository's adopted guidance and local decisions. An assessment can recommend a repair without applying it.

## One guide, several ways to find it

Author the portable Markdown once in `guides/`. Keep shared decisions with their governing standard and lookup material in `references/`. The wrapper records the upstream relationships. A relative symlink exposes the source at a skill-local path during development. Packaging materializes the file. The advisor seeds that same text into `contributors/<subject>.md`. [Canon skill resource placement](../skills/AGENTS.md)

The guide must stand alone across its scope. Put the rule, relevant example, and means of verification in the guide itself. Link to authoritative online sources where they help readers go deeper. Reading another guide, invoking a skill, or following a link into Canon must never be necessary to understand the change. Relationships between independently adopted guides belong in the repository's root entrypoints.

1. Before making the change, read the repository guide. If absent, use the bundled guide and offer adoption. If the user declines, proceed with the requested work. If an adopted guide exists but cannot be read, surface that problem before editing.
2. On acceptance, seed the whole guide, including conventions for features the repo may add later. Record its stable Canon source version. In `CONTRIBUTING.md`, link the guide and explain when a contributor needs it alongside another guide that is actually present. In `AGENTS.md`, give the relevant trigger and a direct path. Fit both entries into the existing structure.
3. The seeded copy belongs to the repository. Refresh on request, preserve local decisions, and reconcile substantive differences before replacing them. Repeating adoption at the same version should leave an already aligned repository unchanged.

Consider advisors for root `AGENTS.md` and `CONTRIBUTING.md` when their broader authoring responsibilities are defined. Those would be natural owners for how each file incorporates a guide. The worked wrappers describe the root edits directly while those advisors are proposals.

Split an advisor when two parts can be adopted or customized independently for different work. Vue component behavior and its tests belong together. A Vue library's exports belong with Vue, while configuring an npm release is useful across JavaScript, Vue, and plugin repositories. A guide that depends on several other reads to explain an ordinary change is a reason to revisit its scope.

### First two advisors

These two pilots now live in the advisor catalog. Each wrapper reads a relative symlink to its companion guide. The table shows sample root entries for an adopting repository.

| Surface                           | Changelog                                                        | Vue                                                                                        |
| --------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Agent workflow                    | [Changelog advisor](../skills/changelog-advisor/SKILL.md)        | [Vue advisor](../skills/vue-advisor/SKILL.md)                                              |
| Guide seeded into `contributors/` | [Writing changelog entries](../guides/docs-changelog-guide.md)   | [Working on Vue components](../guides/code-vue-guide.md)                                   |
| `CONTRIBUTING.md` link text       | Writing and checking unreleased changelog entries                | Changing a Vue component, its tests, or its library exports                                |
| `AGENTS.md` entry                 | Before editing `CHANGELOG.md`, read `contributors/changelog.md`. | Before changing Vue components, their tests, or their exports, read `contributors/vue.md`. |

## Starting catalog and intended destinations

These were the directory names at the start of the migration. The mapping preserves each job while leaving final public names to the migration.

| Disposition                       | Current skills                                                                                                                                                                                                                                                                                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Migrate to advisors               | `changelog-author`, `github-action-author`, `github-workflow-author`, `javascript-cli-author`, `shell-cli-author`, `readme-author`, `vitepress-author`, `vue-author`                                                                                                                                         |
| Migrate to host-specific advisors | `codex-plugin-author`, `openclaw-plugin-author`. Keep each host's packaging and installed-resource guidance with its advisor. Use the npm release advisor for common publication guidance.                                                                                                                   |
| Migrate to operations             | `github-issue-form-author`, `github-issue-schema-author`, `plugin-info`, `project-author`, `project-milestone-author`, `project-milestone-planner`, `release-author`, `task-author`, `task-decomposer`                                                                                                       |
| Migrate to assessments            | `architecture-review`, `cloud-reader-format-probe`, `project-review`, `task-completion-check`, `testing-review`                                                                                                                                                                                              |
| Split                             | `javascript-author` into JavaScript and npm release advisors. Split `skill-author` into the authoring operation and a skill reviewer for portfolio and preferred-tool assessment.                                                                                                                            |
| Retire after redistribution       | `javascript-repo-standardizer`. Move layout, Bun workspaces, base lint/format, TypeScript config, and scripts to JavaScript. Give Vue its lint layer, the workflow advisor its CI setup, and the npm release advisor its publication config. Move the starter files and callers with those responsibilities. |

## Advisor guide inventory

The catalog now contains the 12 advisors below. Ten author skills moved directly. JavaScript Author split into JavaScript and npm release. JavaScript Repo Standardizer retired after its workspace and baseline guidance moved to JavaScript, its Vue lint layer to Vue, its PR lint workflow to GitHub Workflow, and its package identity and publication checks to npm release.

The subject tag describes the work. The outlines below describe each guide’s scope. Review the guides side by side before standardizing their headings. Compare each guide with its former author skill and supporting resources before changing substantive guidance.

| Advisor                                                                                                                    | Primary tag | Contributor guide sections in reading order                                                                                                           |
| -------------------------------------------------------------------------------------------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`changelog-advisor`](../skills/changelog-advisor/SKILL.md) · [guide](../guides/docs-changelog-guide.md)                   | `docs`      | Selecting changes · Unreleased heading and entries · Checking entries against release history                                                         |
| [`readme-advisor`](../skills/readme-advisor/SKILL.md) · [guide](../guides/docs-readme-guide.md)                            | `docs`      | Reader and primary task · README mode and section order · Companion guides · Checking examples and links                                              |
| [`vitepress-advisor`](../skills/vitepress-advisor/SKILL.md) · [guide](../guides/code-vitepress-guide.md)                   | `docs`      | Pages and navigation · Components and theme · Building the site and checking page reachability                                                        |
| [`javascript-advisor`](../skills/javascript-advisor/SKILL.md) · [guide](../guides/code-javascript-guide.md)                | `code`      | Modules and workspaces · JS and TS implementation · Lint, formatting, and type checks · Unit and subsystem tests                                      |
| [`javascript-cli-advisor`](../skills/javascript-cli-advisor/SKILL.md) · [guide](../guides/code-javascript-cli-guide.md)    | `code`      | Commands and flags · Help, streams, and errors · Package entrypoint · Testing the shipped executable                                                  |
| [`shell-cli-advisor`](../skills/shell-cli-advisor/SKILL.md) · [guide](../guides/code-shell-cli-guide.md)                   | `code`      | Commands and flags · Help, streams, and errors · Wrappers, quoting, and exit status · Shell-specific tests                                            |
| [`vue-advisor`](../skills/vue-advisor/SKILL.md) · [guide](../guides/code-vue-guide.md)                                     | `code`      | Component API and accessible behavior · Rendering and styling · Usage examples · Component tests · Library exports and consumer checks                |
| [`github-action-advisor`](../skills/github-action-advisor/SKILL.md) · [guide](../guides/code-github-action-guide.md)       | `code`      | Action inputs and outputs · Metadata and runtime entrypoint · Committed build · Smoke test through `uses: ./` · Release refs                          |
| [`codex-plugin-advisor`](../skills/codex-plugin-advisor/SKILL.md) · [guide](../guides/code-codex-plugin-guide.md)          | `code`      | Manifest and discovery · Bundled skills and resources · Package contents · Installation checks · Host-specific delivery                               |
| [`openclaw-plugin-advisor`](../skills/openclaw-plugin-advisor/SKILL.md) · [guide](../guides/code-openclaw-plugin-guide.md) | `code`      | Manifest and configuration · SDK registration and runtime behavior · Plugin tests · Package and installed-runtime checks · Registry-specific delivery |
| [`github-workflow-advisor`](../skills/github-workflow-advisor/SKILL.md) · [guide](../guides/ci-github-workflow-guide.md)   | `ci`        | Events and permissions · Jobs, matrices, and reusable workflows · Required checks · Verifying workflow changes                                        |
| [`npm-release-advisor`](../skills/npm-release-advisor/SKILL.md) · [guide](../guides/release-npm-release-guide.md)          | `release`   | Release source and channel · Prepare and pack · Verify the tarball · GitHub Actions publication and retry                                             |

### Choosing sections and owners

- **Documentation and metadata.** A written guide needs a reader, an organizing principle, examples, and a way to check its claims. A machine-read artifact needs its fields, their meaning, its consumers, and a compatibility check. Use the latter outline for a metadata-led advisor when one is identified. Today the changelog's tokenized heading, an action's `action.yml`, and a plugin's manifest each belong with the product whose behavior they control.
- **Code and tests.** Describe the public behavior and implementation first, then the test inputs, assertions, and smallest execution boundary that proves it. Differences such as shell argument forwarding and Vue keyboard interaction warrant their own subject headings. A future advisor for authoring tests could use `test` as its primary tag. The existing Testing Review assesses test quality and remains an assessment.
- **CI and release.** The code or testing guide owns what a test must prove and how to run it. The GitHub workflow guide owns when CI runs it, with which permissions, and which job supplies the required check. The npm release guide owns the source version, channel, and exact tarball that gets prepared, checked, and published. It includes the GitHub Actions wiring needed for that path. A contributor wiring a release should be able to complete it from the release guide alone.

For example, changing a Vue component's keyboard behavior belongs with Vue, moving its test job from push to pull requests belongs with GitHub workflow design, and changing the npm prerelease channel belongs with npm release. All three may touch YAML. Keep the service in the skill name when its interface defines the job. Use `ci` to group CI skills across services if another service gains an owner.

## Migration order

1. **Work the shapes by hand.** Start with the changelog and Vue pairs. Move the remaining advisor guidance into draft guides by subject before fixing type-specific headings in the generator. Read each as a contributor with only the clone. Use Release Author and Testing Review to settle the minimum operation and assessment sections. Preserve independently callable modes such as release readiness.
2. **Teach the author and reviewer.** Adopt the proven section orders and naming in the Skill Standard, Skill Author templates, scaffolder, and validator. Keep existing skills valid under their old shapes during the transition. Extract Skill Reviewer and run it on the existing collection using the proposed destinations. Keep the source links and skill handoffs in the wrappers.
3. **Migrate by related owners.** For each advisor, reconcile existing skill instructions, standards, and references into one portable guide. Preserve useful decisions and record content questions for later. Migrate JavaScript, Vue, npm delivery, and the repo standardizer together where ownership moves. For operations and assessments, preserve the inputs, effects, permissions, evidence, and recovery behavior their callers rely on.
4. **Move callers with each change.** Update discovery names and tags, skill handoffs, prompts, agent metadata, icon or emoji conventions once chosen, scripts, examples, and known downstream callers. Retire an old entrypoint after its responsibilities have a home. Remove transitional type support once the catalog has migrated and its supported consumers are accounted for.
   Once the skill set has settled, review each skill’s primary subject tag against its governing standard and decide separately for Codex and OpenClaw whether the skill belongs in ordinary discovery or should be invoked explicitly.
5. **Verify through adoption and use.** In a disposable repo, exercise first adoption, decline, repeat adoption, a repo-specific override, and requested refresh. Check the files a contributor actually receives. Exercise an ordinary edit and review against the adopted rule. Check source discovery, packaged resources, and representative Codex and OpenClaw behavior through their normal entrypoints.
6. **Review for release.** Account for all 27 starting skills, check for lost guidance or material contradictions with Canon's values, definitions, and standards, and run the normal project and release reviews. Keep broader changes to the substance of company guidance for a separate content pass.
