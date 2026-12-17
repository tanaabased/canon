---
standard: docs
owner: docs
tags: [docs, readme]
status: needs-review
---

# Write a README

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A README helps someone decide whether a project or component solves their problem and try it for the first time. Someone who lands directly on an action, tool or skill needs the same introduction and support links as someone who starts at the repository root.

## Before you start

Identify the primary reader, their first task and what success looks like. Check the product name, artwork, published releases, supported interfaces and examples. Locate the repository’s support and policy files, existing guides and published documentation.

## Steps

1. [Choose one type](#choose-a-type) for this landing page. Check the current README against the reader’s first task. Preserve working examples and local decisions.
2. Copy the complete [README template](../templates/readme.md.txt) to `README.md` beside the product or component. For updates, work on a separate copy. For a new companion document, copy the [companion template](../templates/readme-companion.md.txt) to a topical file such as `docs/configuration.md` beside this README.
3. Decide each condition once. Keep exactly one type block. Remove excluded blocks and all conditional markers before opening any partials.
4. For each remaining `{% include part.md.txt %}`, read the named file relative to the original template in the same bundle or revision. Apply the same decisions to its conditions and fills. Replace the entire line with the completed partial. Stop on a missing or invalid file or a nested include.
5. Replace each remaining fill once using the product and repository evidence. Preserve fixed text and other tools’ expressions. Confirm missing required details with the maintainer. Omit empty optional sections.
6. Preview the finished page, then [check the reader’s path](#verification).

## Rules

### Choose a type

Choose by the reader’s main task. The last column shows the body that the shared README template includes. Start from the shared template even when the README lives in a subdirectory.

| Type       | Choose it when the reader needs to                                          | Body partial                                                  |
| ---------- | --------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `standard` | Install or use a single product, library or CLI. Use this as the default.   | [readme-standard.md.txt](../templates/readme-standard.md.txt) |
| `catalog`  | Choose among several independently useful items, such as actions or skills. | [readme-catalog.md.txt](../templates/readme-catalog.md.txt)   |
| `action`   | Run one GitHub Action from a workflow.                                      | [readme-action.md.txt](../templates/readme-action.md.txt)     |
| `plugin`   | Install, enable and use an extension in a host application.                 | [readme-plugin.md.txt](../templates/readme-plugin.md.txt)     |
| `agent`    | Work with a particular agent or operate it.                                 | [readme-agent.md.txt](../templates/readme-agent.md.txt)       |
| `tool`     | Invoke a specific capability through a host, command or agent interface.    | [readme-tool.md.txt](../templates/readme-tool.md.txt)         |
| `skill`    | Request a workflow described by a neighboring `SKILL.md`.                   | [readme-skill.md.txt](../templates/readme-skill.md.txt)       |
| `site`     | Start a task and continue in the product’s published documentation.         | [readme-site.md.txt](../templates/readme-site.md.txt)         |

When several types fit, choose the one that answers the first question a visitor brings. A collection can have shared installation instructions. A project with a documentation site can still be a library, action or plugin.

### Introduce the product

Use the centered title, artwork, one-sentence pitch and two badge rows in the template. Follow the repository’s artwork conventions. Keep the rest left-aligned. Reserve the critical notice for something readers must know before proceeding.

Use **Overview** to explain who the product helps and why they would choose it. List its distinctive capabilities as bullets. Link the action in each bullet to a specific example, setting or procedure whenever possible. Leave it unlinked if the destination would only repeat the claim.

Use a short unordered list in **Documentation**. Start with the first task, then everyday use, reference, help and project policies. Indent narrower topics under their parent. Give **Quickstart** a single link with no children. Keep installation choices under **Installation**.

### Choose truthful badges

Use uppercase labels, the default Shields label background and descriptive alt text. Link each badge to evidence for the specific component or interface. Keep status and interfaces on separate rows.

| Status            | What the reader should see                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `STABLE`          | GitHub’s latest stable release. Exclude prereleases.                                                                                                         |
| `EDGE`            | The most recently published release, including prereleases. Use publication order when the project offers this channel.                                      |
| `DEV`             | The current development branch, normally `main`. Use this when no releases exist or readers can explicitly follow development.                               |
| Behavioral checks | A public entrypoint suite such as `LEIA` or up to three distinct user journeys. Match the workflow link and badge filters. Leave lint and unit checks in CI. |
| Deployment        | The live production status when readers depend on a hosted service. Link to deployment history.                                                              |

Omit unavailable channels. If only prereleases exist, show `EDGE`. Keep provider colors for checks and deployments. Use interface badges for ways to use the product, such as `NPM / CLI` or `OPENCLAW / skill`. Point to installation, usage or compatibility details for each one. Never invent a release, passing check or supported platform to fill a row.

### Show how to use it

Give readers one safe task they can try and tell them what success looks like. If **Usage** already does this, keep it there. Use **Quickstart** for a shared first run or when readers would otherwise have to piece together instructions. Link to installation first if needed. Keep the examples together without subheadings. After the first check, show two or three useful things readers can try from **Overview** when the product offers them.

An action can show a working workflow. A skill can show a prompt and the expected response. A collection without a shared first run can link each item to its own example. Give prerequisites before the commands and put short comments above the lines they explain.

### Choose where installation belongs

Keep **Installation** in the README when one short code block and a sentence or two cover the entire procedure. Give installation its own guide when readers choose between targets or need several steps, such as installing a plugin and configuring its host. Link to the same destination from **Documentation**, relevant badges and the first example. Keep checkout setup, source installation and local linking in `CONTRIBUTING.md` or the existing contributor documentation.

### Decide when to move a section

1. Keep the first example and frequent tasks in the README. A command or small example can stay even when a longer reference exists.
2. For topics beyond installation, split out material when it answers a separate question, readers can skip it on the common path and it needs its own steps or reference. Signs include alternate environments, a growing options table or a recovery procedure with different prerequisites.
3. Give the detailed answer one home. Use an existing guide or site page where possible. For a new companion, use a lowercase file in the adjacent `docs/` directory. Replace the old section with a link in **Documentation** and update incoming links. Keep a short section only if it still helps someone finish a task on the page.

Keep a GitHub Action’s complete input and output contract in its README. Keep repository policies at their established paths. Leave generated API references to the project’s generator.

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

- [Quickstart](#quickstart)
- [Installation](./docs/installation.md)
  - [macOS](./docs/installation.md#macos)
  - [Linux](./docs/installation.md#linux)

## Quickstart

[Install the formatter](./docs/installation.md) for your platform. Try it on a JSON file in your project.

```sh
# check formatting without editing the file
formatter --check package.json
```

The formatter reports whether the file needs changes.
````

### Choose columns for the collection

A recipe collection might use **Recipe**, **Time** and **Servings**. An action catalog might use **Action**, **Purpose** and **Supported runners**. Link the recipe or action name to its instructions. Add a separate link column when readers also need a distinct resource, such as a demonstration.

### Let Usage do the job

An installed skill has one prompt and a recognizable result. **Usage** is enough.

```markdown
## Usage

Ask `$tanaab-plugin-info` which version of Canon is installed.
Expect the package name, version and skill count.
```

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
- [Quickstart](#quickstart)
- [Installation](./docs/installation.md)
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
# check which version is available
Use $tanaab-plugin-info to show the installed Canon version and skill count.
```

Expect the package name, version and number of skills.
````

## Verification

- Render the README. Check for one type, two centered badge rows, a useful overview, working navigation, contributor credit and no unresolved instructions. Check relative paths from the actual README directory.
- Compare the claims, examples and table entries with the shipping product. For a catalog, check each identifier and destination against the published inventory. Look for missing or retired items. For an action, compare every input and output with metadata and runtime.
- Where safe, follow the installation link and try the first example. Check that the result matches the description. Confirm each highlighted feature links to a useful next step when one exists. Verify images, anchors, companion backlinks, badge filters and external destinations. Report anything you could only inspect.

## Related material

These examples illustrate individual decisions. Some use earlier layouts and filenames.

- [Merge](https://github.com/tanaabased/merge/blob/main/README.md) shows a small library example and links to its [API reference](https://github.com/tanaabased/merge/blob/main/API.md).
- [Actions](https://github.com/tanaabased/actions/blob/main/README.md) helps readers select an action. [Publish Repo](https://github.com/tanaabased/actions/blob/main/publish-repo/README.md) shows the workflow and contract for one entry.
- [OpenClaw DevGuard](https://github.com/tanaabased/openclaw-devguard/blob/main/README.md) explains the plugin’s host requirements and installation.
- [Temenos](https://github.com/tanaabased/temenos/blob/main/README.md) introduces an agent and its responsibilities.
- [Agent System Git](https://github.com/tanaabased/openclaw-agent-system/blob/main/tools/git/README.md) covers one tool’s requirements, settings and invocation.
- [Component Playground](https://github.com/tanaabased/component-playground/blob/main/README.md) links readers to a live example.
- [Codex Tools](https://github.com/tanaabased/codex-tools/blob/main/README.md) separates its [CLI](https://github.com/tanaabased/codex-tools/blob/main/CLI.md), [configuration](https://github.com/tanaabased/codex-tools/blob/main/CONFIG.md) and [advanced usage](https://github.com/tanaabased/codex-tools/blob/main/ADVANCED.md) from first use.
