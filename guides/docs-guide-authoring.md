---
standard: docs
owner: docs
tags: [docs]
status: needs-review
---

<!--
canon-template: guide.md.txt
canon-partials: []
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

1. Name the result the reader needs. Check existing guides for the same task. Compare the task with **Scope** in the [standards](../standards/) and identify who maintains the guide. Use the matching files’ front matter to fill the template’s metadata.
2. Copy the complete raw [guide template](../templates/guide.md.txt) to `guides/<name>.md`. For an update, fill in a separate copy and compare it with the existing guide to preserve local decisions.
3. Decide each repeated condition once. Use the same standard for the front matter and the credit below the title, or omit both when no single standard applies. Delete excluded blocks and the entire `if` and `endif` lines.
4. For each remaining `{% include part.md.txt %}`, read the partial relative to the original template in the same bundle or revision. Resolve its conditions and fills with the same decisions. Replace the entire line with the result. Stop on a missing or invalid file or a nested include.
5. Read each remaining fill in full and replace it once. Preserve fixed text, build placeholders and literal directives in examples. If a required value is missing or ambiguous, check the named source, then ask the requester if it remains unclear.
6. Check that the comment after the front matter names `guide.md.txt` and lists its selected includes in order. [Check the draft](#verification) yourself. When it's ready for review, set `status` to `needs-review`.

## Rules

- Keep one outcome per guide. Split tasks that readers can perform and verify independently. Combine overlapping guides when the same steps and rules cover both.
- Keep variants together when only the inputs, a few steps or a few rules differ. Split them when readers must repeatedly choose their variant across sections such as setup, steps, examples and verification.
- Explain when the task is worth doing in **Why**. Put prerequisites and inputs in **Before you start**. Use **Rules** for conditions that determine the right outcome and **Exceptions** for cases where a rule changes.
- Name the file `<standard-id>-<subject>.md` in kebab-case. Use the governing standard's ID even when another domain maintains the guide.
- Keep decisions, essential examples and checks in the guide. A reader should be able to finish without opening a second guide. Put instructions for invoking a skill in its README.
- Give readers the same verification command in Canon and in the bundled guide. Follow the guide template's **Verification** instructions for shared scripts and tools supplied by the target project.
- Leave `managed-by`, `source` and `version` out of source guides. The build adds [management metadata](../standards/skills.md#management-metadata) only to portable copies for adoption.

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

Compare the finished guide with **Rules** above and the [guide template](../templates/guide.md.txt). Decide which conditions apply and compare any selected partials. Check section order, fixed text and whether the content answers each applicable fill instruction. Keep literal directives and placeholders in examples intact.

Test links and images from each destination, including a standalone copy if the guide can be seeded. Check that links to headings land on the intended section.

Follow the guide without loading a skill or looking up the standard for missing rules. If you have to guess a required input, action or success condition, add it where the reader needs it.

For a shared script, try the documented command against a file in a separate project. Check that it inspects the requested target even when the project has no Canon scripts or package shortcuts.

The optional checker accepts guides marked `needs-review` or `complete`. From the project root, set `target` to the guide you're checking, for example, `target="$PWD/guides/docs-changelog.md"`. Then run the command from the directory containing this guide.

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
