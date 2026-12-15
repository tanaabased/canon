---
standard: docs
owner: docs
tags: [docs, templating]
status: needs-review
version: null
---

# Use a guided template

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A guided template puts each decision where it changes the file. A person or an agent can follow the instructions directly, without running a template engine.

## Applies to

Use this procedure when copying a Canon template into Markdown, YAML or source code. Work from the raw file so you can see every instruction and preserve the surrounding text.

## Steps

1. Copy the complete template. Remove only the final `.txt` from the destination name. If the task specifies a different base name or directory, use it and keep the native extension. For an update, work on a separate copy so you can compare it with the existing file and preserve local decisions. If there are no guided instructions, keep the contents byte-for-byte intact.
2. Check the markers before editing. Pair each `{% if condition %}` with its own `{% endif %}`. Correct empty instructions, unmatched markers, nested conditions and directives inside a fill before continuing.
3. Decide each condition once from the request and project files. Reuse that decision wherever the condition repeats. For a true condition, remove only the marker lines. For a false condition, remove the entire block and one adjoining blank line if present. Skip its fills.
4. Replace each remaining `{% fill instruction %}`, including the delimiters, with the requested content. Read a multiline instruction as a whole. Ask for missing required inputs. Leave inserted text alone, even when it illustrates the syntax.
5. Compare the result with the original template. For an update, merge the intended changes into the existing file. Check the file in its destination format.

## Rules

- Name every guided template `<base>.<native-extension>.txt`, including templates with no instructions. The final `.txt` lets skill readers open the raw text even when the output format is unsupported. Use the same name in Canon, skill symlinks and links to the template.
- Default to the output filename plus `.txt`. When the destination differs, name it alongside the link. For a plain text output such as `notice.txt`, use `notice.txt.txt`.
- Preserve fixed text, spacing and line endings. Leave expressions such as `${{ matrix.os }}` for GitHub Actions and named build placeholders for the packaging step.
- When writing a template, put one space inside `{%` and `%}`. Accept any amount of whitespace there, including none or a line break. Separate a keyword from its instruction with whitespace.
- Keep fixed text outside fills. For a value from a file, say where to look, how to select the file, which field to read and what to insert. Explain how to handle optional or ambiguous values.
- Put `if` and `endif` on their own lines. Describe the condition in plain language. Enclose everything that should disappear together, including the heading or field name. A block can contain several fills. There are no loops or `else` branches.
- A raw template can contain instructions that would be invalid in the finished file. Preserve any syntax required by tools that read the template before you fill it in.

## Examples

| Template               | Destination                      |
| ---------------------- | -------------------------------- |
| `openai.yaml.txt`      | `agents/openai.yaml`             |
| `skill-advisor.md.txt` | `SKILL.md`                       |
| `guide.md.txt`         | `todo/docs-changelog.md`         |
| `bug.yml.txt`          | `.github/ISSUE_TEMPLATE/bug.yml` |

The [guide template](../templates/guide.md.txt) asks whether one standard governs the task. The first occurrence controls a field in the front matter.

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

Canon's bug, feature and task issue forms contain no guided instructions. Copy their contents unchanged into `.github/ISSUE_TEMPLATE/` as `bug.yml`, `feature.yml` and `task.yml`.

## Verification

Check the destination path and native extension. Compare the source and result side by side. Each retained fill should have an answer. Excluded blocks should leave no empty headings or fields. Only literal examples that teach the syntax should still show guided instructions. Check that the finished Markdown renders, the YAML parses or the source passes the project's usual checks.
