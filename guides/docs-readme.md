---
standard: docs
owner: docs
tags: [docs]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a README

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A README helps someone decide whether a project or component solves their problem and try it for the first time. Someone who lands directly on an action, tool or skill needs the same introduction and support links as someone who starts at the repository root. A companion gives readers a place to look up details or finish a longer task without making everyone read through it to get started.

## Before you start

Identify the primary reader, their first task and what success looks like. Check the product name, artwork, published releases, supported interfaces and examples. Locate the repository’s support and policy files, existing guides and published documentation.

## Steps

1. Identify the requested pages. For a README, [choose a layout](#choose-a-type) and [decide which details need companions](#decide-when-to-move-a-section). For each companion, [choose its type](#choose-a-companion-type) and check the interface it describes.
2. Use the [README template](../templates/readme.md.mtpl.txt) for the product or component’s `README.md` and the [companion template](../templates/readme-companion.md.mtpl.txt) for each separate page. Select one type per page and follow the instructions in each template. Use product and repository evidence. Preserve working examples, public anchors and local decisions.
3. For a generated reference, follow the [API generation rules](#generated-api-references) instead of filling a template. Use the template only to review coverage.
4. For the repository’s root README, check the [inventory](#inventory) before linking to private reporting instructions under **Security**.

### Preview the pages

Omit empty optional sections. Preview each finished page and [check the reader’s path](#verification).

## Inventory

| Destination   | Template                                         | When needed                                                | Ownership |
| ------------- | ------------------------------------------------ | ---------------------------------------------------------- | --------- |
| `SECURITY.md` | [SECURITY.md](../templates/SECURITY.md.mtpl.txt) | Required for every Tanaab project. Seed only when missing. | `starter` |

Link the root README to the existing `.github/SECURITY.md`, `SECURITY.md` or `docs/SECURITY.md`. Leave the policy’s contents to the project. Before offering setup, confirm the policy is missing from both the checkout and the default branch. Report missing policies and unavailable checks separately.

Offer the root starter only for a verified `tanaabased` repository and get approval before adding it. Elsewhere, follow the project’s reporting process or ask the maintainer for the right contact. Add the link once the file exists.

## Rules

### Choose a type

Choose by the reader’s main task. The last column shows the body that the shared README template includes. Start from the shared template even when the README lives in a subdirectory.

| Type       | Choose it when the reader needs to                                          | Body partial                                                            |
| ---------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `standard` | Install or use a single product, library or CLI. Use this as the default.   | [readme-standard.md.mtpl.txt](../templates/readme-standard.md.mtpl.txt) |
| `catalog`  | Choose among several independently useful items, such as actions or skills. | [readme-catalog.md.mtpl.txt](../templates/readme-catalog.md.mtpl.txt)   |
| `action`   | Run one GitHub Action from a workflow.                                      | [readme-action.md.mtpl.txt](../templates/readme-action.md.mtpl.txt)     |
| `plugin`   | Install, enable and use an extension in a host application.                 | [readme-plugin.md.mtpl.txt](../templates/readme-plugin.md.mtpl.txt)     |
| `agent`    | Work with a particular agent or operate it.                                 | [readme-agent.md.mtpl.txt](../templates/readme-agent.md.mtpl.txt)       |
| `tool`     | Invoke a specific capability through a host, command or agent interface.    | [readme-tool.md.mtpl.txt](../templates/readme-tool.md.mtpl.txt)         |
| `skill`    | Request a workflow described by a neighboring `SKILL.md`.                   | [readme-skill.md.mtpl.txt](../templates/readme-skill.md.mtpl.txt)       |
| `site`     | Start a task and continue in the product’s published documentation.         | [readme-site.md.mtpl.txt](../templates/readme-site.md.mtpl.txt)         |

When several types fit, choose the one that answers the first question a visitor brings. A collection can have shared installation instructions. A project with a documentation site can still be a library, action or plugin.

For an existing page, use `model-template` and `model-template-partials` to identify the previous layout. Confirm it against the tables here and the product as it works today. For example, a page marked as a catalog may now document a single GitHub Action. Check it against the action layout before changing its marker. If the marker is missing, choose by the same criteria.

### Introduce the product

Center the title, pitch and any artwork or badges. Reuse the component’s artwork or the project’s shared design. If neither is available, omit the image unless creating artwork is part of the request. Keep the rest left-aligned. Reserve the critical notice for something readers must know before proceeding.

Give the reader a reason to keep reading in one or two sentences. Lead with the main problem they can solve. For a product with several capabilities, connect them through one outcome. For example, “Keep your agent’s identity, tools and workflows in one repository. Set up a new machine from the same configuration.”

When the layout includes **Overview**, use it to explain who the product helps and why they would choose it. List its distinctive capabilities as bullets. Link the action in each bullet to a specific example, setting or procedure whenever possible. Leave it unlinked if the destination would only repeat the claim.

Include **Documentation** when it saves readers a search. Several tables alone don’t warrant an index.

When you include **Documentation**, put **Installation** first if applicable. Indent platform choices beneath it. Follow with the first task, everyday use, reference, help and project policies. Give **Quickstart** a single link with no children.

### Choose truthful badges

Use uppercase labels, the default Shields label background and descriptive alt text. Keep status and interfaces on separate rows. Omit either row when it has no verified badges.

Components share the project’s version. Reuse the project’s release badges and name the project in the alt text. For an external project that releases components independently, use the component’s verified channels. Check which workflows actually exercise the component before adding a test badge.

| Status            | What the reader should see                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `STABLE`          | The regular release marked Latest on GitHub. A newer release can go to `edge` alone.                                                                         |
| `EDGE`            | Read the channel tag directly, such as the `edge` dist-tag on `npm`. A newer maintenance release can leave the channel unchanged.                            |
| `DEV`             | The current development branch, normally `main`. Use this when no releases exist or readers can explicitly follow development.                               |
| Behavioral checks | A public entrypoint suite such as `LEIA` or up to three distinct user journeys. Match the workflow link and badge filters. Leave lint and unit checks in CI. |
| Deployment        | The live production status when readers depend on a hosted service. Link to deployment history.                                                              |

Omit channels you can’t verify. If only prereleases exist, show `EDGE` when available. Keep provider colors for checks and deployments. Use interface badges for ways to use the product, such as `NPM / CLI` or `OPENCLAW / skill`. Point to installation, usage or compatibility details for each one. Never invent a release, passing check or supported platform to fill a row.

### Show how to use it

Give readers one safe task they can try and tell them what success looks like. If **Usage** already does this, keep it there. Use **Quickstart** for a shared first run or when readers would otherwise have to piece together instructions. Link to installation first if needed. Keep the examples together without subheadings. After the first check, show two or three useful things readers can try from **Overview** when the product offers them.

An action can show a working workflow. A skill can show prompts with comments describing the expected results. A collection without a shared first run can link each item to its own example. Put prerequisites and critical warnings before a command block so readers see them before copying it. Use short comments above the lines they explain.

### Choose where installation belongs

When the selected layout includes **Installation**, keep it in the README when one short code block and a sentence or two cover the entire procedure. Give installation its own guide when readers choose between targets or need several steps, such as installing a plugin and configuring its host. Link to the same destination from **Documentation**, relevant badges and the first example.

Keep checkout setup, source installation and local linking in the contributor documentation. From the page that explains installation, link directly to `CONTRIBUTING.md#install` or the existing source setup section when available. Resolve the link from that page.

### Decide when to move a section

Keep the first useful example in the README. A quickstart can show both a minimal configuration and the command that uses it. Link to the full reference for each.

- Keep a short answer inline when readers can act on it in a few lines. Follow the [installation rule](#choose-where-installation-belongs) for setup.
- Extract a reference when readers need to look up individual entries independently. Extract a procedure when it has its own prerequisites, decisions or recovery steps. If command help already answers the question completely, show the help command instead of creating a separate reference.
- If a narrow case needs its own setup or more than one short bullet, link from the relevant step to a [worked example](../standards/documentation.md#examples) in the component’s `examples/` directory. Keep any essential warning before the action.
- Give each detailed answer one home. Prefer an existing document or site page. Link it from the relevant example and from **Documentation** when present. Update incoming links when moving a file. For a companion-only request, flag missing README links and leave unrelated pages alone.

A new command alone doesn’t warrant a CLI reference. If a flag overrides a setting and an environment variable, check whether help explains which value wins. When readers need to look up interactions like this across commands, keep the first example in the README and link to a CLI reference.

### Choose a companion type

Leave contributor guides in `contributing/` under the documentation source directory. Link to them from `CONTRIBUTING.md`.

Use the first matching row for each companion. Choose by the question it answers, even when the filename differs. Use lowercase filenames in the `docs/` directory beside the owning README. During a project migration, move existing companions there too. Update incoming links, relative links and package paths together. If a published path must stay stable, preserve it and record the reason.

| Type       | Choose it when readers need to                                                 | Suggested names                                     | Body partial                                                      |
| ---------- | ------------------------------------------------------------------------------ | --------------------------------------------------- | ----------------------------------------------------------------- |
| `install`  | Choose a target or complete a multi-step installation.                         | `installation.md`, `codex.md`                       | [Installation](../templates/readme-companion-install.md.mtpl.txt) |
| `cli`      | Look up commands, arguments, flags and their interactions.                     | `cli.md`, `<command>.md`                            | [CLI](../templates/readme-companion-cli.md.mtpl.txt)              |
| `config`   | Look up settings, accepted values, defaults and precedence.                    | `config.md`, `manifest.md`, `<subject>.md`          | [Configuration](../templates/readme-companion-config.md.mtpl.txt) |
| `api`      | Use a public programming interface.                                            | `api.md`, `<module>.md`                             | [API](../templates/readme-companion-api.md.mtpl.txt)              |
| `standard` | Complete another distinct task, such as migrating data or diagnosing failures. | `advanced.md`, `upgrading.md`, `troubleshooting.md` | [Standard](../templates/readme-companion-standard.md.mtpl.txt)    |

Several companions can share a type. For example, global operator settings and a workspace manifest can each have a `config` reference. Keep related files together when readers normally use them together. Reserve `advanced.md` for related secondary tasks that don't have a clearer shared name.

### Link commands and settings

Use the installed command’s full help as the source of truth at each documented level. Keep installation and the first useful invocation in the README. For an existing framework or host, keep its documentation generator. If no generator exists, adapt the CLI partial from verified full help.

For a published `clikit` reference, import the command definition without starting the CLI. Use `renderMarkdown(cli)` from `@tanaab/clikit/docs` for the root and `renderMarkdown(cli, ['cache', 'sync'])` for a nested command. Generate tracked pages with `bun run docs:cli`. Check for stale pages in CI by comparing freshly rendered output with the tracked files. For a site that already generates pages at build time, reuse that step instead. Verify examples and defaults against the installed command. Edit the definition to fix drift.

Use one table of contents near the top of every hand-written CLI reference and any configuration reference with several sections or separately documented keys. Follow the document’s section order and omit sections that don’t apply. For a CLI, use **Usage**, **Commands**, **Global options**, then **Environment**.

- Indent entries one level under **Commands**, **Configuration** or the filename. Keep full names such as `cache sync` and `git.worktrees` on the same level as their peers. A space or dot in a name doesn’t require another level.
- Use one link per line. Give `setup host` and `setup agent` separate links if they have distinct sections. Combine names only when they share a destination. Keep the names in backticks.
- Use the actual command or key as the link text, including for entries documented elsewhere. Add a group label only when it links to a real section that helps readers navigate.
- Link directly to the local heading or the section in the owning document. When several tools use the same key, link to its primary definition. Put secondary links and explanations in the body, including guidance for tools without their own key. Preserve existing anchors.
- Prefer direct links over a second index. Keep a separate table when it helps readers choose between tools or explains relationships that the contents alone can’t show.

For CLI and configuration tables, use the published spelling and order. Show literal defaults in backticks, describe computed defaults and use `none` for an absent default.

### Document environment effects

- **Option or field.** Include an **Environment variable** column when at least one row has a verified mapping. List both product-specific overrides and common variables that supply a default, highest priority first. Use a dash for unmapped rows. Explain precedence and exceptions below the table.
- **Whole CLI.** Add **Environment** when shared variables change behavior across commands, such as prompting, color, state discovery or diagnostics. Show the triggering values and interactions. A variable can appear in both places when the section explains a wider effect.
- Check the help, parser, runtime, configuration loader and tests. Verify the difference between unset, empty and explicitly disabled values when it matters. Never assume support for `CI`, `DEBUG` or other conventions from their names alone.

### Generated API references

Check for generation markers and repository scripts first. Reuse the existing generator. For a new reference, prefer [`jsdoc-to-markdown`](https://github.com/jsdoc2md/jsdoc-to-markdown) for JSDoc comments or [TypeDoc](https://typedoc.org/) for TypeScript exports.

Use the API partial to assess coverage. Keep [`lower w EMPHACASE`](../definitions/lower-w-emphacase.md) in JSDoc source comments. Published descriptions follow the [page’s voice and sentence case](../standards/documentation.md#style). For example, `returns the GITHUB login` becomes “Returns the GitHub login” while the function name `getLogin` stays exact.

Correct facts in the source and presentation in the generator or its template. Regenerate and run the repository’s freshness check. Preserve generated regions and markers. If regeneration is out of scope or unavailable, report the gap and leave the generated text alone. Use the API partial directly for hand-authored content.

## Examples

### Keep a small configuration section

Suppose a formatter needs one setting to match the repository’s indentation. Readers can set it without learning about presets. Keep this working example inline.

```markdown
## Configuration

Set `indent` to `2` in `formatter.json` to use two spaces.
```

### Separate installation from first use

A formatter with different installers for macOS and Linux can use the same command on both platforms. Give each platform a link under Installation and show the shared command once.

````markdown
## Documentation

- [Installation](./docs/installation.md)
  - [macOS](./docs/installation.md#macos)
  - [Linux](./docs/installation.md#linux)
- [Quickstart](#quickstart)

## Quickstart

[Install the formatter](./docs/installation.md) for your platform. Try it on a JSON file in your project.

```sh
# check formatting without editing the file
formatter --check package.json
```

The formatter reports whether the file needs changes.
````

### Explain an option beyond its help text

A CLI table can list the setting and its default. Put the decision a reader has to make immediately below it.

```markdown
| Option or argument    | Required | Default    | Environment variable                   | Description                       |
| --------------------- | -------- | ---------- | -------------------------------------- | --------------------------------- |
| `--codex-home <path>` | no       | `~/.codex` | `CODEX_TOOLS_CODEX_HOME`, `CODEX_HOME` | Select the Codex state directory. |

An explicit `--codex-home` wins. Otherwise Codex Tools checks `CODEX_TOOLS_CODEX_HOME` before `CODEX_HOME`. Set the first variable to give Codex Tools its own directory while leaving other Codex commands alone.
```

For a CLI that checks `RUNNER_DEBUG` as a fallback, list it in the `--debug` row. If it changes diagnostics across commands, use **Environment** to explain how to silence those diagnostics in CI. A variable like `NO_COLOR` that affects the whole CLI without a corresponding flag needs only the shared section.

### Choose columns for the collection

A recipe collection might use **Recipe**, **Time** and **Servings**. An action catalog might use **Action**, **Purpose** and **Supported runners**. Link the recipe or action name to its instructions. Add a separate link column when readers also need a distinct resource, such as a demonstration.

### Let Usage do the job

If a skill has one simple request, keep it in **Usage** and skip a separate quickstart.

````markdown
## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw.

```text
# show the loaded package name, version and skill count
Use $tanaab-plugin-info to show which version of Canon this session loaded.
```
````

## Violations

### Two installation destinations

```markdown
- [Installation](#installation)
- [Skills](#skills)
- [Installation guide](./docs/installation.md)
```

Readers have to open two links to find out which one gets them started.

**Corrected:**

```markdown
- [Installation](./docs/installation.md)
- [Quickstart](#quickstart)
- [Skills](#skills)
```

### A feature link that leads back to the same page

```markdown
- [Preview an issue](./README.md) before publishing it.
```

The link takes readers back to the page they are reading.

**Corrected:**

```markdown
- [Preview an issue](./skills/task-author/README.md#usage) before publishing it.
```

### A quickstart with no example

> To try Canon, read the installation guide and pick a skill.

Readers still have to choose a skill and invent a way to check that it works.

**Corrected:**

````markdown
[Install Canon](./docs/installation.md) and start a fresh task or chat.

```text
# check which version the agent loaded
Use $tanaab-plugin-info to show the loaded Canon version and skill count.
```

Expect the package name, version and number of skills.
````

## Verification

- Compare today’s interface with the [companion criteria](#decide-when-to-move-a-section). Identify missing references and details already covered by help or another page.
- Render each requested page from its own directory. Check for one type, working navigation and no unresolved instructions. For a README, check the applicable badges, introduction and contributor credit against its layout.
- When the policy exists, follow **Security** from the root README to the project’s `SECURITY.md`. Flag a missing or broken link.
- For each companion, follow the link from the owning README and the backlink. Follow the contents links, including those to other documents. Compare the listed commands and keys with help and the schema. Count entries documented elsewhere toward coverage. Check public exports or procedures where applicable. Verify names, defaults, direct overrides, environment fallbacks, shared CLI behavior, precedence and examples where applicable. For generated output, use the repository’s check when available.
- Compare the claims, examples and table entries with the shipping product. For a catalog, check each identifier and destination against the published inventory. Look for missing or retired items. Check each list of choices against its source.
- Where safe, try the documented example with its stated prerequisites. Check that the result matches the description. Confirm each highlighted feature links to a useful next step when one exists. Verify applicable images, anchors, badge filters and external destinations. Report anything you could only inspect.

## Related material

- To move development setup and test instructions into `CONTRIBUTING.md`, see [Write a contributor document](https://github.com/tanaabased/canon/blob/main/guides/docs-contributing.md).
- To migrate a growing set of companion documents to a site, see [Build a VitePress site](https://github.com/tanaabased/canon/blob/main/guides/docs-vitepress-site.md).
- To write pages and organize navigation on an existing site, see [Write VitePress documentation](https://github.com/tanaabased/canon/blob/main/guides/docs-vitepress.md).
- To change the action behind a documented input, see [Build a GitHub Action](https://github.com/tanaabased/canon/blob/main/guides/code-github-action.md).
- To record a user-visible change in the changelog, see [Write a changelog entry](https://github.com/tanaabased/canon/blob/main/guides/docs-changelog.md).

The project examples below illustrate individual decisions. Some use earlier layouts and filenames.

- To link a small library example to a separate API reference, compare [Merge](https://github.com/tanaabased/merge/blob/main/README.md) with its [API reference](https://github.com/tanaabased/merge/blob/main/API.md).
- To connect a catalog to an individual action’s contract, compare [Actions](https://github.com/tanaabased/actions/blob/main/README.md) with [Publish Repo](https://github.com/tanaabased/actions/blob/main/publish-repo/README.md).
- To explain plugin host requirements and installation, see [OpenClaw DevGuard](https://github.com/tanaabased/openclaw-devguard/blob/main/README.md).
- To introduce an agent and its responsibilities, see [TEMENOS](https://github.com/tanaabased/temenos/blob/main/README.md).
- To show how to configure and invoke one tool, see [Agent System Git](https://github.com/tanaabased/openclaw-agent-system/blob/main/tools/git/README.md).
- To lead readers to a live example, see [Component Playground](https://github.com/tanaabased/component-playground/blob/main/README.md).
- To separate first use from detailed instructions, compare [Codex Tools](https://github.com/tanaabased/codex-tools/blob/main/README.md) with its [CLI](https://github.com/tanaabased/codex-tools/blob/main/CLI.md), [configuration](https://github.com/tanaabased/codex-tools/blob/main/CONFIG.md) and [advanced usage](https://github.com/tanaabased/codex-tools/blob/main/ADVANCED.md) guides.
