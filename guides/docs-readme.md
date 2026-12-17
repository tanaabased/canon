---
standard: docs
owner: docs
tags: [docs, readme]
status: needs-review
---

# Write a repository README

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A README helps someone decide whether the project solves their problem and try it for the first time. A short path from the project name to a working example also helps returning users find the options they need.

## Before you start

Identify the primary reader and what success looks like for them. Check the current package, help output, defaults, supported environments, release channels and examples. Look for existing guides and a docs site before adding a new destination.

## Steps

1. Try the reader's first task. Identify missing, duplicated or inaccurate instructions. Leave working documentation alone if it already answers the reader's question.
2. Choose a [layout](#choose-a-layout). Copy the complete [README template](../templates/readme.md.txt) to `README.md` at the repository root. For each companion, copy the [companion template](../templates/readme-companion.md.txt) to `ADVANCED.md` or a topical file such as `CONFIGURATION.md` beside the README. Drop the final `.txt`. For updates, compare separate copies with the current files and preserve local decisions.
3. Decide each condition once for the selected layout and the features the project actually ships. Remove excluded blocks and conditional markers. Keep an untouched copy if a template has no directives.
4. For each remaining `{% include part.md.txt %}`, read the partial relative to the original template in the same bundle or revision. Resolve its conditions and fills with the same decisions. Replace the entire line with the result. Stop on a missing or invalid file or a nested include.
5. Replace each remaining fill once using the evidence above. Preserve fixed text and other tools’ expressions. Ask the maintainer about missing required details. Omit optional sections without useful content.
6. Preview the Markdown and [check the reader's path](#verification).

## Rules

### Choose a layout

| Layout        | When it fits                                                                         | What to keep in the README                                                                                                           |
| ------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Full          | One main audience can use a single short manual.                                     | Setup, typical usage and concise reference.                                                                                          |
| Companions    | One or two longer procedures interrupt the common path.                              | Common options and examples, with links where a reader would branch off.                                                             |
| GitHub Action | The main product is consumed through `uses:` or Marketplace.                         | A standalone workflow example, every input and output, defaults, permissions, runner constraints and caveats, even with a docs site. |
| Docs wrapper  | Several audiences need separate journeys, search, navigation or versioned reference. | A real first run and a few direct links to the relevant pages. Leave the full navigation on the site.                                |

- Aim to serve roughly 80 percent of readers directly. Around 250 source lines, look for unnecessary or misplaced detail. Around 400, prefer extracting useful secondary material unless the main contract needs the space. Never split just to meet a line count.
- Use `ADVANCED.md` for mixed topics such as recovery and uncommon integrations. Use a topical name such as `OPERATIONS.md` for a substantial independent workflow. State the audience and purpose, link back to the README and avoid repeating setup. Cross-link only where it helps finish the task.
- Review whether a docs site would help when `README.md`, `ADVANCED.md` and three or more topical guides coexist, or earlier if readers keep jumping between files. Prefer VitePress unless the project has an approved alternative.

### Lead with the first successful use

- Center the project name, available image, one-sentence description and badge rows in that order. Start around 180 pixels wide and use `<picture>` for real dark and light variants. Left-align the body. Use ordinary Markdown headings for companions and example READMEs.
- Put essential prerequisites, compatibility limits and safety warnings before the first copyable example. Show the shortest supported path before development and reference. Skip a quickstart when there is no supported first run.
- Put short, useful comments immediately above the line they explain in the language of the example. Use prose for tradeoffs or context that spans steps. Remove repeated narration. Link to working examples for longer scenarios. Keep implementation details close to the code.
- Match complete CLI and configuration tables to help output, schemas and defaults. Explain choices, precedence and consequences. Separate safe local commands from privileged, generated or CI-only work.
- Put support, changelog, maintenance and policy links near the end. Use the template's `contrib.rocks` embed with the real repository slug for contributors. Omit unsupported claims, empty headings and decorative placeholders.

### Choose truthful badges

Use up to two centered rows with uppercase labels, the default Shields label background and descriptive alt text. Omit empty rows.

| Row                          | What to show and link                                                                                                                                                                                                                                                                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status, in order             | Blue release values. `STABLE` links to `releases/latest` and excludes prereleases. `EDGE` links to the releases list and includes prereleases in publication order. Use `DEV` only for a documented build or branch, with its revision and installation path.                                                                               |
| Same status row              | Use `LEIA` for a general public-entrypoint suite or up to three distinct behaviors. Match workflow links to the displayed branch or event. Leave lint and unit checks in CI. Add `DEPLOY` or a native Netlify badge for relevant production deployments. Use live provider colors and link to the corresponding runs or deployment history. |
| Interfaces and compatibility | Use a purple (`#6f42c1`) value with the interface's normal casing. Link each badge to its own usage, listing or support details, such as `NPM / CLI`, `CODEX / plugin`, `OPENCLAW / plugin`, `CLAWHUB / skill`, `GITHUB / Action` or `OS / macOS`.                                                                                          |

## Examples

A formatter can show its safe first run in the README and link to a separate configuration guide where readers choose a preset.

```sh
# should report formatting differences without rewriting the file
format check ./example.md
```

For an action that produces a report, show the public output in the README. Link to the docs site for a multi-job example that publishes the report.

```yaml
- uses: acme/report@v1
  id: report
- name: Check report
  env:
    REPORT: ${{ steps.report.outputs.path }}
  run: test -s "$REPORT"
```

## Verification

- Follow the primary path from a clean starting point where safe. Check commands and expected effects against the released artifact. Identify anything you could only inspect.
- Render the files. Follow links in both directions, inspect images and confirm badge filters and destinations. Check that no template instructions remain.
- Compare options and defaults with their sources. For an action, compare the complete input and output contract with the metadata and runtime. Check that companion guides and the docs site agree with the README.
