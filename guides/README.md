# Writing a guide

Copy the [guide template](../templates/guide.md) into this directory. Replace the placeholders, remove the authoring comments, and keep the sections in template order. Start each guide with YAML front matter. For example, a changelog guide named `docs-changelog.md` would begin with:

```yaml
---
standard: docs
owner: docs
tags: [docs, changelog]
version: null
---
```

- `standard` identifies the standard whose decisions the guide applies. Use its stable ID.
- `owner` identifies the domain responsible for maintaining the guide. It usually matches the standard and the filename prefix.
- `tags` holds the guide's topic tags. Select the relevant tags from the governing standard. In this example, the documentation standard also lists `readme`, which doesn't apply to a changelog guide.
- `version` is reserved for identifying the guide when it travels to another repository. Leave it `null` until Canon adopts a versioning convention.

Omit an unassigned `standard` or `owner`. When neither is clear, use a descriptive filename without a domain prefix. Keep tags in a list and use `[]` when none apply.

Use one sentence-case H1 that names the action and its subject, such as “Write a JavaScript unit test”. Readers should be able to recognize their task from the title in a contributor directory or a skill.

When a standard is assigned, put `**STANDARD:**` directly below the H1, followed by the standard's title linked to its document on GitHub. Omit the line for an unassigned guide. Use **Why** for the practical reason behind the guidance and **Rules** for the conventions a contributor should follow.

In **Rules**, name the tools and dependencies needed for this task and explain each one's role. For example, in a JavaScript unit-test guide, identify the test runner and the library supplying the assertions. When preparation is needed, include **Setup** before **Steps** and say when to run it.

In **Setup** and **Verification**, put runnable commands in fenced code blocks labeled with the shell. Start each command group with a lowercase `# should ...` comment describing one observable outcome. Keep the whole comment lowercase and preserve exact command and identifier casing in the commands themselves.

Use **Applies to** to identify the work a contributor or reviewer should inspect. Under **Examples**, show at least one instance of the rules in practice. Include **Steps** and **Violations** when useful. Use **Exceptions** when a condition changes the rule and **Caveats** when the rule still applies but has a practical limitation. Keep unresolved migration questions in working notes until their place is clear.

After **Examples**, include **Verification** when the reader can check the result. Give a focused command or manual check and the observable outcome. For a regression test, explain how the assertion distinguishes the broken behavior from the fix.

Keep the instructions usable on their own. Use **Related material** for optional further reading. For Canon material, use the full GitHub URL on `main` for now. These links follow the current source as it changes.

The [previous guides](../guides.old/) remain available during migration.
