---
standard: docs
owner: docs
tags: [docs, templating]
status: needs-review
---

<!--
canon-template: guide.md.txt
canon-partials: []
-->

# Write a guided template

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

If you keep explaining the same edits every time someone copies a file, write a guided template. It’s a starter file with instructions that show the next author what to change, what to keep and what they can leave out.

## Before you start

Find a working example of the file you want people to produce. If you don't have one, draft one and check it in its native format. A second example can help you spot which parts vary.

The template checker uses only Bun and local files, so you can skip `bun install`. In a Canon checkout, compare the output below with `.bun-version`.

```sh
# should print the installed runtime version
bun --version
```

## Steps

1. Copy the working file into Canon's root `templates/` directory. If only one skill needs it, use that skill's `templates/` directory instead. Append `.txt` to the filename.
2. Add the [template marker](#template-markers) for a whole file. Identify what stays the same, which values change and which sections are optional. If the file is ready to copy, go straight to [Verification](#verification).
3. Wrap each optional block in `if` and `endif`. In a guide, the standard field and the credit below the title depend on the same decision.
4. When several templates share a block or one has distinct variants, put the block in a [partial](#partials) and insert an `include` where it belongs. Leave one-off content inline.
5. Replace each variable value with a `fill` instruction. Keep fixed labels, punctuation and path prefixes outside the fill.

## Rules

### File format

- Name the file `<base>.<native-extension>.txt`, such as `guide.md.txt`, `openai.yaml.txt` or `notice.txt.txt`. Keep the same name in skill symlinks and links.
- Leave fixed text and other tools' placeholders intact, including GitHub Actions expressions such as `${{ matrix.os }}`. Preserve any syntax required by tools that read the unfilled template.
- Keep fixed quotes and indentation in the template. Explain how to escape special characters or indent multiline values when the file format requires it.

### Template markers

Give each template that produces a persistent file one comment identifying the template and its selected partials. Anyone can use it to find the same sources when revising the file. A partial shares its parent's comment. Skip transient output, formats without comments and generated files whose generator can't preserve the comment.

Put the comment first. If front matter, a shebang or another required opening must come first, place the comment immediately after that entire opening. Use the file's own comment syntax. Keep the marker outside front matter and out of application settings.

For example, a repository can rename a copy of this YAML starter without losing its origin.

```yaml
# canon-template: config.yml.txt
# canon-partials: []
blank_issues_enabled: false
```

Use the source filename including `.txt` for `canon-template`. Use a YAML list for `canon-partials`. Write `[]` when there are no includes. When the selection varies, let the author fill the list after resolving conditions.

```markdown
<!--
canon-template: readme.md.txt
canon-partials: {% fill a YAML list of the selected include paths in order, or [] if none %}
-->
```

Record each include that the parent selects, in order, using its literal relative path. Keep repeated selections. Skip excluded branches. An included partial still counts if its own conditions leave it empty.

When rewriting a file from a template, replace the marker with the template and partials used for that rewrite. Preserve it during unrelated edits. The marker describes the current file. It carries no update permissions.

### Instructions

- Write one space inside each delimiter. Separate `fill` or `if` from its instruction with whitespace. Instructions can span lines.
- Put only the variable part inside `{% fill instruction %}`. Tell the author where to find the value, how to choose it and what format to write.
- Say what to omit when an optional value is missing. If a required value is missing or ambiguous, tell the author whom to ask or where to confirm it before filling it in.

### Conditions

- Put `{% if condition %}` and `{% endif %}` on separate lines. Keep the heading, contents and any spacing they need inside the block. Check that removing the directive lines leaves no blank line between a table header and its rows. Use the same wording wherever the same decision applies.
- Pair every `if` with one `endif`. Keep conditions independent. Do not nest conditions, put directives inside fills or use loops or `else` branches.

### Partials

A partial is a template that supplies part of a file. Keep the same native extension and `.txt` suffix as the parent when they share a format.

- Put `{% include part.md.txt %}` on its own line. Give a literal path relative to the template, using forward slashes. Use letters, digits, dots, underscores and hyphens. Keep the file in the same directory or a subdirectory. Avoid URLs, absolute paths, parent traversal and computed names.
- Put optional includes inside a condition. Only the selected blocks need to be read during use. Keep the partial at the same revision as the parent. A missing selected file stops the task.
- A partial can have its own conditions and fills. Reuse the parent's decisions. Keep each condition entirely within one file. A partial can't include another partial.
- Use `include` when the block belongs in the file you are producing. If a skill needs the block later to edit another document, link to it from the skill instead. Keep the destination's existing file marker when inserting a section.
- Write the partial as it should appear in the finished file. The entire include line is replaced, including its indentation. Put required indentation and spacing in the partial.

## Examples

### A required value

The [guide template](../templates/guide.md.txt) keeps the Markdown heading marker. For a changelog guide, the finished heading could be `# Write a changelog entry`.

```markdown
# {% fill a sentence-case task title starting with a verb, e.g. Write a changelog entry %}
```

### One decision in two places

When one standard governs the task, include its ID in the front matter.

```markdown
{% if one standard governs the task by its Scope in Canon's standards/*.md %}
standard: {% fill the id from that file's YAML front matter.
For example, standards/documentation.md declares docs. %}
{% endif %}
```

The same decision controls the credit below the title. The URL prefix stays fixed.

```markdown
{% if one standard governs the task by its Scope in Canon's standards/*.md %}
**STANDARD:** [{% fill the selected standard's H1 text %}](../standards/{% fill the same file's name including .md %})
{% endif %}
```

For a changelog guide, [Documentation](../standards/documentation.md) supplies `standard: docs` and the following credit. If no single standard governs the task, omit both the field and the credit.

```markdown
**STANDARD:** [Documentation](../standards/documentation.md)
```

### A shared section

Two skill templates can use the same procedure while keeping the heading in each parent. Here the partial supplies only the instructions below the heading.

```markdown
{% if the skill supports normalization %}
## Normalize

{% include normalize.md.txt %}
{% endif %}
```

For a read-only skill the entire block disappears. For a skill that makes corrections, the author reads `normalize.md.txt` beside the template and inserts its completed instructions.

### A quoted YAML value

For a single-line description, put the quotes around the fill and tell the author how to handle apostrophes inside it.

```yaml
short_description: '{% fill a one-line summary of the skill description in SKILL.md, doubling each apostrophe %}'
```

## Violations

### An ambiguous value

```markdown
standard: {% fill the standard %}
```

The author could supply a name or URL where the guide requires the standard's ID.

**Corrected:**

```markdown
standard: {% fill the id from the selected standard's YAML front matter %}
```

### A label left behind

```markdown
**STANDARD:**
{% if one standard governs the task by its Scope in Canon's standards/*.md %}
[{% fill the selected standard's H1 text %}](../standards/{% fill the same file's name including .md %})
{% endif %}
```

When no single standard applies, the label remains on its own.

**Corrected:**

```markdown
{% if one standard governs the task by its Scope in Canon's standards/*.md %}
**STANDARD:** [{% fill the selected standard's H1 text %}](../standards/{% fill the same file's name including .md %})
{% endif %}
```

### An unquoted YAML value

```yaml
short_description: Review issues: bugs and features
```

The colon followed by a space breaks the unquoted YAML value.

**Corrected:**

```yaml
short_description: 'Review issues: bugs and features'
```

## Verification

### Check the template

From the project root, set `target` to the template you're checking, for example, `target="$PWD/templates/guide.md.txt"`. Then run the command from the directory containing this guide. You can pass several template paths.

```sh
# should check the template name, directives and included files
bun ../scripts/validate-template.js "$target"
```

Expect `passed` for each file. The checker inspects every declared partial, even in conditional blocks. Check the parent at each mirrored path to catch missing files. Fix any reported errors and rerun the check before using the template.

If the checker is unavailable, check the filename and any symlink names by hand. Check delimiter spacing, supported directives and nonempty instructions. Match each `{% if condition %}` to one `{% endif %}` and reject nested conditions. Follow each include from the parent, check the partial the same way and reject further includes. Report that automated verification was skipped.

### Try the result

If the template has no directives, check that the destination matches the marked template byte for byte. Otherwise, try the template on separate copies with realistic inputs.

- Check the finished file's marker against the source filename and the includes you selected. Check that the opening syntax still works and no partial adds another marker.
- For each condition, include the block once and omit it once. Check that repeated conditions agree and that no empty headings, stray punctuation or unresolved instructions remain.
- For each include, check that the selected content appears in place exactly once per directive. Confirm skipped branches need no file reads. Inspect spacing at each boundary.
- Omit an optional input and try an ambiguous required one. Check that the author can tell what to omit and when to ask for clarification.
- Try punctuation, quotes and multiline values where allowed. Render Markdown, parse YAML or run the project's usual source checks. Confirm that the result preserves the intended values.

If a check fails, correct the source template and retry the failed case on a fresh copy. For a changed condition, check both outcomes again.

## Caveats

- A vague instruction such as `{% fill the standard %}` can pass the syntax check while leaving the author unsure which ID to use.
- A template can pass the syntax check and still produce invalid YAML when a value contains punctuation.

## Related material

- [File formats tested in Codex Cloud](../references/skill-reader-formats.md) lists the extensions the skill reader can open.

## Notes

Codex Tools checks the final extension of linked files. The `.txt` suffix lets a skill link to a YAML template such as `openai.yaml.txt`.
