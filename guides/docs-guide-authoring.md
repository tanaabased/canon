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

1. Name the result the reader needs. Check for an existing guide before starting another.
2. Compare the task with **Scope** in the [standards](../standards/). Choose the standard that governs the outcome and the domain that maintains the guide. Start `tags` with the governing ID. Add an existing topic only if it helps readers find related tasks together. Propose new topics for approval before using them.
3. Use the [guide template](../templates/guide.md.mtpl.txt) for `guides/<standard-id>-<subject>.md`. Use the governing standard for both the prefix and the credit, even when another domain maintains the guide. See [Exceptions](#exceptions) for shared concerns.
4. Walk through the task in order. Link each output template where readers use it and offer [Inventory](#inventory) where they choose supporting files.
5. [Verify the guide](#verification) and set its [editorial status](#editorial-status) to `needs-review` when ready.

## Rules

- Keep one outcome per guide. Split tasks readers can complete and verify independently. Combine guides when the same steps and rules cover both.
- Keep variants together when only inputs or a few steps differ. Split them when readers must repeatedly choose a path across setup, steps, examples and verification.
- Give people enough to choose, complete and verify the task without a skill. Keep reusable structure in the template, variant decisions in partials and skill invocation in the skill README.
- Use kebab-case filenames. Leave `managed-by`, `source` and `version` to the build that produces portable copies.
- In portable guides, put examples with double braces in fenced code blocks. VitePress can evaluate expressions like GitHub Actions placeholders even inside inline code.

### Inventory

Offer setup only for files that support this task. A test guide can offer a runner configuration. A guide to writing that configuration treats it as the output in **Steps**. Exclude files the task only reads, alternative layouts and the guide itself. Offer guide adoption separately.

Repeat applicable supporting rows in the primary guide, linking to the same templates. Tell readers how to choose, including when local or inherited settings already cover the need. Keep changes inside the requested scope. Identify the owner of any required parent change.

Decide [ownership](../standards/skills.md#repository-materials) separately from necessity. A required file can still be a `starter`. Reserve `managed` for files Canon can refresh from a recorded baseline.

If setup depends on an inventory file, link the table before the command. For example, prepare runtime selectors and the root `Brewfile` before running `brew bundle install`.

### Links

- Use relative links for required Canon files, the standard credit and images. Use anchors for sections on the same page and full URLs for external material.
- Link required files where readers use them. The skill author supplies them at the same relative paths inside the skill. For optional browsing, link a directory such as `./`. A bundled guide shows only the files available in that skill. Only the standalone contributor copy links to the directory on GitHub.
- Use **Related material** only for useful follow-ups. Start each bullet with the task, then link the guide, reference, example or project that helps. Skip links already clear in the steps.
- For an optional Canon guide outside the skill, use a direct link to its page on GitHub under `tanaabased/canon/blob/main/guides/` in **Related material**. Link the relevant heading when it helps.
- Keep essential rules and examples inline so adopted guides work independently. The build pins relative links in portable copies to the source revision. Full URLs stay unchanged.

### Editorial status

Set `status` independently for each guide and standard. Return a document to `needs-review` when a convention changes or the guidance needs checking.

- `todo` — The topic and scope are in place. The guidance still needs drafting.
- `in-progress` — Drafting or revision is underway.
- `needs-review` — The draft is ready for review, or an existing document needs a fresh review.
- `complete` — The guidance has been reviewed and accepted for use.

## Examples

Writing a changelog entry and publishing a release have different outcomes. Here’s an excerpt from a draft of `docs-changelog.md`.

```yaml
---
standard: docs
owner: docs
tags: [docs]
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

Compare the draft with **Rules** and the [guide template](../templates/guide.md.mtpl.txt). Check the section order, conditions, fixed text and fills. Preserve literal directives in examples.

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

- The checker verifies that local files exist. Check external URLs separately. A link to a renamed heading can still pass and leave readers at the top of the page.

## Related material

- To create or revise a template the guide uses, see [Write a model template](https://github.com/tanaabased/canon/blob/main/guides/docs-template-authoring.md).
- To turn a finished guide into an advisor, see [Write an advisor skill](https://github.com/tanaabased/canon/blob/main/guides/skill-advisor-authoring.md).
- To compare a guide for one file with a guide that handles inherited settings, see [Write an idea](https://github.com/tanaabased/canon/blob/main/guides/work-idea-authoring.md) and [Design a TypeScript or JavaScript module](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-module.md).
