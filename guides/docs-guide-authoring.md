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

# Write a Canon guide

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

Write a guide when contributors need to repeat a task and make the same decisions along the way. Putting the steps, examples and checks together lets someone finish the work without installing a skill.

## Before you start

Skip this setup if you're checking the guide by hand. The optional checker requires Bun. In a Canon source checkout, use the version in `.bun-version` and install missing dependencies from the root. The installed skill includes the checker's dependencies.

```sh
# should install the dependencies for the guide checker in a source checkout
bun install --frozen-lockfile --ignore-scripts
```

## Steps

1. Name the result the reader needs. Check existing guides for the same task. Compare the task with **Scope** in the [standards](../standards/) and identify who maintains the guide.
2. Use the [guide template](../templates/guide.md.mtpl.txt) for `guides/<name>.md`. Use the selected standards’ front matter for metadata. Use the same standard for the front matter and credit, or omit both when no single standard applies.
3. Follow the template's instructions. In the step that uses an output template, link to the template or the worked example that supplies it. If readers can set up supporting files, add an [Inventory](#inventory) section and link it where readers first need those files.

### Check the draft

[Verify the guide](#verification) yourself. When it's ready for review, set `status` to `needs-review`.

## Rules

- Keep one outcome per guide. Split tasks that readers can perform and verify independently. Combine overlapping guides when the same steps and rules cover both.
- Keep variants together when only the inputs, a few steps or a few rules differ. Split them when readers must repeatedly choose their variant across sections such as setup, steps, examples and verification.
- Explain when the task is worth doing in **Why**. Use **Before you start** for prerequisites, inputs and installation. Include a check there only if the result determines what to do next. Use **Rules** for conditions that determine the right outcome and **Exceptions** for cases where a rule changes.
- Name the file `<standard-id>-<subject>.md` in kebab-case. Use the governing standard's ID even when another domain maintains the guide.
- Keep selection decisions, essential examples and checks in the guide. Let the template own shared structure and its partials own variant choices. Readers should be able to finish with the guide and its templates. Put instructions for invoking a skill in its README.
- Give readers the same verification command in Canon and in the bundled guide. Follow the guide template's **Verification** instructions for shared scripts and tools supplied by the target project.
- Leave `managed-by`, `source` and `version` out of source guides. The build adds these fields only to portable copies for adoption.

### Inventory

Use **Inventory** when the task can create or reconcile supporting files from templates. For example, a guide to writing a test can offer a runner configuration. If the task is to write that configuration itself, treat it as the output in **Steps**. Keep reference material and alternative layouts out of the inventory. A skill can offer to adopt the guide itself separately.

List applicable supporting files in the primary guide even when a supporting guide explains setup. Both guides can list the same destination. Link both rows to the same template so readers can start from either guide.

Treat the table as a non-exhaustive set of choices. Include only files this task can reasonably offer to set up. Reading a project setting does not make this task responsible for creating it. Sort rows alphabetically by destination. Say when each file is required or optional and accept effective local or inherited equivalents.

Resolve destinations from the target repository root by default. If the task uses another base, describe it above the table, for example “Destinations are relative to the directory containing `SKILL.md`.” Honor an explicit target directory. Keep template links relative to the document. If setup would require changing a parent project, identify the owner and leave that change separate.

Use `starter` or `managed` for [ownership](../standards/skills.md#repository-materials). Use `starter` for strict JSON and other formats that can’t carry management metadata, even when the file is required. Label repository-root exceptions when other rows use a narrower base.

If a command in **Before you start** depends on an inventory file, link the table and prepare that file first. For example, prepare runtime selectors and the root `Brewfile` before running `brew bundle install`. Use **Steps** for the remaining selections and their template inputs. Explain how to check the result in **Verification**.

### Links

- Use relative links for Canon files, including the standard credit and images. Use anchors for sections on the same page and full URLs for external material.
- Link required files directly. The skill author supplies them at the same relative paths inside the skill. For optional browsing, link a directory such as `./`. A bundled guide shows only the files available in that skill. Only the standalone contributor copy links to the directory on GitHub.
- Write a guide intended for adoption so it works on its own. The build pins links in the portable copy to the source revision. Keep essential rules and examples inline.

### Editorial status

Set `status` independently for each guide and standard. Return a document to `needs-review` when a convention changes or the guidance needs checking.

- `todo` — The topic and scope are in place. The guidance still needs drafting.
- `in-progress` — Drafting or revision is underway.
- `needs-review` — The draft is ready for review, or an existing document needs a fresh review.
- `complete` — The guidance has been reviewed and accepted for use.

## Examples

Use `docs-changelog.md` for writing a changelog entry. Publishing a release has its own outcome and checks, so it belongs in a separate guide. A changelog guide can be ready for review while the Documentation standard is still a draft.

```yaml
---
standard: docs
owner: docs
tags: [docs, changelog]
status: needs-review
---
```

```markdown
## Steps

1. Compare the change with the latest release.
2. Add the user-visible outcome to the unreleased section.

## Rules

- Start each entry with a past-tense verb.
- Use one bullet per distinct outcome.

## Examples

- Fixed a crash when opening an empty project.
```

## Violations

```markdown
## Rules

- Compare the change with the latest release.
```

Comparing releases is an action the writer takes before drafting the entry, so it belongs in Steps.

**Corrected:**

```markdown
## Steps

1. Compare the change with the latest release.
```

## Verification

Compare the finished guide with **Rules** above and the [guide template](../templates/guide.md.mtpl.txt). Decide which conditions apply and compare any selected partials. Check section order, fixed text and whether the content answers each applicable fill instruction. Keep literal directives and placeholders in examples intact.

For each inventory row, try a project that needs the file, one with an equivalent already in place and one where the condition doesn't apply. Try a nested target with inherited settings and an explicit target directory. Confirm the step selects the right template and that verification catches a missing requirement without demanding optional files.

Test links and images from each destination, including a standalone copy if the guide can be seeded. Check that links to headings land on the intended section.

Follow the guide without loading a skill or looking up the standard for missing rules. If you have to guess a required input, action or success condition, add it where the reader needs it.

For a shared script, try the documented command against a file in a separate project. Check that it inspects the requested target even when the project has no Canon scripts or package shortcuts.

The [optional checker](../scripts/validate-guide.js) accepts guides marked `needs-review` or `complete`. From the project root, set `target` to the guide you're checking, for example, `target="$PWD/guides/docs-changelog.md"`. Then run the command from the directory containing this guide.

```sh
# should validate the guide structure and local links
bun ../scripts/validate-guide.js "$target"
```

To check several guides, pass their paths or set `target="$PWD/guides"` at the project root and use `"$target"/docs-*.md` as the argument. Expect a `passed` result for each file. If a check fails, fix the reported problem and rerun the check for that file.

## Exceptions

- If no single standard governs the task, use a descriptive filename without a standard prefix. Omit the `standard` field and the credit below the title. Keep `owner` if you know who maintains the guide.

## Caveats

- The checker verifies that linked files exist. A link to a renamed heading can still pass and leave readers at the top of the page.

## Related material

- Browse [more guides](./) to compare how different tasks use steps, rules and examples.
