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

A contributor should be able to recognize their task from the title and use the guide in a repository with or without Canon installed.

## Rules

Start each guide with YAML front matter.

- `standard` identifies the standard whose decisions the guide applies. Use its stable ID.
- `owner` identifies the domain responsible for maintaining the guide. It usually matches the standard and the filename prefix.
- `tags` holds the guide's topic tags. Select the relevant tags from the governing standard.
- `status` records the guide's current [editorial status](#editorial-status).
- `version` is reserved for identifying the guide when it travels to another repository. Leave it `null` until Canon adopts a versioning convention.

Omit an unassigned `standard` or `owner`. When neither is clear, use a descriptive filename without a domain prefix. Keep tags in a list and use `[]` when none apply.

Use one sentence-case H1 that names the action and its subject, such as “Write a JavaScript unit test”.

When a standard is assigned, put `**STANDARD:**` directly below the H1, followed by the standard's title linked to its document on GitHub. Omit the line for an unassigned guide. Use **Why** for the practical reason behind the guidance and **Rules** for the conventions a contributor should follow.

Include the judgment behind a convention in **Rules**. When useful, explain when the artifact earns its place, who owns it, and when to combine, split, or retire it. Give readers an observable reason for the choice. For example, give a PR check its own workflow when it needs separate permissions or a distinct required check. That same rule helps a reviewer decide whether two existing workflows can share a file.

Name the tools and dependencies needed for this task and explain each one's role. For example, in a JavaScript unit-test guide, identify the test runner and the library supplying the assertions. When preparation is needed, include **Setup** before **Steps** and say when to run it.

In **Setup** and **Verification**, put runnable commands in fenced code blocks labeled with the shell. Start each command group with a lowercase `# should ...` comment describing one observable outcome. Keep the whole comment lowercase and preserve exact command and identifier casing in the commands themselves.

Use **Applies to** to identify the work a contributor or reviewer should inspect. Under **Examples**, show at least one correct result. When a plausible mistake helps explain a rule, show the mistake and its correction under **Violations**. Include **Steps** when order matters. Use **Exceptions** when a condition changes the rule and **Caveats** when the rule still applies but has a practical limitation. Keep unresolved migration questions in working notes until their place is clear.

After **Examples**, include **Verification** when the reader can check the result. Give a focused command or manual check and the observable outcome. For a regression test, explain how the assertion distinguishes the broken behavior from the fix.

Keep essential examples and corrections in the guide so a contributor can use it from a clone. Link to supplemental examples in `examples/` under **Related material**. For Canon material, use the full GitHub URL on `main` for now. These links follow the current source as it changes.

### Editorial status

Set `status` in the front matter of every guide and standard. Use one of these values.

- `todo` — The topic and scope are in place. The guidance still needs drafting.
- `in-progress` — Drafting or revision is underway.
- `needs-review` — The draft is ready for review, or an existing document needs a fresh review.
- `complete` — The guidance has been reviewed and accepted for use.

Set a document back to `needs-review` when a convention changes or the guidance needs checking.

## Steps

1. Copy the [guide template](https://github.com/tanaabased/canon/blob/main/templates/guide.md) into `guides/`. Name the file for its domain and subject, such as `docs-changelog.md`.
2. Replace the placeholders, remove the authoring comments, and keep the sections you need in template order.

## Applies to

Use this format when writing or revising a Canon guide for contributors.

## Examples

For `docs-changelog.md`, select the documentation standard and the changelog topic. The documentation standard also lists `readme`, which this guide leaves out.

```yaml
---
standard: docs
owner: docs
tags: [docs, changelog]
status: todo
version: null
---
```
