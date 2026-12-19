---
standard: docs
owner: docs
tags: [docs, templating]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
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

1. Copy the working file into Canon's root `templates/` directory. If only one skill needs it, use that skill's `templates/` directory instead. Append `.mtpl.txt` to the filename.
2. Add the [template marker](#template-markers) for a whole file. Identify what stays the same, which values change and which sections are optional. If the body needs no edits, skip to step 6.
3. Wrap each optional block in `if` and `endif`. In a guide, the standard field and the credit below the title depend on the same decision.
4. When several templates share a block or one has distinct variants, put the block in a [partial](#partials) and insert an `include` where it belongs. Leave one-off content inline.
5. Replace each variable value with a `fill` instruction. Keep fixed labels, punctuation and path prefixes outside the fill.
6. Add the [shared instructions](#shared-instructions) to every template, including partials and files that need no edits.

## Rules

### File format

- Append `.mtpl.txt` to the complete destination filename. For example, use `guide.md.mtpl.txt`, `.gitignore.mtpl.txt`, `LICENSE.mtpl.txt` or `notice.txt.mtpl.txt`. Keep the same name in skill symlinks and links. Remove only the final `.mtpl.txt` when rendering. An explicit destination can override the default name.
- Leave fixed text and other tools' placeholders intact, including GitHub Actions expressions such as `${{ matrix.os }}`. Keep required syntax in the body. Tools that expect the native format must read the body alone.
- Keep fixed quotes and indentation in the template. Explain how to escape special characters or indent multiline values when the file format requires it.

### Template markers

Give each template that produces a persistent file one comment identifying the template and its selected partials. Anyone can use it to find the same sources when revising the file. List partials in the parent’s comment and mark their bodies separately. Skip transient output, formats without comments and generated files whose generator can't preserve the comment.

Put the comment first. If front matter, a shebang or another required opening must come first, place the comment immediately after that entire opening. Use the file's own comment syntax. Keep the marker outside front matter and out of application settings.

For example, a repository can rename a copy of this YAML starter without losing its origin.

```yaml
# canon-template: config.yml.mtpl.txt
# canon-partials: []
blank_issues_enabled: false
```

Use the source filename including `.mtpl.txt` for `canon-template`. Use a YAML list for `canon-partials`. Write `[]` when there are no includes. When the selection varies, let the author fill the list after resolving conditions.

```markdown
<!--
canon-template: readme.md.mtpl.txt
canon-partials: {% fill a YAML list of the selected include paths in order, or [] if none %}
-->
```

Record each include that the parent selects, in order, using its literal relative path. Keep repeated selections. Skip excluded branches. An included partial still counts if its own conditions leave it empty.

When rewriting a file from a template, replace the marker with the template and partials used for that rewrite. Preserve it during unrelated edits. The marker describes the current file. It carries no update permissions.

### Shared instructions

Use the [shared checklist](../templates/template-instructions.md) unchanged. The instructions belong above the template body, outside the destination format. Put specific choices in fills and conditions. Never customize the shared block.

In Canon, run these commands at the repository root. Review the reported consumers before committing the synchronized source templates with the change.

```sh
# should refresh shared instructions and unchanged copies of fixed sections
bun run sync:templates

# should report stale copies, broken boundaries and invalid directives
bun run check:templates
```

To add the block by hand, put `--- BEGIN INSTRUCTIONS ---` on the first line, copy the checklist, then put `--- END INSTRUCTIONS ---` on its own line. Leave one blank line before the body. Keep the checklist wrapped at 80 characters.

The first nonblank line after the block starts the template body. Preserve its indentation and any required opening, such as front matter or a shebang. Keep the shared instructions out of the result, including at each `include`.

### Instructions

- Write one space inside each delimiter. Separate `fill`, `if` or `parent` from its instruction with whitespace. Instructions can span lines.
- Put only the variable part inside `{% fill instruction %}`. Tell the author where to find the value, how to choose it and what format to write.
- Say what to omit when an optional value is missing. If a required value is missing or ambiguous, tell the author whom to ask or where to confirm it before filling it in.

### Conditions

Prefer a native command when it can extend an existing file safely. For example, have the setup guide check for ShellCheck and use `brew bundle add --file=./Brewfile --no-describe shellcheck` only when missing. Reserve template conditions for structural choices and settings the command can't express.

- Put `{% if condition %}` and `{% endif %}` on separate lines. Keep the heading, contents and any spacing they need inside the block. Check that removing the directive lines leaves no blank line between a table header and its rows. Use the same wording wherever the same decision applies.
- Pair every `if` with one `endif`. Keep conditions independent. Do not nest conditions, put directives inside fills or use loops or `else` branches.

Keep punctuation valid for every supported combination. In strict JSON, put an optional member and its comma inside the same block. Here the required member always follows it.

```text
{
{% if the project uses source maps %}
  "sourceMap": true,
{% endif %}
  "strict": true
}
```

### Partials

A partial supplies part of a file. A parent is any template that includes a partial. Keep the same native extension and `.mtpl.txt` suffix as the parent when they share a format.

- Put `{% include part.md.mtpl.txt %}` on its own line. Give a literal path relative to the template, using forward slashes. Use letters, digits, dots, underscores and hyphens. Keep the file in the same directory or a subdirectory. Avoid URLs, absolute paths, parent traversal and computed names.
- Put optional includes inside a condition. Only the selected blocks need to be read during use. Keep the partial at the same revision as the parent. A missing selected file stops the task.
- A partial can have its own conditions and fills. Reuse the parent's decisions. Keep each condition entirely within one file. A partial can't include another partial.
- Use `include` when the block belongs in the file you are producing. If a skill needs the block later to edit another document, link to it from the skill instead. Keep the destination's existing file marker when inserting a section.
- Write the body of the partial as it should appear in the finished file. The entire include line is replaced, including its indentation. Put required indentation and spacing in the partial.

### Partial boundaries

Put `<!-- canon-partial: name.md.mtpl.txt -->` and `<!-- /canon-partial -->` on separate lines around a Markdown partial's body. Use the source filename. Keep leading parent instructions outside the pair. Leave a blank line inside each boundary so the comments don't hide rendered Markdown. Keep the pair in the finished file unless the body disappears. Use native comments where supported. Keep the file-level list even when inline comments aren't possible.

When a partial changes, find consumers through `canon-partials`. In Canon, sync updates fixed sections in marked Markdown files only when they still match the partial at `HEAD`. Run it before committing the changed partial. Review conflicts by hand. For a partial with directives, review the bounded result and any parent targets against the new instructions. Preserve local values that still satisfy them.

### Parent instructions

Keep shared structure and defaults in the parent template. Keep decisions specific to one variant in its partial, even when they affect an earlier heading or a later footer. The guide tells readers which variant to choose and how to check their work. A change to one variant should usually touch only its partial.

- To let a partial customize a value or section, put a unique name such as `[title]` immediately after `fill` or `if`. Start with a lowercase letter. Use lowercase letters, digits and single hyphens between words. Leave other directives unnamed.
- After the shared instructions, put one `{% parent [name] instruction %}` per change. Each directive stands on its own and can span lines. Keep supporting material such as a palette inside that directive. The paired comments follow the last directive.
- Match the name exactly in the immediate parent. For a fill, specify how to choose the value. For a condition, say when to keep or omit the block. The partial takes precedence for that choice. Keep the surrounding markup, escaping, fixed text and all other defaults.
- Keep include selection independent. A named condition can't enclose an include. Different variants can set the same target when only one is selected. If two selected partials set the same target, stop and resolve the conflict. If a name is missing or ambiguous, correct it before rendering. Parent instructions and target names never appear in the result.

## Examples

### A variant that changes the header

The parent provides defaults and chooses a body.

```markdown
# {% fill [title] the public name %}
{% if [overview] include by default %}
## Overview

{% fill the main benefit %}
{% endif %}
{% if the product is an action %}
{% include action-body.md.mtpl.txt %}
{% endif %}
```

In `action-body.md.mtpl.txt`, the first two instructions affect the header. Only the body appears at the include.

```markdown
{% parent [title] Use the catalog directory name. %}
{% parent [overview] Omit. %}
<!-- canon-partial: action-body.md.mtpl.txt -->

## Usage

{% fill a working caller example %}

<!-- /canon-partial -->
```

### A required value

The [guide template](../templates/guide.md.mtpl.txt) keeps the Markdown heading marker. For a changelog guide, the finished heading could be `# Write a changelog entry`.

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

{% include normalize.md.mtpl.txt %}
{% endif %}
```

For a read-only skill the entire block disappears. For a skill that makes corrections, the author reads `normalize.md.mtpl.txt` beside the template and inserts its completed instructions.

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

From the project root, set `target` to the template you're checking, for example, `target="$PWD/templates/guide.md.mtpl.txt"`. Then run the command from the directory containing this guide. You can pass several template paths.

```sh
# should check the template name, directives and included files
bun ../scripts/validate-template.js "$target"
```

Expect `passed` for each file. The checker inspects every declared partial, even in conditional blocks. Check the parent at each mirrored path to catch missing files and unknown targets. Checking a partial alone verifies its syntax. Only its parent can confirm the target names. Fix any reported errors and rerun the check before using the template.

If the checker is unavailable, check the filename and any symlink names by hand. Compare the shared block with the checklist and check the partial boundaries. Check delimiter spacing, supported directives and nonempty instructions. Match each `{% if condition %}` to one `{% endif %}` and reject nested conditions. Follow each include from the parent, check the partial the same way and reject further includes. Report that automated verification was skipped.

### Try the result

For a partial, test it through its parent. For a standalone template, follow the embedded instructions on separate copies with realistic inputs. If the body has no directives, check that the destination matches the body byte for byte. Never include the instruction block in the destination.

- Check the finished file's marker against the source filename and the includes you selected. Check that the opening syntax still works and each nonempty partial keeps its paired comments where supported.
- Parse the rendered results with the destination format’s reader. For strict JSON, use a JSON parser on each supported combination of adjacent optional members, including all omitted.
- For each condition, include the block once and omit it once. Check that repeated conditions agree and that no empty headings, stray punctuation or unresolved instructions remain.
- For each include, check that the selected content appears in place exactly once per directive. Confirm skipped branches need no file reads. Inspect spacing at each boundary. Try the parent with and without each variant. Check that only the named choices change outside the body, each selected target has one instruction and no directive or target name leaks into the output.
- Omit an optional input and try an ambiguous required one. Check that the author can tell what to omit and when to ask for clarification.
- Try punctuation, quotes and multiline values where allowed. Render Markdown, parse YAML or run the project's usual source checks. Confirm that the result preserves the intended values.

If a check fails, correct the source template and retry the failed case on a fresh copy. For a changed condition, check both outcomes again.

## Caveats

- A vague instruction such as `{% fill the standard %}` can pass the syntax check while leaving the author unsure which ID to use.
- A template can pass the syntax check and still produce invalid YAML when a value contains punctuation.

## Related material

- [File formats tested in Codex Cloud](../references/skill-reader-formats.md) lists the extensions the skill reader can open.

## Notes

Codex Tools checks the final extension of linked files. The `.mtpl` part identifies a guided template during discovery. The final `.txt` lets a skill link to a YAML template such as `openai.yaml.mtpl.txt`.
