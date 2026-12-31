<!--
model-template: CONTRIBUTING.md.mtpl.txt
model-template-partials: [contributing-guides.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Contributing

Try improving an example in a guide and checking its links. To use Canon in another project, start with the [README](./README.md#quickstart).

<a id="setup"></a>
<a id="install-from-source"></a>

## Install

For local setup, put [Homebrew](https://brew.sh/) on `PATH`. The [Brewfile](./Brewfile) selects the Node major in [`.node-version`](./.node-version) and installs the current Bun release. For an exact Bun match, use the version in [`.bun-version`](./.bun-version).

```sh
# should create a working copy
git clone git@github.com:tanaabased/canon.git
cd canon

# should install missing development tools
brew bundle install --file=./Brewfile --no-upgrade

# should install the locked dependencies
bun install --frozen-lockfile --ignore-scripts
```

You can now [run the checks](#testing). To try the checkout as a plugin, use a separate test profile and follow the instructions for your host below. For Me-managed installations, follow the [cache and installation guidance](#codex-cache).

### Codex

Build first. Codex can discover skills in the checkout but skip the hook when it encounters a symlink. The build replaces the links with regular files.

```sh
# should install the built plugin with the project's CODEX TOOLS dependency
bun run sync
bun run codex:install
```

After rebuilding, run `bun run codex:install` again if the version changed. Use `bun run codex:sync` and `bun run codex:check` to update and verify the installed cache. Pass `--marketplace <name>` to select a specific marketplace.

In **Settings → Hooks**, review **CANON: Loading project and model template guidance** after the install.

When switching from another source, keep the existing marketplace identity and replace its source to avoid installing a second copy. See [Codex Tools installation options](https://github.com/tanaabased/codex-tools/blob/main/CLI.md).

### OpenClaw

Run this from the checkout and follow the source-trust prompt.

```sh
# should build and link the plugin
bun run sync
openclaw plugins install --link "$PWD/dist"

# should reload the linked plugin after changes
openclaw plugins reload tanaab
```

Start a fresh task or chat to [check the installation](./README.md#quickstart).

## Development

Edit the example in `guides/docs-guide-authoring.md` and run the following from the checkout.

```sh
# should report that the edited guide passed
bun run check:guides guides/docs-guide-authoring.md
```

Follow the example as a reader would. Edit the source in `guides/` and [rebuild the plugin](#plugin-build) to see changes in `dist/`. Rebuilding leaves installed copies alone.

<a id="validation"></a>

## Testing

Run checks from the repository root. Start with the affected suite. Run both suites and lint before submitting a plugin change.

| Command                  | Purpose                        |
| ------------------------ | ------------------------------ |
| `bun run test:unit`      | Check individual functions.    |
| `bun run test:component` | Check behavior across modules. |
| `bun run test`           | Run both suites.               |
| `bun run typecheck`      | Check the TypeScript examples. |
| `bun run lint`           | Check code and formatting.     |

### Examples

Open a scenario below to see the commands and expected results. Keep installation, cache changes and shell starter tests on disposable CI runners. Never run the host examples against your normal profile.

| Workflow                                                | Scenarios                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Codex](./.github/workflows/pr-codex-tests.yml)         | [Install and discover skills](./examples/codex/README.md) · [Recover a missing skill](./examples/codex-upgrade/README.md)                                                                                                                                                                                                                       |
| [OpenClaw](./.github/workflows/pr-openclaw-tests.yml)   | [Check skill visibility](./examples/openclaw/README.md) · [Toggle guidance](./examples/openclaw-guidance/README.md)                                                                                                                                                                                                                             |
| [Validators](./.github/workflows/pr-examples-tests.yml) | [Repair a guide link](./examples/guide-validation/README.md) · [Check a standalone advisor](./examples/skill-validation/README.md) · [Close a template condition](./examples/template-validation/README.md)                                                                                                                                     |
| [CLI](./.github/workflows/pr-examples-tests.yml)        | [Merge settings](./examples/typescript-cli/README.md) · [Route subcommands](./examples/typescript-cli-commands/README.md) · [Ship a Node command](./examples/typescript-cli-package/README.md) · [Pack a list in Bash](./examples/bash-cli/README.md), [Bun](./examples/bun-cli/README.md) or [PowerShell](./examples/powershell-cli/README.md) |

For worked examples, see [adopting a guide](./examples/guide-adoption/skill-good-commit-guide.md), [organizing a growing library](./examples/capability-layout/project-good-growing-a-library.md), [writing an advisor](./examples/skill-authoring/skill-good-issue-summary.md) and [selecting tests](./examples/selective-testing/ci-good-example-selection.md).

### Skills, guides and templates

Follow [Choose a skill type](./guides/skill-authoring.md) and [Package a Canon skill](./guides/skill-packaging.md). Run the applicable checks from the root, replacing `guide-advisor` and `docs-guide-authoring.md` with your targets. Run the skill’s guide check only if it bundles guides and you trust the checkout. It loads the skill’s `build.config.js`.

```sh
# should validate the skill and its companion files
bun run check:skills --skill-dir skills/guide-advisor

# should check the source guide and its links
bun run check:guides guides/docs-guide-authoring.md

# should verify the skill’s bundled guides and their resources
bun run check:guides skills/guide-advisor

# should check template syntax, includes and synchronized partials
bun run check:templates
```

When a partial changes, run `bun run sync:templates` before committing. Review the affected files, resolve conflicts and run `bun run check:templates` again. Include updated consumers with the partial.

For changes to project setup or issue handling, try the relevant [project and issue pilots](./references/work-task-management-fixtures.md) with previews or fake GitHub clients.

### Plugin build

Track new files and symlinks before building. The [PR release rehearsal](https://github.com/tanaabased/canon/actions/workflows/pr-release-tests.yml) builds the skills in a disposable Git checkout, packs the plugin, and verifies the extracted tarball. Release jobs and rehearsals pack with lifecycle scripts disabled and validate the extracted plugin with `bun run check:package` and `tanaabased/actions/validate-codex-plugin@v1`. Check the rehearsal results before merging.

Run `bun run sync` to install locked dependencies and rebuild `dist`. If dependencies are current, rebuild after editing tracked inputs with:

```sh
# should build and verify the plugin in dist without modifying the checkout's source
bun run build:plugin
```

The build includes working-tree edits to tracked files and preserves the last successful output if packaging fails. Use `--in-place` only in disposable CI checkouts because it modifies tracked skills.

### Codex cache

Use a temporary Codex home to verify cache synchronization without changing your live installation. Run the block in one shell from the repository root. Sync from the build to keep symlinks out of the cache.

```sh
# should build the plugin and keep the test cache in a separate directory
bun run build:plugin &&
cache_test=$(mktemp -d) &&
cache_path="$cache_test/plugins/cache/canon-test/tanaab/$(bun -p 'require("./dist/.codex-plugin/plugin.json").version')" &&

# should populate the isolated cache from the built plugin
bun run codex:sync --codex-home "$cache_test" --cache-path "$cache_path" --missing-target create &&

# should report no drift
bun run codex:check --codex-home "$cache_test" --cache-path "$cache_path" --missing-target create
```

Look for `none` under changed, extra and missing files. This checks synchronization only. It neither installs nor upgrades the published plugin. Drift against a task worktree doesn't require updating the live installation. See [Codex Tools](https://github.com/tanaabased/codex-tools/blob/main/CLI.md) for options.

For Me-managed installations, deliberately update the designated source checkouts to merged `main`, then request Agent System Install against the trusted Me binding with unchanged installation inputs. Install checks and repairs the declared plugin caches; the authorized nightly refresh uses the same flow. Do not invoke Install or direct live cache sync as part of routine development validation.

<!-- model-template-partial: contributing-guides.md.mtpl.txt -->

## Guides

Find your task or files below and follow the linked guide. Paths are relative to this document.

| Concern             | Category | Applies to                                      | Guide                                                                      |
| ------------------- | -------- | ----------------------------------------------- | -------------------------------------------------------------------------- |
| Standards           | Docs     | • `standards/*.md`                              | [guides/docs-standard-authoring.md](guides/docs-standard-authoring.md)     |
| Guides              | Docs     | • `guides/*.md`                                 | [guides/docs-guide-authoring.md](guides/docs-guide-authoring.md)           |
| Templates           | Docs     | • `templates/**/*.mtpl.txt`                     | [guides/docs-template-authoring.md](guides/docs-template-authoring.md)     |
| Skill authoring     | Skills   | • `skills/*/SKILL.md`                           | [guides/skill-authoring.md](guides/skill-authoring.md)                     |
| Skill distribution  | Skills   | Packaging skills                                | [guides/skill-packaging.md](guides/skill-packaging.md)                     |
| Ideas               | Work     | • `ideas/*.md`                                  | [guides/work-idea-authoring.md](guides/work-idea-authoring.md)             |
| READMEs             | Docs     | • `README.md`<br>• `skills/*/README.md`         | [guides/docs-readme.md](guides/docs-readme.md)                             |
| Changelog           | Docs     | • `CHANGELOG.md`                                | [guides/docs-changelog.md](guides/docs-changelog.md)                       |
| Cards               | Docs     | Markdown reports                                | [guides/docs-markdown-cards.md](guides/docs-markdown-cards.md)             |
| Module layout       | Code     | JavaScript and TypeScript modules               | [guides/code-typescript-module.md](guides/code-typescript-module.md)       |
| Functions           | Code     | JavaScript and TypeScript functions             | [guides/code-typescript-function.md](guides/code-typescript-function.md)   |
| Codex               | Code     | Codex plugin and hooks                          | [guides/code-codex-plugin.md](guides/code-codex-plugin.md)                 |
| OpenClaw            | Code     | OpenClaw plugin and hooks                       | [guides/code-openclaw-plugin.md](guides/code-openclaw-plugin.md)           |
| Unit tests          | Tests    | • `**/*.spec.js`<br>• `!**/*.component.spec.js` | [guides/test-typescript-unit.md](guides/test-typescript-unit.md)           |
| Component tests     | Tests    | • `**/*.component.spec.js`                      | [guides/test-typescript-component.md](guides/test-typescript-component.md) |
| Leia scenarios      | Tests    | • `examples/*/README.md`                        | [guides/test-leia-scenario.md](guides/test-leia-scenario.md)               |
| Workflows           | CI       | • `.github/workflows/*.yml`                     | [guides/ci-github-workflow.md](guides/ci-github-workflow.md)               |
| Test selection      | CI       | Selective workflows and test groups             | [guides/ci-selective-testing.md](guides/ci-selective-testing.md)           |
| Commit subjects     | Work     | Commit messages                                 | [guides/work-commit-subject.md](guides/work-commit-subject.md)             |
| Pull requests       | Work     | Pull request titles and bodies                  | [guides/work-pull-request.md](guides/work-pull-request.md)                 |
| Release preparation | Releases | GitHub Releases                                 | [guides/release-preparation.md](guides/release-preparation.md)             |
| npm                 | Releases | npm publishing                                  | [guides/release-npm-package.md](guides/release-npm-package.md)             |
| ClawHub             | Releases | ClawHub publishing                              | [guides/release-clawhub-package.md](guides/release-clawhub-package.md)     |

If there’s no guide for your change, check the repository’s instructions and follow the examples in similar files nearby.

<!-- /model-template-partial -->

## Submitting changes

[Report vulnerabilities privately](./SECURITY.md). For other problems, [search existing issues](https://github.com/tanaabased/canon/issues) and add evidence to a match. Otherwise, [choose the closest issue form](https://github.com/tanaabased/canon/issues/new/choose).

Follow the commit and pull request instructions in [Guides](#guides).

## Release preparation

Follow the [trusted publisher settings](./guides/release-npm-package.md#trusted-publisher) for `tanaabased/canon` and `.github/workflows/release.yml`. Canon syncs `edge` on Latest releases without an npm token.

ClawHub publication is a required release job and uses `TANAAB_LOBSTER_BOAT`, whose actor needs publishing access to owner `tanaab`. Repository synchronization retains `TANAAB_COAXIUM_INJECTOR`. All three jobs stamp the same release version into the package and both plugin manifests.

See [AGENTS.md](./AGENTS.md#organization) for directory ownership.
