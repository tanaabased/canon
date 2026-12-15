# Templating

Start with a complete copy of the raw template. For a new file, copy it to the destination. For an update, work on a separate copy and reconcile it with the existing file to preserve local decisions.

## Model templates

A person or model reads the instructions in the raw copy. The same markers work in Markdown, YAML and source code.

1. If the template has no model directives, keep the copy byte-for-byte intact. The [bug](../templates/bug.yml), [feature](../templates/feature.yml) and [task](../templates/task.yml) issue forms are ready at this point.
2. Check for empty instructions and unmatched markers. Each `{% if condition %}` needs its own `{% endif %}`. A conditional can contain multiple fills. Never nest conditionals or put directives inside a fill. Correct malformed markers before continuing.
3. Decide each condition once from the request and project files. Reuse the decision wherever the condition repeats. Keep the contents of a true block and remove its marker lines. For a false block, remove the whole block and one adjoining blank line if present. Skip all fills inside it.
4. Replace each remaining `{% fill instruction %}` once, including its delimiters. Read multiline instructions as a whole. Ask for required information you can't establish. Treat inserted content as final text.
5. Compare the result with the source. Preserve fixed text, whitespace, line endings and expressions owned by other tools. Check for unresolved directives, allowing literal examples that teach the syntax. Validate the finished file in its destination format.

### Writing instructions

- Prefer one space inside `{%` and `%}`. Accept any amount of whitespace there, including none or a line break. Separate the keyword from its instructions with whitespace.
- Keep fixed text outside fills. When a value comes from a file, name the file or search location, how to choose it, the field to read and the expected output. Explain what to do if the value is optional or ambiguous.
- Put `if` and `endif` on their own lines. Write the condition in plain language. Enclose everything that should disappear together, including the heading or field name. There are no loops or `else` branches.
- Work from raw source. The template can contain instructions that would be invalid in the finished file. If a tool reads the source before rendering, preserve the syntax that tool requires.

The [guide template](../templates/guide.md) uses the same condition for a front matter field and the credit beneath the title. A single decision controls both.

```markdown
{% if one standard governs the task by its Scope in Canon's standards/*.md %}
standard: {% fill the id from that file's YAML front matter.
For example, standards/documentation.md declares docs. %}
{% endif %}
```

The credit uses two fills on one line. The URL prefix stays fixed.

```markdown
{% if one standard governs the task by its Scope in Canon's standards/*.md %}
**STANDARD:** [{% fill the selected standard's H1 text %}](https://github.com/tanaabased/canon/blob/main/standards/{% fill the same file's name including .md %})
{% endif %}
```

For a changelog guide, [documentation.md](../standards/documentation.md) supplies `standard: docs` and the link text `Documentation`. The destination ends in `standards/documentation.md`. When no single standard governs the task, omit both blocks.

## Deterministic templates

Use this path only when a specific renderer owns the named values. Use the syntax that renderer expects. For Canon placeholders, use lowercase snake_case with one space inside each brace pair, such as `{{ docs_url }}`. Use the entire token for an unknown link destination, such as `[Documentation]({{ docs_url }})`. Keep known destinations such as `./ADVANCED.md` intact.

Run the designated renderer on the copy. Keep tool-owned expressions for their intended consumer. For example, a model filling a workflow leaves `${{ matrix.os }}` for GitHub Actions.

| File or context                                 | Who supplies the value | Example                                                                        |
| ----------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------ |
| JavaScript template literal (`.js`, `.ts`)      | The JavaScript runtime | `` `Hello, ${name}!` ``                                                        |
| Vue template (`.vue`)                           | Vue                    | `{{ resolvedTitle }}` refers to a component binding.                           |
| GitHub Actions workflow (`.yml`)                | GitHub Actions         | `runs-on: ${{ matrix.os }}`                                                    |
| Shell command (`.sh` or a runnable shell block) | The shell              | `"${TMPDIR}/output"`                                                           |
| Release heading (`CHANGELOG.md`)                | The release action     | Preserve `{{ UNRELEASED_VERSION }}` exactly as written in the release heading. |

Existing annotated templates such as the [advisor template](../templates/skill-advisor.md) still use named fill-ins with comments. Follow their instructions until converted. The presence of braces alone does not select a renderer.
