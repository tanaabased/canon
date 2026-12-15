---
standard: docs
owner: docs
tags: [docs]
status: needs-review
version: null
---

# Write a Canon guide

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A contributor should be able to do the work without installing a skill. The same guide gives a reviewer a way to check the result.

## Applies to

Use this guide to draft, revise or review a task guide in Canon's `todo/` or `guides/` directory, including guides bundled with skills.

## Steps

1. Name the result the reader needs. Check existing guides for the same task. In the Canon checkout, compare the task with **Scope** in `standards/*.md`.
2. Copy the complete raw [guide template](../templates/guide.md.txt) to `todo/<name>.md`. For an update, fill in a separate copy and compare it with the existing guide to preserve local decisions.
3. Follow [guided templating](./docs-guided-templating.md). Decide each repeated condition once, remove excluded blocks and conditional markers, then replace each remaining fill. Preserve fixed text. Use the same standard for the front matter and the credit below the title, or omit both when no single standard applies.
4. Check the draft with [Verification](#verification). Move it to `guides/` when it's ready for review.

## Rules

- Keep one outcome per guide. Extend an existing guide when only the inputs differ. Split tasks that readers can perform and verify independently. Combine overlapping guides when the same steps and rules cover both.
- Name the file `<standard-id>-<subject>.md` in kebab-case. Use a descriptive filename without a prefix when no single standard governs the task. The maintaining domain can differ from the governing standard.
- Keep decisions, essential examples and checks in the guide. A reader should be able to finish without opening a second guide. Put instructions for invoking a skill in its README.
- Keep `version: null` unless the skill [stamps its bundled guide](./skill-authoring.md#packaging).

### Links

- Use relative links for Canon files, including the standard credit and images. Use anchors for sections on the same page and full URLs for external material.
- Link only what helps the reader do the task. Each relative path must also work from the guide's location inside a skill. The skill author supplies those files.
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
version: null
---
```

Comparing releases comes before writing the entry. A reviewer can check the verb in the finished entry without knowing which steps the writer took.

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

## Verification

From the Canon root, substitute your guide's filename. Correct any reported problems and rerun the check.

```bash
# should validate the guide structure and local links
bun run check:guides guides/docs-guide-authoring.md
```

Compare the draft with the template for fixed text and resolved instructions. Test links and images from each destination, including a standalone copy if the guide can be seeded.

Follow the guide without loading a skill or looking up the standard for missing rules. If you have to guess a required input, action or success condition, add it where the reader needs it.
