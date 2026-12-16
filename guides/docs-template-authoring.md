---
standard: docs
owner: docs
tags: [docs, templating]
status: needs-review
---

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
2. Identify what stays the same, which values change and which sections are optional. If the whole file can be copied as written, leave its contents unchanged and go straight to [Verification](#verification).
3. Wrap each optional block in `if` and `endif`. In a guide, the standard field and the credit below the title depend on the same decision.
4. Replace each variable value with a `fill` instruction. Keep fixed labels, punctuation and path prefixes outside the fill.

## Rules

### File format

- Name the file `<base>.<native-extension>.txt`, such as `guide.md.txt`, `openai.yaml.txt` or `notice.txt.txt`. Keep the same name in skill symlinks and links.
- Leave fixed text and other tools' placeholders intact, including GitHub Actions expressions such as `${{ matrix.os }}`. Preserve any syntax required by tools that read the unfilled template.
- Keep fixed quotes and indentation in the template. Explain how to escape special characters or indent multiline values when the file format requires it.

### Instructions

- Write one space inside each delimiter. Separate `fill` or `if` from its instruction with whitespace. Instructions can span lines.
- Put only the variable part inside `{% fill instruction %}`. Tell the author where to find the value, how to choose it and what format to write.
- Say what to omit when an optional value is missing. If a required value is missing or ambiguous, tell the author whom to ask or where to confirm it before filling it in.

### Conditions

- Put `{% if condition %}` and `{% endif %}` on separate lines. Include everything that belongs to the condition, such as a heading and its contents. Use the same wording wherever the same decision applies.
- Pair every `if` with one `endif`. Keep conditions independent. Do not nest conditions, put directives inside fills or use loops or `else` branches.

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

Set `guide_root` to the directory containing this guide's `guides/` folder and `target` to the absolute path of the template. Run the checker with Bun from the target project. You can pass several template paths.

```sh
# should check the template filename and directive syntax
bun "$guide_root/scripts/validate-template.js" "$target"
```

Expect `passed` for each file. Fix any reported errors and rerun the check before using the template.

If the checker is unavailable, check the filename and any symlink names by hand. Check delimiter spacing, supported directives and nonempty instructions. Match each `{% if condition %}` to one `{% endif %}` and reject nested conditions. Report that automated verification was skipped.

### Try the result

If the template has no directives, compare its contents with the working file. They should match byte for byte. Otherwise, try the template on separate copies with realistic inputs.

- For each condition, include the block once and omit it once. Check that repeated conditions agree and that no empty headings, stray punctuation or unresolved instructions remain.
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
