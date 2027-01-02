# Project review checklist

Respect the requested targets, [adoption decision](../standards/projects.md#using-canon), advisor filters and exclusions. Hosted checks require explicit scope. Keep the full advisor reviews in both cases.

- **Review.** Start with the applicable checks below. Add checks required by the request, adopted rules, advisors or evidence. Check current runner selection even without a move. For moves, also trace affected consumers (O5), including build inputs.
- **Review with `enforce`.** Start from every row in the numbered groups, independently of the ordinary list. For a whole project account for all nine groups, including absent targets. For a narrower request account for every row in scope. Reconcile the IDs against the tables before reporting. Explain exclusions separately, including hosted settings outside scope.

| Ordinary checks | What to look for                                                                   |
| --------------- | ---------------------------------------------------------------------------------- |
| O1, O3          | Capability ownership and decisions buried in wrappers                              |
| D1, D3, D8      | README accuracy, security policy and working references                            |
| G4, G5          | People and agents can find the guides already in use                               |
| T2, T3, T4      | Manifest, scripts and effective lint, formatting and type coverage                 |
| E1, E2, E4, E5  | Tests reach the intended source, runners discover them and examples teach one task |
| C1, C2          | Workflows run the required checks                                                  |
| P1              | The package ships its public interface                                             |
| R1, R2          | Version, changelog and independent publication from the intended source            |
| H1              | Local issue and pull request templates fit their workflows                         |

Use each check ID with its target. Record applicability, owner, evidence and result. Split components when answers differ. A missing file alone cannot tell you whether it belongs. Distinguish a verified result, a demonstrated gap, an accepted exception, an inapplicable check and missing evidence. Cite the reason for exceptions and exclusions.

Use the named skills for their own decisions. During review, run only advisor reviews. For operations, inspect existing artifacts and results against the criteria here. Use available evidence at the reviewed revision for builds, installations, rehearsals and hosted runs. Never infer a successful run from configuration. For source-only requests, check the wiring and state the execution limit. An excluded run leaves no gap in that review. When the requested outcome needs a run, missing results leave that claim unchecked.

## 📁 01 · Organization and naming

Use `$tanaab-typescript-module-advisor` for module boundaries, `$tanaab-typescript-function-advisor` for functions and `$tanaab-vue-advisor` for components. Follow the project's language and public interfaces.

| Check             | Where it applies and what to verify                                                                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| O1 Layout         | Small projects start flat. Larger projects group related implementation, tests and resources by capability. Check each independently usable component as a root.                   |
| O2 Legacy folders | Trace top-level `utils/`, `lib/` and similar folders to their consumers. Identify the closest owner for misplaced files. Explain retained paths and genuine shared code.           |
| O3 Boundaries     | Keep independently testable decisions in small units. Check that wrappers delegate and shared code lives with its nearest common owner.                                            |
| O4 Commands       | For executable projects, `bin/` contains thin launchers, with automation in `scripts/`. Keep implementation and specs outside `bin/`.                                              |
| O5 Moves          | Trace moves through imports, exports, aliases, fixtures, docs, scripts, mirrors and packaging. Check which files watchers, static checks, lint and type rules now include or miss. |
| O6 Projects       | Inventory the project and component boundaries, local decisions and dependencies using the rules below.                                                                            |
| O7 Naming         | Inventory every kind of name and message in scope. Check each occurrence against the applicable convention.                                                                        |
| O8 Compatibility  | Trace renames through O5. Distinguish display names from stable IDs. Check public imports before retiring old paths.                                                               |

### O3 · Decisions inside a capability

1. Trace each entry point through the decisions, transformations and effects it coordinates. Find tests that need a whole component to exercise one rule. A large file or several specs sharing a stem is a reason to inspect the behavior, never enough to justify a split.
2. With the owning advisor, identify the smallest decision that has clear inputs and an independently testable outcome. Check for an existing owner. Show what the wrapper would still do and what becomes easier to test. Keep inseparable details together.
3. Trace the tests back to each decision and the public behavior. Flag a rule buried in a wrapper when it forces unrelated setup or hides untested branches. Check that focused tests can isolate the decision and that integration tests still cover the wiring. Stop when another split would only add indirection.

### Project and naming inventories

Use the bundled standards as the checklists. Keep the section and row or rule name with each result. For ordinary reviews, check the rules and names encountered. For `enforce` or an explicit inventory, account for every row and rule in scope, including absent categories and exclusions. Stay within the selected targets and affected callers.

| Inventory                                                                                     | What to inspect                                                                                                                                                                                                                 |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Using Canon](../standards/projects.md#using-canon)                                           | Resolve adoption once per target. Check the [GitHub inventory](../standards/projects.md#github) against local tooling. Check [repository defaults](../standards/projects.md#repository-defaults) only in authorized H2–H4 work. |
| [Boundaries](../standards/projects.md#boundaries)                                             | Apply each rule to the project and each independently usable component. Trace consumers, public entry points, coordinated changes, ownership and release schedules. Flag proposed splits for a decision.                        |
| [Organization](../standards/projects.md#organize-by-capability)                               | Walk each root. Map implementation, tests, docs and shared resources to their closest owner. Check each rule and [exception](../standards/projects.md#exceptions), including required paths and links to local instructions.    |
| [Company](../standards/naming.md#company) and [namespaces](../standards/naming.md#namespaces) | Compare each spelling and namespace rule across product names, repositories, packages, catalogs and public examples.                                                                                                            |
| [Styles](../standards/naming.md#styles)                                                       | Use one check per table row. Find all matching declarations and uses, including prose and emitted text. Check source stems, casing and suite qualifiers separately. Apply the fallback for unlisted kinds.                      |
| [Rules](../standards/naming.md#rules) and [exceptions](../standards/naming.md#exceptions)     | Identify who controls each name before recommending a change. Check consistency across callers. Preserve host spellings, user data and published contracts. Require an agreed compatibility plan for public renames.            |

For each naming row, define what you count and where you searched. For example, count package script keys once and trace their callers separately. Split large searches by capability. Prefer the project's file list, parser or runner over guessing from filenames. Include new files and check generated copies through their source.

Derive totals from the same list of locations. Classify each occurrence once per row as a match, mismatch, justified exception or unchecked. Reconcile each batch with that list before combining counts. Keep dynamic names and uncertain ownership unchecked until you can resolve them. A sample can expose a defect but cannot clear a row.

Map proposed renames to their destinations. Check existing paths, case-only renames and multiple sources targeting one name. Find suites through imports and runner results as well as their names. If several suites cover `parse.ts`, preserve their distinct coverage and resolve collisions before moving any to `parse.spec.ts`. Never rewrite history to fix a commit subject.

Group identical outcomes in the report. Give a reason for each retained exception. Show totals and list each unresolved kind with locations and the proposed fix. Count the parent criterion once. Revisit unexplained differences until totals reconcile or the missing evidence is clear.

## 📖 02 · Documentation

Use `$tanaab-readme-advisor`, `$tanaab-contributing-advisor`, `$tanaab-agents-md-advisor` and `$tanaab-changelog-advisor` for their documents. Use `$tanaab-vitepress-site-advisor` for site structure, `$tanaab-vitepress-docs-advisor` for pages and `$tanaab-vitepress-theme-advisor` for theme extensions.

| Check           | Where it applies and what to verify                                                                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1 READMEs      | Compare the root and independently usable component READMEs with the appropriate rendered layouts. Check the first task, current commands and component links.                              |
| D2 Companions   | Match CLI, configuration and API references to supported interfaces. Check for lowercase filenames in the owning README’s `docs/` directory. Leave generated references to their generator. |
| D3 Security     | Locate the project's `SECURITY.md` and its README link. Check whether existing reporting instructions remain reachable.                                                                     |
| D4 Contributors | Compare `CONTRIBUTING.md` with the contributor template, actual source setup and safe checks. Compare `DEV.md`, `DEVELOPMENT.md` and other legacy instructions for omissions and conflicts. |
| D5 Agents       | Check `AGENTS.md` scope, local constraints, validation and adoption choices. Check nested files for distinct local needs, useful exceptions and agent voice.                                |
| D6 Changelog    | Check the root `CHANGELOG.md` against the project's release history and unreleased changes. Preserve historical entries outside the requested scope.                                        |
| D7 Sites        | For VitePress, identify the Markdown source root. Check routes, navigation, sidebar, theme and component use, links and any Markdown exports against the built site.                        |
| D8 References   | Follow changed links and anchors and check that examples still demonstrate the documented behavior.                                                                                         |

## 📚 03 · Contributor guides

Check each capability’s guidance for eligible portable guides. Use `$tanaab-contributing-advisor` and `$tanaab-agents-md-advisor` for their inventories.

| Check         | Where it applies and what to verify                                                                                                                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G1 Selection  | Map contributor tasks to available local and portable guides. Show proposed additions and distinguish missing required guidance from optional adoption.                                                                    |
| G2 Location   | Verify approved guides at the nearest owning root, normally `docs/contributing/` or `contributing/` under the VitePress Markdown source. In Canon, link the maintained source guides instead of installing copies of them. |
| G3 Ownership  | Check managed copies against their source and version. Preserve local changes, renamed guides and repository-owned starters. Flag conflicting or stale copies.                                                             |
| G4 People     | Check each guide appears once in the correct `CONTRIBUTING.md` inventory, with a useful description, working link and fallback.                                                                                            |
| G5 Agents     | Check each guide has a task-led link under **Making changes** in the appropriate `AGENTS.md`. Keep essential local commands and warnings. Verify linked replacements cover any duplicated procedures.                      |
| G6 Site links | For VitePress, use `$tanaab-vitepress-docs-advisor` and D7 for guide navigation. Follow a rendered link from a relevant page, index or sidebar to each guide. A successful build alone can leave pages orphaned.           |

## 🛠️ 04 · Development and tooling

Use `$tanaab-typescript-module-advisor` and the advisors for the project's actual tools, including `$tanaab-typescript-cli-advisor` or `$tanaab-shell-cli-advisor` for commands.

| Check       | Where it applies and what to verify                                                                                                                                        |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| T1 Setup    | Check the root `Brewfile`, runtime pins, documented setup and CI against the tools the project actually uses.                                                              |
| T2 Manifest | Verify the namespaced project name and version in `package.json`. Check dependencies, development dependencies and the applicable lockfile against real imports and tools. |
| T3 Scripts  | After setup or dependency changes, compare affected configuration with the relevant templates again. Check that the required scripts exist and run the intended tools.     |
| T4 Coverage | Check applicable editor, lint, formatting and type settings. Confirm representative files, including TypeScript examples, are included in the appropriate commands.        |
| T5 Ignores  | Check ignore rules against generated output and real source paths, including nested components.                                                                            |
| T6 Runtimes | For Bun development, check direct source execution. Confirm build targets match consumer runtimes and local commands honor the project's supported shells.                 |

**T4 · `lintkit`.** For every project adopting Canon, trace the lint and format commands to the configurations they load. Verify that ESLint uses `@tanaab/canon/lint/eslint` and Prettier uses `@tanaab/canon/lint/prettier`, directly or through a shared configuration. A dependency or a matching copy of the rules alone leaves T4 open. Check representative files in each component. A nested `.prettierrc`, for example, can replace the workspace preset.

**T6 · CLI migrations.** Inventory each command that accepts options, including scripts called only by maintainers or CI. Identify who registers the command, parses inputs and provides help. Check standalone commands with custom parsers for `@tanaab/clikit` adoption or its native shell starters. Preserve existing frameworks and host registrations. Check only project-controlled output for styling opportunities on those commands. Compare each shipped command’s full help with its behavior, examples and any published reference.

## 🧪 05 · Testing

Use `$tanaab-typescript-unit-test-advisor`, `$tanaab-typescript-component-test-advisor`, `$tanaab-vue-component-test-advisor` and `$tanaab-leia-advisor` where applicable.

| Check              | Where it applies and what to verify                                                                                                                                                            |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E1 Unit tests      | Match each spec to the source module by location, stem and casing. Look for tests of command decisions beside their implementation.                                                            |
| E2 Component tests | Identify the entry point actually exercised, including built commands. An imported helper can be incidental. Check relative paths to built artifacts, Vue casing and placement outside `bin/`. |
| E3 Shared support  | Identify the remaining purpose of centralized test directories. Retain shared fixtures, harnesses and checks without one owner.                                                                |
| E4 Discovery       | Compare actual case names, suite membership and runners before and after relocation. Identify lost or duplicate cases and account for intentional replacements.                                |
| E5 Examples        | Distinguish worked examples from Leia scenarios. Review each walkthrough with Leia Advisor. Check scope, readability, independent setup and safe isolation separately from selection.          |
| E6 Full run        | Match passing full-suite results to the reviewed inputs, required platforms and expected coverage. Record pre-existing failures and skipped checks.                                            |

### E5 · Executable examples

Read each selected README. Assess two questions independently.

- **Scope.** Do all actions and checks serve one reader task? Keep related assertions together. Split independent tasks even when that grows the CI matrix. If the combined example remains, identify the distinct failure it catches and the setup it repeats across runners.
- **Readability.** Can a reader follow the command and recognize the result without decoding the harness? Trace each helper from the test’s working directory. Compare setup, testing, cleanup and support code together. Flag a shorter README that hides the action or its proof in a helper. Show a simpler command or the specific interface gap.

List unread scenarios as unchecked even if CI discovers every file.

## ⚙️ 06 · CI

Use `$tanaab-github-workflow-advisor` for workflow files, `$tanaab-github-action-advisor` for reusable actions and `$tanaab-selective-testing-advisor` for test selection.

| Check                 | Where it applies and what to verify                                                                                                                                                        |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| C1 Workflows          | Check the relevant templates, triggers, shared actions, runner pins, runtime setup and project scripts. Flag obsolete steps, unnecessary conditionals and redundant verification.          |
| C2 Required checks    | Trace lint, type, test, build and rehearsal requirements to jobs and results at the current revision. Confirm required jobs remain independent of selective execution.                     |
| C3 Selection decision | For each suite, record full or selective execution and why. Keep fast checks whole. Evaluate expensive independent journeys and component groups using current layout and timing.          |
| C4 Discovery          | For selected suites, compare group paths, exclusions and runner inputs to the full inventory. Check that ambiguous changes still have a full-run path.                                     |
| C5 Hosted behavior    | For selective execution, verify a narrow selection, a broader second push, a justified skip and full fallback. Confirm actual jobs, coverage and savings. Flag coverage lost to selection. |

## 📦 07 · Packaging and distribution

Use `$tanaab-typescript-module-advisor`, the relevant CLI advisor, `$tanaab-codex-plugin-advisor`, `$tanaab-openclaw-plugin-advisor` and `$tanaab-skill-advisor` for the artifacts present.

| Check         | Where it applies and what to verify                                                                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1 Package    | Inspect what the normal build ships. Verify entrypoints, exports, types and runtime resources. Identify unintended development files.                                           |
| P2 Consumer   | Check evidence of supported imports or commands running outside the source checkout. For CLIs check the installed launcher, target runtime and displayed version.               |
| P3 Hosts      | Check each supported plugin's manifest, hooks, install paths, discovery and source-to-build behavior in isolation.                                                              |
| P4 Skills     | Verify packaged skills resolve their instructions, guides, icons, scripts and references through the native reader without source symlinks. Check explicit invocation settings. |
| P5 Generation | Trace generated files back to their inputs. Compare build output with its source for stale copies and lost resources.                                                           |

## 🚀 08 · Releases

Use `$tanaab-release-author` for release readiness criteria. Use `$tanaab-npm-release-advisor` and `$tanaab-clawhub-release-advisor` for their destinations.

| Check           | Where it applies and what to verify                                                                                           |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| R1 Version      | Check one project version, root changelog, tags and exposed versions for consistency across components.                       |
| R2 Destinations | Check repository publication and each required distribution workflow. Verify independent jobs build from the intended source. |
| R3 Rehearsal    | Check release-shaped builds and native dry runs for the applicable targets without publishing anything.                       |
| R4 Instructions | Compare actual preparation, channels and release steps with the instructions maintainers can reach.                           |

## 🐙 09 · GitHub and administration

Use `$tanaab-task-author` for issue forms, `$tanaab-pull-request-advisor` for the PR template and `$tanaab-project-author` for hosted policy. Assess local forms without opening an issue or PR.

| Check           | Where it applies and what to verify                                                                                                                       |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| H1 Forms        | Compare local issue forms and the PR template to the applicable workflows, preserving custom forms and checking managed metadata.                         |
| H2 Repository   | When requested, compare hosted metadata, features, labels and default branch with the owner's policy. Check project-specific exceptions.                  |
| H3 Organization | When separately requested, inspect applicable issue types, fields and other shared settings. Repository adoption does not authorize organization changes. |
| H4 Access       | For authorized hosted scope, distinguish repository access, push restrictions and PR bypass. Read back the effective policy before reporting success.     |
