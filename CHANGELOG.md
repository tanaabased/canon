## {{ UNRELEASED_VERSION }} - [{{ UNRELEASED_DATE }}]({{ UNRELEASED_LINK }})

### Shared

- Added `apply`, `ask` and `skip` policies so agents know when to use Canon, ask first or follow a project’s conventions. [#144](https://github.com/tanaabased/canon/issues/144)
- Added a guided tour to `$tanaab-plugin-info` that groups installed skills by task and suggests three prompts to try. [#144](https://github.com/tanaabased/canon/issues/144)
- Expanded Canon from 27 to 43 skills, backed by 12 standards and 45 guides for people and agents. [#144](https://github.com/tanaabased/canon/issues/144)
- Introduced 37 skill IDs and retired 21 as part of the redesign, including splits, consolidations and renames. [#144](https://github.com/tanaabased/canon/issues/144)
- Made contributor guides portable, with links from `AGENTS.md` and `CONTRIBUTING.md` and a record of the Canon revision each guide came from. [#144](https://github.com/tanaabased/canon/issues/144)
- Replaced generic GitHub authentication checks with reads of the repository or issue the task actually needs. [#162](https://github.com/tanaabased/canon/pull/162)
- Replaced single-purpose writing skills with advisors that can draft, review or normalize existing work. [#144](https://github.com/tanaabased/canon/issues/144)
- Updated `bun run build:plugin` to verify a new `dist/` before replacing the last working build, leaving source links intact. [#160](https://github.com/tanaabased/canon/pull/160)

### Reviewing and migrating projects

- Added `enforce` to `$tanaab-project-review` for checking a whole repository or selected paths against every applicable Canon requirement. [#144](https://github.com/tanaabased/canon/issues/144)
- Added a verification pass to `$tanaab-project-migrator` that revisits affected checks and reports remaining work and exceptions. [#144](https://github.com/tanaabased/canon/issues/144)
- Combined architecture and testing reviews in `$tanaab-project-review`, with findings ranked by impact and gaps in evidence listed separately. [#144](https://github.com/tanaabased/canon/issues/144)
- Introduced `$tanaab-project-migrator` to preview file moves, guide adoption and test changes before applying them. [#144](https://github.com/tanaabased/canon/issues/144)

### Planning and tracking work

- Added `$tanaab-commit-message-advisor` for the first commit, issue-backed changes and follow-up commits on a pull request. [#144](https://github.com/tanaabased/canon/issues/144)
- Added `$tanaab-idea-advisor` to capture proposals, compare overlapping ideas and record why an idea closed in its deletion commit. [#144](https://github.com/tanaabased/canon/issues/144)
- Added work size, complexity and impact assessments to `$tanaab-task-author` when creating or normalizing issues. [#144](https://github.com/tanaabased/canon/issues/144)
- Combined planning and progress checks in `$tanaab-milestone-author`, which offers to close nonempty milestones once all issues are closed. [#144](https://github.com/tanaabased/canon/issues/144)
- Extended `$tanaab-project-author` to preview repository settings, access, labels and issue fields against the owner’s policy. [#144](https://github.com/tanaabased/canon/issues/144)
- Updated `$tanaab-task-author` to use the repository’s issue forms and split larger tasks into linked sub-issues with blockers. [#144](https://github.com/tanaabased/canon/issues/144)

### Writing and organizing code

- Added `$tanaab-typescript-module-advisor` to group JavaScript and TypeScript by capability and move tests alongside the code they exercise. [#144](https://github.com/tanaabased/canon/issues/144)
- Added Bash and PowerShell examples to `$tanaab-shell-cli-advisor` for repeated options, debug output and noninteractive use. [#144](https://github.com/tanaabased/canon/issues/144)
- Separated function design from module layout so `$tanaab-typescript-function-advisor` can check inputs, results and side effects in isolation. [#144](https://github.com/tanaabased/canon/issues/144)
- Updated `$tanaab-typescript-cli-advisor` with quick and full help, environment overrides and a single Bun entrypoint that can ship to Node. [#144](https://github.com/tanaabased/canon/issues/144)
- Updated `$tanaab-vue-advisor` to check how components expose props, slots, events and keyboard interactions. [#144](https://github.com/tanaabased/canon/issues/144)

### Testing and continuous integration

- Added `$tanaab-selective-testing-advisor` to identify suites worth splitting, map examples to labels and check selection against a full run. [#144](https://github.com/tanaabased/canon/issues/144)
- Added `$tanaab-typescript-unit-test-advisor` for isolated behavior and `$tanaab-typescript-component-test-advisor` for wiring and recovery. [#144](https://github.com/tanaabased/canon/issues/144)
- Added `$tanaab-vue-component-test-advisor` to test rendered controls, visible state and emitted events with Vitest and Vue Test Utils. [#144](https://github.com/tanaabased/canon/issues/144)
- Fixed the CLI examples so `sites url -- --help` treats `--help` as a name and `slug` reports its source version from any directory. [#144](https://github.com/tanaabased/canon/issues/144)
- Introduced `$tanaab-leia-advisor` to turn a user task into a runnable Markdown example with setup, commands and observable results. [#144](https://github.com/tanaabased/canon/issues/144)
- Reworked Canon’s examples into 13 runnable Leia scenarios and added a check for scenarios missing from CI or discovered more than once. [#144](https://github.com/tanaabased/canon/issues/144)
- Updated `$tanaab-github-action-advisor` to check an action’s declared inputs and outputs against its implementation and a calling workflow. [#144](https://github.com/tanaabased/canon/issues/144)
- Updated `$tanaab-github-workflow-advisor` with reusable setup steps, selective test matrices and release rehearsals. [#144](https://github.com/tanaabased/canon/issues/144)

### Opening and reviewing pull requests

- Added `$tanaab-pull-request-advisor` to draft titles, summaries and test evidence and distinguish `Closes` from `Refs`. [#144](https://github.com/tanaabased/canon/issues/144)
- Added `$tanaab-pull-request-labeler` to preview or apply test labels based on the full diff, dependencies and available test groups. [#144](https://github.com/tanaabased/canon/issues/144)
- Added re-review guidance to `$tanaab-pull-request-review` for checking fixes and outstanding findings against the latest commit. [#144](https://github.com/tanaabased/canon/issues/144)
- Introduced `$tanaab-pull-request-review` to check scope, CI, documentation and changelog coverage, then recommend a GitHub verdict. [#144](https://github.com/tanaabased/canon/issues/144)

### Writing documentation

- Added `$tanaab-agents-md-advisor` to define repository scope, point agents to local guides and trim instructions that no longer help. [#144](https://github.com/tanaabased/canon/issues/144)
- Added `$tanaab-contributing-advisor` for source installation, safe local checks, issue submission and a list of adopted guides. [#144](https://github.com/tanaabased/canon/issues/144)
- Added `$tanaab-markdown-card-advisor` for consistent previews, findings and results in chat, Markdown and GitHub forms. [#144](https://github.com/tanaabased/canon/issues/144)
- Extended `$tanaab-changelog-advisor` to review unreleased changes by default or normalize a selected release, range or full history. [#144](https://github.com/tanaabased/canon/issues/144)
- Updated `$tanaab-readme-advisor` to choose a layout and move longer installation, CLI, configuration and API instructions into companion pages. [#144](https://github.com/tanaabased/canon/issues/144)

### Building VitePress sites

- Added `$tanaab-vitepress-docs-advisor` for navigation, containers and theme components, with checks for content lost in Markdown exports. [#144](https://github.com/tanaabased/canon/issues/144)
- Added `$tanaab-vitepress-theme-advisor` for reusable themes, subthemes and global components, including installation in a consuming site. [#144](https://github.com/tanaabased/canon/issues/144)
- Split site setup into `$tanaab-vitepress-site-advisor`, with starters for documentation and marketing sites and a plan for moving existing pages. [#144](https://github.com/tanaabased/canon/issues/144)

### Creating skills and templates

- Added `$tanaab-guide-advisor` to check whether someone can follow a guide and verify the result without an agent. [#144](https://github.com/tanaabased/canon/issues/144)
- Added `$tanaab-standard-advisor` to clarify which decisions a standard owns and where its exceptions apply. [#144](https://github.com/tanaabased/canon/issues/144)
- Introduced `$tanaab-standards-review` to trace decisions from Canon’s standards into guides, skills, templates and examples. [#144](https://github.com/tanaabased/canon/issues/144)
- Paired `$tanaab-template-advisor` for writing templates with `$tanaab-render-model-template` for filling them with project details. [#144](https://github.com/tanaabased/canon/issues/144)
- Updated `$tanaab-skill-advisor` to check overlapping triggers, missing coverage and whether a skill ships the resources it needs. [#144](https://github.com/tanaabased/canon/issues/144)

### Packaging plugins and publishing releases

- Added `$tanaab-clawhub-release-advisor` for OpenClaw plugin archives, publisher access and dry runs. [#144](https://github.com/tanaabased/canon/issues/144)
- Added `$tanaab-npm-release-advisor` to check the packed archive, trusted publishing and distribution tags. [#144](https://github.com/tanaabased/canon/issues/144)
- Disabled automatic invocation of `$tanaab-cloud-reader-format-probe`, which checks which bundled files Codex Cloud can read. [#144](https://github.com/tanaabased/canon/issues/144)
- Extended `$tanaab-release-author` to check unreleased entries against the previous tag before drafting GitHub release notes. [#144](https://github.com/tanaabased/canon/issues/144)
- Separated release jobs so maintainers can retry repository, npm or ClawHub publication independently. [#144](https://github.com/tanaabased/canon/issues/144)
- Updated `$tanaab-codex-plugin-advisor` to check hooks, packaged skills and discovery after installation or an update. [#144](https://github.com/tanaabased/canon/issues/144)
- Updated `$tanaab-openclaw-plugin-advisor` to verify the installed plugin’s entrypoints, commands and bundled resources. [#144](https://github.com/tanaabased/canon/issues/144)

## v0.16.0 - [November 21, 2026](https://github.com/tanaabased/canon/releases/tag/v0.16.0)

- Standardized README headers and badge rows across `$tanaab-readme-author` starters.
- Switched `bun run build:plugin` and `bun run check:package` to published `@tanaab/codex-tools` `1.1.0` for Cloud skill packaging and verification. [#138](https://github.com/tanaabased/canon/issues/138) [#141](https://github.com/tanaabased/canon/pull/141)
- Updated `$tanaab-changelog-author` to name affected components by their machine IDs, including the `$` prefix for skills.
- Updated `$tanaab-javascript-repo-standardizer` to recommend keeping modules, commands, and focused specs side by side in small capabilities.

## v0.15.6 - [November 21, 2026](https://github.com/tanaabased/canon/releases/tag/v0.15.6)

### Bug Fixes

- Removed the explicit-invocation restriction from `tanaab-cloud-reader-format-probe` so the skill is eligible for automatic discovery. [#136](https://github.com/tanaabased/canon/issues/136) [#139](https://github.com/tanaabased/canon/pull/139)

### Improvements

- Standardized Canon starter fill-ins on `{{ lower_snake_case }}`. Skill Author accepts both padded and compact tokens and preserves GitHub Actions expressions. [#139](https://github.com/tanaabased/canon/pull/139)
- Updated package verification to recognize whole template link placeholders while continuing to flag missing local files. [codex-tools#48](https://github.com/tanaabased/codex-tools/pull/48) [#139](https://github.com/tanaabased/canon/pull/139)

## v0.15.5 - [November 21, 2026](https://github.com/tanaabased/canon/releases/tag/v0.15.5)

### New Features

- Added `tanaab-cloud-reader-format-probe` to check which installed file formats the Codex Cloud skill reader can open. [#136](https://github.com/tanaabased/canon/issues/136) [#137](https://github.com/tanaabased/canon/pull/137)
- Added `tanaab-plugin-info` to report the loaded Canon version, author, and shipped skills. [#124](https://github.com/tanaabased/canon/issues/124) [#137](https://github.com/tanaabased/canon/pull/137)

### Improvements

- Switched `bun run build:plugin` to package skills in place in disposable CI checkouts and `bun run check:package` to verify extracted packages with Codex Tools. [#131](https://github.com/tanaabased/canon/issues/131) [#137](https://github.com/tanaabased/canon/pull/137)

## v0.15.4 - [November 20, 2026](https://github.com/tanaabased/canon/releases/tag/v0.15.4)

### New Features

- Added dark-mode variants of the Canon plugin logo and composer icon.

### Bug Fixes

- Bundled both scaffold icons into `init-skill.js` so the copied command can generate them on its own. [#134](https://github.com/tanaabased/canon/pull/134)
- Fixed the Bash CLI starter failing without arguments on macOS Bash 3.2 and dropping environment items when `--item` follows `--`. [#134](https://github.com/tanaabased/canon/pull/134)
- Included shared references and templates in all 25 packaged skills so nested resource paths resolve locally. [#134](https://github.com/tanaabased/canon/pull/134)
- Moved workflow, PowerShell, Vue, and Prettier starters into annotated Markdown references for the Cloud skill reader. [#134](https://github.com/tanaabased/canon/pull/134)
- Preserved existing skills when `tanaab-skill-author` rejects a replacement requested with `--force`. [#134](https://github.com/tanaabased/canon/pull/134)

### Improvements

- Changed the plugin display name to Canon and the developer credit to Tanaab Maneuvering Systems LLC.
- Isolated skill builds from untracked checkout files while preserving working-tree edits to tracked release inputs. [#134](https://github.com/tanaabased/canon/pull/134)
- Updated `check:package` to verify reference-style Markdown links and catch links to known unreadable starter formats throughout each skill. [#134](https://github.com/tanaabased/canon/pull/134)
- Updated the small icons for all 25 skills and newly scaffolded skills to use Tanaab green (`#00996A`) on light and dark backgrounds.

## v0.15.3 - [November 20, 2026](https://github.com/tanaabased/canon/releases/tag/v0.15.3)

- Bundled 12 more commands for standalone execution, including issue schema inspection, issue form rendering, and task completion checks. [#132](https://github.com/tanaabased/canon/issues/132) [#133](https://github.com/tanaabased/canon/pull/133)
- Packaged the remaining 21 skills with skill-local resources, bringing all 25 Canon skills into the Cloud packaging check. [#132](https://github.com/tanaabased/canon/issues/132) [#133](https://github.com/tanaabased/canon/pull/133)
- Shipped the default icon for `tanaab-skill-author` as readable text so the scaffolder can recreate the PNG through a text-only skill reader. [#132](https://github.com/tanaabased/canon/issues/132) [#133](https://github.com/tanaabased/canon/pull/133)

## v0.15.2 - [November 19, 2026](https://github.com/tanaabased/canon/releases/tag/v0.15.2)

- Added per-skill globs to `bun run build:plugin` for selecting commands and copying shared files into unoccupied paths. [#127](https://github.com/tanaabased/canon/issues/127) [#129](https://github.com/tanaabased/canon/pull/129)
- Bundled `tanaab-skill-author` and `tanaab-task-decomposer` commands for standalone execution. Only the scaffolder needs the default icons. [#127](https://github.com/tanaabased/canon/issues/127) [#129](https://github.com/tanaabased/canon/pull/129)
- Excluded the build-only execution template from shared files copied into packaged skills.
- Made shared references readable inside packaged `tanaab-changelog-author` and flattened resource paths in `tanaab-task-author`. [#127](https://github.com/tanaabased/canon/issues/127) [#129](https://github.com/tanaabased/canon/pull/129)
- Rejected the packaged execution marker in skills without bundled commands so their instructions cannot point to a missing inventory.
- Updated `check:package` to detect broken links inside the reference documents shipped with `tanaab-changelog-author`.
- Updated `tanaab-project-review` to check comment casing in source code and documentation examples.

## v0.15.1 - [November 19, 2026](https://github.com/tanaabased/canon/releases/tag/v0.15.1)

- Added `bun run build:plugin` to bundle `tanaab-task-author` commands and copy shared resources into the release package. [#126](https://github.com/tanaabased/canon/issues/126) [#128](https://github.com/tanaabased/canon/pull/128)
- Moved packaged `tanaab-task-author` commands from `dist/` to `scripts/` so direct callers can use the same paths in a checkout and an installed package. [#126](https://github.com/tanaabased/canon/issues/126) [#128](https://github.com/tanaabased/canon/pull/128)

## v0.15.0 - [November 18, 2026](https://github.com/tanaabased/canon/releases/tag/v0.15.0)

- Added personal-account setup for Work size, Complexity, and Impact to `tanaab-github-issue-schema-author`. [#120](https://github.com/tanaabased/canon/issues/120) [#121](https://github.com/tanaabased/canon/pull/121)
- Fixed `tanaab-github-issue-form-author` to use enabled repository types and preserve native field values from personal repositories.
- Fixed `tanaab-github-issue-schema-author` to report readable repository fields and types when organization or pinning reads fail. [#119](https://github.com/tanaabased/canon/issues/119) [#122](https://github.com/tanaabased/canon/pull/122)
- Fixed `tanaab-github-issue-schema-author` to require successful repository verification before reporting personal fields as aligned.
- Updated `tanaab-task-author` to discover issue types and estimate fields from the target repository and keep uncertain placements unresolved. [#119](https://github.com/tanaabased/canon/issues/119) [#122](https://github.com/tanaabased/canon/pull/122)

## v0.14.1 - [November 17, 2026](https://github.com/tanaabased/canon/releases/tag/v0.14.1)

- Made `tanaab-task-author` self-contained with bundled commands, local references, and cloud copy-and-run guidance. [#110](https://github.com/tanaabased/canon/issues/110)
- Raised the minimum supported OpenClaw version to `2026.11.3`. [#115](https://github.com/tanaabased/canon/pull/115)
- Restored required ClawHub publication in the release workflow. [#115](https://github.com/tanaabased/canon/pull/115)

## v0.14.0 - [November 16, 2026](https://github.com/tanaabased/canon/releases/tag/v0.14.0)

- Added canonical label inspection, planning, and synchronization across repositories to `tanaab-github-issue-schema-author`.
- Added `tanaab-architecture-review` and `tanaab-testing-review` with source-grounded improvement plans. [#107](https://github.com/tanaabased/canon/pull/107)
- Added evidence-based label reassessment to task workflows while preserving unrelated labels.
- Clarified eligibility in all eight canonical label descriptions.
- Fixed PowerShell CLI starter options losing precedence over environment defaults. [#107](https://github.com/tanaabased/canon/pull/107)
- Fixed `tanaab-skill-author` YAML escaping and validation for descriptions containing punctuation. [#107](https://github.com/tanaabased/canon/pull/107)
- Fixed `tanaab-task-author` to allow explicitly minor corrections without a revision-summary comment. [#107](https://github.com/tanaabased/canon/pull/107)
- Fixed `tanaab-task-author` to require an explicit hard external blocker for `blocked`; dependencies alone no longer qualify.
- Fixed `tanaab-task-decomposer` to retain successful issue creation when GitHub returns an incomplete receipt. [#107](https://github.com/tanaabased/canon/pull/107)
- Made ClawHub publication best effort so its failures don't block npm or repository publication. [#102](https://github.com/tanaabased/canon/issues/102) [#103](https://github.com/tanaabased/canon/pull/103)
- Renamed `tanaab-project-optimizer` to `tanaab-project-review` and shared owner-specific review criteria across all three reviewers. [#107](https://github.com/tanaabased/canon/pull/107)
- Standardized review reports with shared code, tests, documentation, and devops coverage summaries, breadth/depth estimates, and explicit inspection gaps. [#107](https://github.com/tanaabased/canon/pull/107)
- Strengthened review completeness, maintenance-change tracing, and failure-isolation checks. [#107](https://github.com/tanaabased/canon/pull/107)
- Unified plugin runtime contracts and targeted local validation guidance. [#107](https://github.com/tanaabased/canon/pull/107)

## v0.13.0 - [October 28, 2026](https://github.com/tanaabased/canon/releases/tag/v0.13.0)

### New Features

- Added independent `pirog` skill ownership through `--owner` in `tanaab-skill-author`. [#90](https://github.com/tanaabased/canon/issues/90) [#99](https://github.com/tanaabased/canon/pull/99)
- Added optional repository decision guidance and evidence-based reconsideration to `tanaab-project-optimizer`. [#91](https://github.com/tanaabased/canon/issues/91) [#98](https://github.com/tanaabased/canon/pull/98)
- Added support for restricting canonical `main` pushes and merges to designated users in `tanaab-project-author`. [#79](https://github.com/tanaabased/canon/pull/79)

### Improvements

- Added a shared documentation style with repository overrides and adopted it for Canon's checked-in prose. [#89](https://github.com/tanaabased/canon/issues/89) [#96](https://github.com/tanaabased/canon/pull/96)
- Added asynchronous update, disposal, and optional-enhancement failure guidance to `tanaab-vue-author`. [#101](https://github.com/tanaabased/canon/pull/101)
- Added bounded subprocess diagnostics that preserve complete machine results and the original failure status. [#101](https://github.com/tanaabased/canon/pull/101)
- Added durable automation launcher guidance for supported runtime upgrades. [#101](https://github.com/tanaabased/canon/pull/101)
- Added explicit policy-reading requirements across all skills and collection-wide review to `tanaab-skill-author`. [#78](https://github.com/tanaabased/canon/pull/78)
- Added recorded-response evidence and replay guidance to `tanaab-openclaw-plugin-author`. [#77](https://github.com/tanaabased/canon/issues/77) [#97](https://github.com/tanaabased/canon/pull/97)
- Expanded `ideas/` to shared Tanaab product, module, and repository proposals, with a selective CI feasibility sketch.
- Replaced standalone optimization prompts with scoped `tanaab-project-optimizer` reviews and preferred-tool review in `tanaab-skill-author`. [#78](https://github.com/tanaabased/canon/pull/78)
- Required `tanaab-github-workflow-author` to justify `workflow_dispatch` with a concrete operator use case. [#93](https://github.com/tanaabased/canon/issues/93) [#100](https://github.com/tanaabased/canon/pull/100)
- Required `tanaab-project-optimizer` to report and plan small corrections alongside substantial improvements. [#78](https://github.com/tanaabased/canon/pull/78)
- Separated read-only reviews from mutations in `tanaab-skill-author` and release readiness from drafting in `tanaab-release-author`. [#78](https://github.com/tanaabased/canon/pull/78)
- Strengthened guidance for ownership changes, justified abstractions, and compatibility appropriate to project maturity. [#78](https://github.com/tanaabased/canon/pull/78)
- Updated documentation reviews to move useful scenario detail into existing Leia examples while retaining essential product guidance. [#78](https://github.com/tanaabased/canon/pull/78)

### Bug Fixes

- Corrected installed skill-command guidance to resolve scripts from their owning skill paths. [#78](https://github.com/tanaabased/canon/pull/78)
- Limited additive-field safeguards to their mode in `tanaab-github-issue-schema-author`. [#78](https://github.com/tanaabased/canon/pull/78)
- Scoped `tanaab-project-author` maintenance checks to avoid unrelated inspections during ordinary use. [#78](https://github.com/tanaabased/canon/pull/78)

### Testing and Delivery

- Added cache upgrade coverage for restored resources, retired skills, and unrelated-file preservation in `tanaab-codex-plugin-author`. [#101](https://github.com/tanaabased/canon/pull/101)
- Added configuration contract coverage through each supported runtime adapter while preserving documented differences. [#101](https://github.com/tanaabased/canon/pull/101)
- Added shared guidance for strict units, bounded components, end-to-end flows, and static evidence. [#78](https://github.com/tanaabased/canon/pull/78) [#86](https://github.com/tanaabased/canon/issues/86) [#94](https://github.com/tanaabased/canon/pull/94)
- Moved packaged command and CLI starter checks into Leia examples, including required PowerShell coverage. [#78](https://github.com/tanaabased/canon/pull/78)
- Removed redundant repository checks that froze documentation and workflow structure. [#78](https://github.com/tanaabased/canon/pull/78)
- Required Leia examples to declare critical paths, coverage boundaries, and evidence limits. [#88](https://github.com/tanaabased/canon/issues/88) [#95](https://github.com/tanaabased/canon/pull/95)
- Simplified shared Leia setup and made workflow readability take precedence over conditional setup optimizations. [#78](https://github.com/tanaabased/canon/pull/78)
- Updated `tanaab-javascript-author` and `tanaab-github-workflow-author` to prefer tokenless npm publication and channel syncing. [#82](https://github.com/tanaabased/canon/issues/82) [#83](https://github.com/tanaabased/canon/pull/83)

## v0.12.1 - [September 29, 2026](https://github.com/tanaabased/canon/releases/tag/v0.12.1)

- Clarified npm channel selection by GitHub release status in `tanaab-javascript-author` and `tanaab-github-workflow-author`. [#72](https://github.com/tanaabased/canon/issues/72) [#73](https://github.com/tanaabased/canon/pull/73)
- Updated `tanaab-javascript-author`'s npm release template to use `sync-edge-tag`. [#72](https://github.com/tanaabased/canon/issues/72) [#73](https://github.com/tanaabased/canon/pull/73)
- Updated `tanaab-release-author` to separate GitHub status from SemVer and verify Latest after publication. [#72](https://github.com/tanaabased/canon/issues/72) [#73](https://github.com/tanaabased/canon/pull/73)

## v0.12.0 - [September 26, 2026](https://github.com/tanaabased/canon/releases/tag/v0.12.0)

- Clarified machine-name and version formatting in `tanaab-changelog-author` and shared documentation guidance.
- Clarified shared runtime-version, deterministic-testing, and native OpenClaw manifest guidance. [#71](https://github.com/tanaabased/canon/pull/71)
- Corrected installation instructions and updated `@tanaab/codex-tools` to `1.0.2`. [#71](https://github.com/tanaabased/canon/pull/71)
- Expanded `tanaab-vue-author` with component tests using `vitest` and `@vue/test-utils`, npm packaging, and consumer examples. [#71](https://github.com/tanaabased/canon/pull/71)
- Replaced the bundled Vue playground with `@tanaab/component-playground` and a minimal documentation example. [#71](https://github.com/tanaabased/canon/pull/71)
- Replaced version-pinned guidance links with maintained upstream documentation and compatibility requirements. [#71](https://github.com/tanaabased/canon/pull/71)
- Updated `eslint` to `10.11.0`. [#70](https://github.com/tanaabased/canon/pull/70)
- Updated `tanaab-codex-plugin-author` with native skill discovery, hook testing, and npm payload guidance. [#71](https://github.com/tanaabased/canon/pull/71)
- Updated `tanaab-project-optimizer` and skill optimization guidance to assess preferred-tool adoption and compatible updates.
- Updated `tanaab-vitepress-author` to delegate component testing to `tanaab-vue-author`. [#71](https://github.com/tanaabased/canon/pull/71)

## v0.11.0 - [September 21, 2026](https://github.com/tanaabased/canon/releases/tag/v0.11.0)

### Installation and Distribution

- Added native OpenClaw 2026.9.5 installation, optional Canon skill guidance, and ClawHub publication. [#40](https://github.com/tanaabased/canon/issues/40)
- Moved Canon plugin distribution to npm with isolated package checks and updated installation guidance. [#67](https://github.com/tanaabased/canon/pull/67)
- Replaced `codexsync` with direct Codex Tools commands and GitHub Action plugin validation. [#64](https://github.com/tanaabased/canon/pull/64)

### Skills and Guidance

- Added Codex Plugin Author for npm packaging, artifact validation, and archive migration. [#67](https://github.com/tanaabased/canon/pull/67)
- Added preferred-tool guidance and optimizer adoption checks across skills. [#67](https://github.com/tanaabased/canon/pull/67)
- Added repository description and topic alignment to Project Author. [#68](https://github.com/tanaabased/canon/pull/68)
- Clarified task titles to lead with the observable problem or outcome. [#69](https://github.com/tanaabased/canon/pull/69)
- Limited documentation additions and repeated verification to justified gaps. [#68](https://github.com/tanaabased/canon/pull/68)

### Development and Validation

- Clarified Bun development and consumer-runtime checks, with explicit Bun execution in baseline scripts. [#68](https://github.com/tanaabased/canon/pull/68) [#69](https://github.com/tanaabased/canon/pull/69)
- Separated routine skill validation from implementation tests and cache maintenance. [#69](https://github.com/tanaabased/canon/pull/69)
- Standardized parallel publication jobs with matching names and checkouts pinned to the release event SHA. [#68](https://github.com/tanaabased/canon/pull/68)
- Updated Leia scenarios for compatible `@lando/leia` 2.x releases, explicit Bun execution, and module-aware harnesses. [#58](https://github.com/tanaabased/canon/issues/58)

## v0.10.0 - [September 13, 2026](https://github.com/tanaabased/canon/releases/tag/v0.10.0)

- Added shared issue-backed commit guidance with explicit Agent System prefix ownership. [#50](https://github.com/tanaabased/canon/pull/50)
- Added the authoring agent's voice guidance to task drafts before preview and approval. [#53](https://github.com/tanaabased/canon/pull/53)
- Fixed incomplete child-title searches being treated as complete duplicate checks. [#54](https://github.com/tanaabased/canon/pull/54)
- Fixed PowerShell template tests hanging or timing out during help and version checks. [#49](https://github.com/tanaabased/canon/pull/49)
- Fixed repository-policy inspection missing collaborators and invitations beyond the first page. [#54](https://github.com/tanaabased/canon/pull/54)
- Fixed unsafe overlapping cache paths and file, directory, and symlink replacement in `codexsync`. [#54](https://github.com/tanaabased/canon/pull/54)
- Updated authoring and optimization skills to require an unmet reader need before adding documentation. [#48](https://github.com/tanaabased/canon/pull/48)
- Updated issue authoring to default to compact bodies and include only necessary, evidence-backed deliverables. [#53](https://github.com/tanaabased/canon/pull/53)
- Updated Leia guidance for `@lando/leia@1.0.0-beta.9` or newer, removing obsolete special-character workarounds. [#52](https://github.com/tanaabased/canon/pull/52)

## v0.9.0 - [August 25, 2026](https://github.com/tanaabased/canon/releases/tag/v0.9.0)

### Breaking Changes

- Removed Task score, its diagnostics, audit comments, and schema ownership from the canonical task model. [#27](https://github.com/tanaabased/canon/issues/27) [#29](https://github.com/tanaabased/canon/pull/29)
- Removed the organization `Task score` field and legacy `tanaab/task-metadata/v1` fallback compatibility. [#28](https://github.com/tanaabased/canon/issues/28) [#30](https://github.com/tanaabased/canon/pull/30)

### New Features

- Added `tanaab-project-milestone-author` for verified milestone lifecycle, scheduling, and task-membership changes. [#18](https://github.com/tanaabased/canon/issues/18) [#24](https://github.com/tanaabased/canon/pull/24)
- Added `tanaab-project-milestone-planner` for bounded coverage analysis, capacity-aware task selection, and owner handoffs. [#20](https://github.com/tanaabased/canon/issues/20) [#22](https://github.com/tanaabased/canon/pull/22) [#31](https://github.com/tanaabased/canon/pull/31)
- Added `tanaab-task-decomposer` for keep-or-split review, shallow child graphs, and verified publication. [#19](https://github.com/tanaabased/canon/issues/19) [#25](https://github.com/tanaabased/canon/pull/25)

### Improvements

- Expanded `tanaab-task-decomposer` with milestone-reframing recommendations and `tanaab-project-milestone-author` handoffs. [#26](https://github.com/tanaabased/canon/issues/26) [#32](https://github.com/tanaabased/canon/pull/32)

### Bug Fixes

- Fixed unset or unsupported `Work size` values being interpreted as `0` during task observation and decomposition.

### Policy and Guidance

- Tightened README and skill-authoring guidance to preserve complete references while removing redundant implementation detail.
- Updated `tanaab-task-author` to keep task payloads out of shell commands and approval rules. [#22](https://github.com/tanaabased/canon/pull/22)

## v0.8.0 - [August 14, 2026](https://github.com/tanaabased/canon/releases/tag/v0.8.0)

### New Features

- Added isolated unattended OpenClaw tool-call scenario guidance using `openclaw exec-policy preset yolo`.
- Added public namespace and plugin-container support to `tanaab-skill-author`.
- Added shared release-destination guidance for Codex archives, GitHub Actions, npm packages, and OpenClaw registries.
- Added `tanaab-github-issue-form-author` for low-friction `Task`, `Bug`, and `Feature` forms plus repository alignment. [#17](https://github.com/tanaabased/canon/pull/17)
- Added `tanaab-github-issue-schema-author` for issue fields, presentation, labels, and bounded synchronization. [#17](https://github.com/tanaabased/canon/pull/17)
- Added `tanaab-task-author` for canonical task assessment, publication, normalization, rescoring, and fallback migration. [#17](https://github.com/tanaabased/canon/pull/17)

### Policy and Guidance

- Defined canonical `Task`, `Bug`, and `Feature` templates, metadata, scoring, and pull-request completion contracts. [#17](https://github.com/tanaabased/canon/pull/17)
- Updated Leia scenario guidance to prefer fail-fast newline command sequencing over equivalent `&&` chains.
- Updated `tanaab-openclaw-plugin-author` for `cli/` placement, host output and logging APIs, machine modes, and diagnostic namespaces.
- Updated `tanaab-openclaw-plugin-author` for SDK boundary ownership and independent npm and ClawHub pipelines.

### Improvements

- Reorganized the root README around installation, repository surfaces, and a categorized live-skill catalog.
- Updated `tanaab-github-action-author` and `tanaab-openclaw-plugin-author` for the shared release-destination contract.
- Updated `tanaab-javascript-author` and `tanaab-javascript-repo-standardizer` for the shared release-destination contract.
- Updated `tanaab-project-optimizer` to inspect contract-required task-management surfaces that are missing or stale. [#17](https://github.com/tanaabased/canon/pull/17)
- Updated `tanaab-task-author` to reuse explicit write authorization, prefer standard input, and apply an evidence-backed `Urgency: None` default. [#17](https://github.com/tanaabased/canon/pull/17)
- Updated `tanaab-task-completion-check` to require a linked completion pull request for code and non-code tasks. [#17](https://github.com/tanaabased/canon/pull/17)

### Bug Fixes

- Fixed GitHub CLI routing for `tanaab-github-issue-form-author`, `tanaab-github-issue-schema-author`, and `tanaab-task-author`. [#17](https://github.com/tanaabased/canon/pull/17)
- Fixed GitHub CLI routing for `tanaab-project-author`, `tanaab-release-author`, and `tanaab-task-completion-check`. [#17](https://github.com/tanaabased/canon/pull/17)
- Fixed `tanaab-task-author` rescoring to preserve every existing issue field during replacement writes. [#17](https://github.com/tanaabased/canon/pull/17)

### Developer Notes

- Marked `@tanaab/canon` private to prevent npm publication.
- Updated the release workflow to run `bun run codex:validate` after formatting staged release changes.

## v0.7.0 - [August 1, 2026](https://github.com/tanaabased/canon/releases/tag/v0.7.0)

- Added GitHub Actions guidance for explicit Homebrew update policy and freshness checks before dependency installation.
- Added `tanaab-openclaw-plugin-author` for native manifests, SDK entrypoints, package validation, and npm/ClawHub delivery. [#11](https://github.com/tanaabased/canon/pull/11)
- Expanded and consolidated Leia guidance for fixtures, assertions, helpers, process lifecycles, model-backed scenarios, and runnable starters.
- Updated README guidance to prefer concise, non-obvious code-block comments and treat template comments as removable scaffolding.

## v0.6.0 - [July 28, 2026](https://github.com/tanaabased/canon/releases/tag/v0.6.0)

### Breaking Changes

- Changed the coding-skill contract from `GitHub Actions Workflow` to the required `GitHub Actions` automation map. [#9](https://github.com/tanaabased/canon/pull/9)
- Renamed the Canon package from `@tanaabased/canon` to `@tanaab/canon` under the canonical npm-scope policy. [#9](https://github.com/tanaabased/canon/pull/9)

### New Features

- Added an optional `Deployment` lifecycle for coding skills with one canonical delivery mechanism. [#9](https://github.com/tanaabased/canon/pull/9)
- Added canonical Bun workflow templates for unit tests, linting, frontend builds, and trusted npm publishing. [#9](https://github.com/tanaabased/canon/pull/9)
- Added tokenless npm trusted-publishing guidance for release channels, package dry runs, and conditional builds. [#9](https://github.com/tanaabased/canon/pull/9)

### Policy and Guidance

- Added durable JavaScript testing guidance for assertion strength, version metadata, injected time, and integration boundaries. [#9](https://github.com/tanaabased/canon/pull/9)
- Standardized Tanaab-owned npm package identities on `@tanaab` while preserving GitHub and plugin-native identifiers. [#9](https://github.com/tanaabased/canon/pull/9)
- Updated Leia scenarios to omit runner-local cleanup on ephemeral CI and use conditional built-in `Cleanup` sections. [#10](https://github.com/tanaabased/canon/pull/10)

### Bug Fixes

- Fixed Canon's Leia guidance for ESM repositories by treating generated CommonJS harnesses as package-boundary consumers. [#10](https://github.com/tanaabased/canon/pull/10)
- Fixed release workflows to format and validate version-stamped files before syncing generated mutations. [#9](https://github.com/tanaabased/canon/pull/9)

## v0.5.0 - [July 27, 2026](https://github.com/tanaabased/canon/releases/tag/v0.5.0)

### Breaking Changes

- Changed `bun run lint` to enforce ESLint and Prettier; Canon validation remains available through `bun run codex:validate`. [#7](https://github.com/tanaabased/canon/pull/7)
- Renamed `tanaab-github-release-author` to `tanaab-release-author` without a compatibility alias. [#7](https://github.com/tanaabased/canon/pull/7)
- Replaced `tanaab-github-checks-triage` with the task-first `tanaab-task-completion-check`. [#7](https://github.com/tanaabased/canon/pull/7)
- Required `metadata.openclaw` and `--openclaw-emoji` for Canon skill scaffolding and validation. [#7](https://github.com/tanaabased/canon/pull/7)

### New Features

- Added `Optimization` facets to applicable skills and type-shaped Skill Author scaffolds. [#7](https://github.com/tanaabased/canon/pull/7)
- Added README companion-guide templates for advanced, topical, and docs-wrapper content. [#7](https://github.com/tanaabased/canon/pull/7)
- Added `tanaab-project-author` for GitHub-backed project creation, policy inspection, and confirmed settings synchronization. [#7](https://github.com/tanaabased/canon/pull/7)
- Added `tanaab-project-optimizer` for read-only cross-surface audits, staged plans, and convergence decisions. [#7](https://github.com/tanaabased/canon/pull/7)
- Added `tanaab-task-completion-check` for issue criteria, linked pull requests, reviews, checks, and failure evidence. [#7](https://github.com/tanaabased/canon/pull/7)

### Policy and Guidance

- Added conditional TypeScript and Bun workspace monorepo baselines without making `src/` the default. [#7](https://github.com/tanaabased/canon/pull/7)
- Adopted ESLint and standalone Prettier as the required JavaScript and TypeScript lint and format baseline. [#7](https://github.com/tanaabased/canon/pull/7)
- Clarified CLI and Leia conventions for environment variables, literal matching, lowercase test prose, safe negative tests, and example support.
- Defined GitHub-backed mappings for projects, tasks, milestones, changes, validation, and releases. [#7](https://github.com/tanaabased/canon/pull/7)
- Expanded README policy with an 80/20 content split, companion-guide signals, visual entrypoints, and a docs-site threshold. [#7](https://github.com/tanaabased/canon/pull/7)
- Standardized JavaScript and TypeScript scopes around `bin`, `scripts`, `lib`, `utils`, and flat owner-local tests. [#7](https://github.com/tanaabased/canon/pull/7)
- Standardized optimization operations, portfolio review, dependency ordering, and a no-churn convergence gate. [#7](https://github.com/tanaabased/canon/pull/7)
- Updated CI policy to separate independent gates, prefer Ubuntu and macOS, and require explicit versioned Windows coverage. [#7](https://github.com/tanaabased/canon/pull/7)

### Improvements

- Expanded focused tests for project policy, task completion, skill validation, CLI templates, and Vue code generation. [#7](https://github.com/tanaabased/canon/pull/7)
- Pinned Canon to Bun `1.3.14` across local and CI metadata. [#7](https://github.com/tanaabased/canon/pull/7)
- Refreshed canonical workflows and examples to use `actions/checkout@v7`. [#6](https://github.com/tanaabased/canon/pull/6) [#7](https://github.com/tanaabased/canon/pull/7)
- Reorganized Canon JavaScript into thin entrypoints, orchestration libraries, one-function utilities, and flat tests. [#7](https://github.com/tanaabased/canon/pull/7)
- Separated pull-request lint and unit-test checks into independent workflows and status identities. [#7](https://github.com/tanaabased/canon/pull/7)
- Updated plugin discovery, prompts, and metadata for TypeScript, project management, optimization, and OpenClaw. [#7](https://github.com/tanaabased/canon/pull/7)
- Updated the root README with visual identity, truthful status badges, and release-archive installation guidance. [#7](https://github.com/tanaabased/canon/pull/7)

### Bug Fixes

- Fixed generated skill default-prompt grammar. [#7](https://github.com/tanaabased/canon/pull/7)
- Fixed PowerShell template argument handling and cross-platform smoke startup. [#7](https://github.com/tanaabased/canon/pull/7)
- Fixed release stamping so package, plugin, CLI, and tag versions share one resolved value. [#7](https://github.com/tanaabased/canon/pull/7)
- Fixed release workflow version expansion and terminal setup. [#7](https://github.com/tanaabased/canon/pull/7)
- Fixed `tanaab-release-author` to target the default branch and verify existing tags before reuse. [#7](https://github.com/tanaabased/canon/pull/7)

## v0.4.0 - [May 1, 2026](https://github.com/tanaabased/canon/releases/tag/v0.4.0)

### Canon

- Added `ideas/branding-accessibility-skill.md` for future visual accessibility ownership.
- Added `references/vitepress-markdown-pages.md` for VitePress Markdown page UI, global component reuse, and page reachability.
- Documented high-value helper contracts across canon sync, CLI support, utility, and skill-author scripts.
- Updated coding skill standards to require `## Documentation` lifecycle sections.
- Updated `references/inline-code-and-api-docs.md` to prefer useful JSDoc tags for exported helpers.

### Skills

- Added component-level accessibility guidance to `tanaab-vue-author`.
- Added playground-first Vue component documentation fallbacks with schema-driven generated usage code.
- Updated current coding skills with dedicated `## Documentation` sections.
- Updated JavaScript and CLI authoring guidance for API docs, help surfaces, and documentation routing.
- Updated Vue and VitePress guidance for component docs, Markdown pages, and reusable frontend boundaries.

## v0.3.1 - [April 26, 2026](https://github.com/tanaabased/canon/releases/tag/v0.3.1)

- Added release archive checks that reinstall production dependencies before packaging canon bundles.

## v0.3.0 - [April 26, 2026](https://github.com/tanaabased/canon/releases/tag/v0.3.0)

### Canon

- Added `codexsync` for validating and syncing managed plugin cache state.
- Added PR unit-test workflow coverage for canon validation on Ubuntu and macOS.
- Fixed release version stamping for `.codex-plugin/plugin.json`.
- Updated CLI standards for version help text, dimmed usage placeholders, and release-stampable script versions.
- Updated JavaScript repo canon for Bun-first validation helpers and canon script structure.
- Updated Leia scenario guidance for release-shaped CLI examples and focused assertions.

### Skills

- Added `tanaab-github-release-author` for release readiness, version selection, changelog-backed release notes, and GitHub Release drafts.
- Updated `tanaab-javascript-author` for Codex 5.5 readiness and focused JavaScript test guidance.
- Updated `tanaab-javascript-cli-author` and `tanaab-shell-cli-author` templates for aligned version help text.
- Updated `tanaab-vitepress-author` and `tanaab-vue-author` to clarify VitePress and Vue ownership boundaries.

## v0.2.0 - [April 11, 2026](https://github.com/tanaabased/canon/releases/tag/v0.2.0)

### Canon

- Added canonical Markdown buckets for durable guidance, future ideas, stable references, reusable prompts, and shared templates.
- Added a Codex plugin that executes and enforces the live Tanaab canon through installable skills.
- Added a local development flow for plugin symlinks, targeted validation, and day-to-day canon maintenance.
- Added a release-ready install path for versioned archives, personal marketplace setup, and Codex plugin installation.
- Added repo-wide standards for changelog shape, CLI behavior, inline code docs, JavaScript repo structure, and README authoring.

### Skills

- Added `tanaab-changelog-author` for `CHANGELOG.md` drafting, maintenance, and changelog-contract alignment.
- Added `tanaab-github-action-author` for GitHub Action product surfaces such as `action.yml`, committed runtime files, and action README contracts.
- Added `tanaab-github-checks-triage` for GitHub-hosted CI failure investigation and actionable failure summaries.
- Added `tanaab-github-workflow-author` for GitHub Actions workflow graphs, including triggers, permissions, reusable workflows, and job topology.
- Added `tanaab-javascript-author` for JavaScript and Bun implementation work, especially low-coupling helpers and utility logic.
- Added `tanaab-javascript-cli-author` for true Bun CLI product surfaces such as entrypoints, help output, versioning, and packaging contracts.
- Added `tanaab-javascript-repo-standardizer` for JavaScript and Bun repo baselines such as layout, linting, formatting, and baseline scripts.
- Added `tanaab-readme-author` for repository README structure and standardization.
- Added `tanaab-shell-cli-author` for Bash and PowerShell CLI surfaces, including wrappers, help output, and shell safety behavior.
- Added `tanaab-skill-author` for canon skill scaffolding, standardization, and validation.
- Added `tanaab-vitepress-author` for VitePress docs and static-site surfaces.
- Added `tanaab-vue-author` for Vue 3 frontend implementation surfaces such as components and Composition API flows.
