---
standard: docs
owner: docs
tags: [docs, templating]
status: needs-review
version: null
---

# Write a guided template

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A guided template puts each decision where it changes the file. A person or an agent can see what to keep, what to supply and when a section belongs.

## Applies to

Use this guide to create or revise a Markdown, YAML or source file that someone will copy and adapt. A template can also be ready to copy as written.

## Steps

1. Start with a complete, working example. Compare it with a second example if you have one.
2. Keep the parts that should stay the same. Mark values that need a decision with `fill`. Wrap optional content in `if` and `endif`.
3. Save shared templates in Canon's root `templates/` directory. Use a skill's own `templates/` directory for material unique to that skill.

## Rules

- Name the file `<base>.<native-extension>.txt`, such as `guide.md.txt`, `openai.yaml.txt` or `notice.txt.txt`. Keep the same name in skill symlinks and links. The final `.txt` lets Codex Tools accept links to formats such as YAML.
- Write one space inside each delimiter. Separate `fill` or `if` from its instruction with whitespace. Instructions can span lines.
- Put only the variable part inside `{% fill instruction %}`. Name the source of the value, how to choose it and what to write. Explain what to do if the value is optional or ambiguous.
- Put `{% if condition %}` and `{% endif %}` on separate lines. Include everything that belongs to the condition, such as a heading and its contents. Use the same wording wherever the same decision applies.
- Pair every `if` with one `endif`. Keep conditions independent. Do not nest conditions, put directives inside fills or use loops or `else` branches.
- Leave fixed text and other tools' placeholders intact, including GitHub Actions expressions such as `${{ matrix.os }}`. Preserve any syntax required by tools that read the unfilled template.

## Examples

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

## Verification

Try the template on a separate copy using realistic inputs. For each condition, try a case that includes the block and one that omits it. Check that repeated conditions agree and that no empty headings, stray punctuation or unresolved instructions remain. For a template with no directives, compare the copy byte for byte.

Check the completed example in its native format. Render Markdown, parse YAML or run the project's usual checks for source code.

## Violations

`{% fill the standard %}` leaves the author guessing whether to use a name, ID or link. The front matter example above asks for the selected standard's `id` and shows where to find it.
