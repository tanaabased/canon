---
standard: docs
owner: docs
tags: [docs]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a contributor document

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

Installing a release won't tell you how to try a change from a checkout. Give a first-time contributor a path from getting the source to seeing their change work and submitting it for review.

## Steps

1. Find the project's contributor instructions. Check the README, `DEV.md`, `DEVELOPMENT.md` and linked development docs. Compare their claims with the checkout, package scripts, tests and workflows. Keep useful local instructions, especially warnings.
2. Use the [contributor template](../templates/CONTRIBUTING.md.mtpl.txt) for the root `CONTRIBUTING.md`. Use an existing project-specific location when applicable. For a component, check whether the root document already covers it before adding another. Treat the result as a repository-owned starter.
3. Walk through one ordinary change. Show the [development loop](#development-and-testing) and [how to submit the result](#submitting-changes). When migrating, flag duplicate instructions and links that need updating before retiring any old page.
4. Fill the [Guides section](../templates/contributing-guides.md.mtpl.txt) from [local contributor guides](#contributor-guides). Keep the section even when there are none.
5. [Verify the result](#verification) from a clean checkout or identify which steps still need a trial.

## Rules

### Development and testing

- **Start from zero.** Under **Install**, show how to work from a source checkout. Keep prerequisites short. Use the project's actual dependency files, version selectors and scripts. Point new links to `#install` and preserve existing anchors when renaming a section.
- **Show the edit loop.** Explain how to tell the checkout from an installed release. Name the source of generated files and show when to rebuild or reload. Keep substantial independent procedures in their own documents.
- **Test the change.** Explain how to run a focused check and when to run broader checks. Leave Leia to CI unless the project explicitly identifies a safe local scenario. Never suggest using a live account or profile as routine validation.

### Submitting changes

- **Keep issue filing short.** Link to the project's issue tracker. Ask contributors to search first, add evidence to an existing issue or choose the closest form when available. Link to the project's private reporting instructions for vulnerabilities. If you can't verify a private route, warn against public disclosure and flag the gap for maintainers.
- **Use the project's guides.** Point to existing commit and pull request guidance in **Guides**. Cover only missing steps inline, as in the [example](#examples). List an available release guide there too. Keep release procedures out of the submission path.

### Contributor guides

- **Keep project details here.** Explain how to run this project's tests. Leave how to write tests to the relevant guide. Keep essential commands and warnings usable even without portable guides.
- **List what's available.** Check local and adopted guides in `docs/contributing/`, including components served by this document. For VitePress, use `contributing/` under the site root or its configured `srcDir`. A closer contributor document owns its scope. Keep one row per guide. Preserve local entries, useful exceptions and verified source comments.
- **Keep links usable on the site.** Use the guide’s relative path as both text and destination. If VitePress publishes this document and the guide is outside the site’s Markdown source, keep the same text and link to the verified file in the repository.
- **Describe the actual reach.** Use the guide's purpose, declared targets and project layout. Name the component, include exclusions and use plain language for tasks like commit messages. Flag uncertain scope, broken links and unreadable directories. Don't guess at missing files or delete unresolved rows.
- **Keep one fallback.** The first guide replaces the empty section's sentence with the table and its fallback. Refresh an existing row in place. For Canon guides, use the source path and verified release tag or full commit for the source comment. Omit an unverified pin and flag the gap.

## Examples

For a package that reads TypeScript directly, a contributor can see a change without installing the package globally.

````md
## Development

Edit the merge strategy in `utils/`. From the repository root, run the array tests against the checkout.

```sh
# should run only the array cases
bun run test --grep utils/merge-arrays
```
````

For a project without a pull request guide, keep the submission path short.

```md
## Submitting changes

[Report vulnerabilities privately](./SECURITY.md). Otherwise, search [existing issues](https://github.com/tanaabased/canon/issues) and add evidence to a match. For a new issue, [choose the closest form](https://github.com/tanaabased/canon/issues/new/choose).

Open a pull request against `main` unless the issue targets another branch. Link the issue and show how you verified the change. Use a draft while work remains.
```

## Violations

> Run all examples locally before opening a pull request.

An example might replace the contributor's active plugin.

**Corrected:**

> Run `bun run test` locally. The examples workflow installs the candidate plugin on a fresh runner.

## Verification

- Follow the shortest documented path from checkout to one observable change. Check command names, paths and expected results against the project. Verify unsafe steps from the owning workflow. Report any step you couldn't try.
- Follow each link and check the table against the actual guide files. Try a matching path and a neighboring path outside the intended scope. Check that a project without guides has a useful fallback and no empty table.
- Compare the result with both templates and the original instructions. Check existing anchors, local exceptions and setup warnings. Resolve discrepancies before removing old material. A second pass should leave the document unchanged.

## Related material

- To link to the source setup instructions from the README, see [Write a README](https://github.com/tanaabased/canon/blob/main/guides/docs-readme.md).
- To direct agents to the same contributor guides, see [Write agent instructions](https://github.com/tanaabased/canon/blob/main/guides/docs-agents-md.md).
