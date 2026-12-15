---
standard: docs
owner: docs
tags: [docs]
status: needs-review
version: null
---

# Write a Canon guide

**STANDARD:** [Documentation](https://github.com/tanaabased/canon/blob/main/standards/documentation.md)

## Why

A contributor should be able to do the work from a clone, even without Canon installed. The same guide gives a reviewer a way to check the result.

## Applies to

Use this format for task guides in Canon’s `todo/` and `guides/` directories, including guides bundled with skills.

## Steps

1. Copy the entire raw [guide template](https://github.com/tanaabased/canon/blob/main/templates/guide.md) into `todo/` for a new guide. For an update, use a separate copy and preserve local decisions.
2. Compare the task with **Scope** in [Canon’s standards](https://github.com/tanaabased/canon/tree/main/standards). When one standard governs the task, use that file’s front matter `id`, H1 and filename for the ID, link text and link destination. If no single standard governs the task, omit both `standard` and the credit line.
3. Resolve each `{% if condition %}` through `{% endif %}` in the raw copy. Remove the marker lines. When a condition is false, also remove the contents and one adjoining blank line if present. Replace each remaining `{% fill instruction %}` with its result. Read multiline instructions as a whole. Ask for missing required inputs. Preserve fixed text and check the result with [Verification](#verification).
4. Move a finished draft to `guides/` and mark it `needs-review`. Mark it `complete` after review and acceptance.

## Rules

- Name the file for its primary standard ID and subject, such as `docs-changelog.md`. Use a descriptive filename when no standard owns the guide.
- Begin with YAML front matter. Use the governing ID for `standard` and the maintaining domain ID for `owner`. Omit each unassigned field independently. Choose relevant `tags` from the standard’s front matter and the task. Use `[]` for no tags and keep `version: null` until versioning is defined.
- Give the task one sentence-case title. When assigned, credit the standard below the title. State every decision the reader needs in the guide itself.
- Keep the template's section order. Include **Why**, **Applies to**, **Rules** and **Examples**. Keep the other sections only when they add something useful.
- Keep invocation instructions in the skill’s README. A guide must work without the skill.

### Sections

- **Why** — Give the reader a concrete reason to care.
- **Applies to** — Identify what to inspect and what falls outside the task.
- **Steps** — List actions in order, including any setup. For templates, name the source and destination. Start with a full copy. Explain how to process any instructions or run the designated renderer. A model template without blocks is ready as copied. Omit this section when order doesn't matter.
- **Rules** — State one checkable decision per bullet, regardless of how the work was done. Include conditions for creating, keeping, combining or retiring an artifact where relevant. Name required tools and what each provides.
- **Examples** — Show a correct result the reader can use. Fence code, configuration and output.
- **Verification** — Give a command or manual check and the expected result. For a regression, explain how to distinguish the broken case from the fix.
- **Violations** — Show a likely mistake, the rule it breaks and the correction.
- **Exceptions** — Name a condition that changes a rule and give the alternative.
- **Caveats** — Explain what can still go wrong when every rule is followed.
- **Related material** — Link to optional resources with full URLs. Use GitHub links on `main` for Canon sources.

### Commands

- In **Steps** and **Verification**, use a fenced block labeled with the command's shell. Begin each group with a lowercase `# should ...` comment describing one observable outcome. Preserve the casing of commands and identifiers.

### Editorial status

- Set `status` in the front matter of every guide and standard. Return a document to `needs-review` when a convention changes or the guidance needs checking.
- `todo` — The topic and scope are in place. The guidance still needs drafting.
- `in-progress` — Drafting or revision is underway.
- `needs-review` — The draft is ready for review, or an existing document needs a fresh review.
- `complete` — The guidance has been reviewed and accepted for use.

## Examples

The [Documentation standard](https://github.com/tanaabased/canon/blob/main/standards/documentation.md) governs how we describe a change to readers. Its ID is `docs`. A changelog guide uses two of its three tags and leaves out `readme`. The guide can be ready for review even while the standard is still a draft.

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

Compare the raw draft with the template. Check the opening YAML delimiter, section order, fixed text and links. Check that every instruction was resolved. Keep literal delimiters only where the guide teaches the syntax. Preserve expressions that belong to the example's tools, such as a release workflow's version token.

Follow the guide without loading a skill or looking up the standard. If you have to guess a required input, action or success condition, add it where the reader needs it.
