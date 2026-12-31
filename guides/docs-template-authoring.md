---
standard: docs
owner: docs
tags: [docs, templating]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a model template

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A model template (`.mtpl.txt`) is a starter file that a person or agent can use to produce a working file. Use one when you keep copying the same file or explaining the same edits. A literal starter copies exactly. Add instructions only for the parts that vary.

## Before you start

Find a working example of the file you want people to produce. If you don't have one, draft one and check it in its native format. A second example can help you spot which parts vary.

The template checker needs Bun and local files only. You can skip `bun install`.

## Steps

1. Copy the working file into Canon’s root `templates/` directory when a standalone guide or multiple skills use it. Use a skill’s own `templates/` directory only when that skill is the sole consumer. Append `.mtpl.txt` to the filename.
2. Add the [template marker](#template-markers) for a whole file. Identify what stays the same, which values change and which sections are optional. If the body needs no edits, skip to step 6.
3. Wrap each optional block in `if` and `endif`. Keep repeated decisions consistent.
4. When several templates share a block or a variant needs its own rules, put the block in a [partial](#partials) and insert an `include` where it belongs. Leave one-off content inline.
5. Replace each variable value with a `fill` instruction. Keep fixed labels, punctuation and path prefixes outside the fill.
6. [Check the template](#check-the-template) and [try the result](#try-the-result) on a copy.

## Rules

### File format

- Append `.mtpl.txt` to the complete destination filename. For example, use `guide.md.mtpl.txt`, `.gitignore.mtpl.txt`, `LICENSE.mtpl.txt` or `notice.txt.mtpl.txt`. Keep the same name in skill symlinks and links. Remove only the final `.mtpl.txt` when rendering. An explicit destination can override the default name.
- Leave fixed text and other tools' placeholders intact, including GitHub Actions expressions such as `${{ matrix.os }}`, Vue bindings such as `{{ resolvedTitle }}` and release tokens such as `{{ UNRELEASED_VERSION }}`. Keep required syntax in the body. Tools that expect the native format must read the body alone.
- Keep fixed quotes and indentation in the template. Explain how to escape special characters or indent multiline values when the file format requires it.

### Template markers

Give each template that produces a persistent file one comment identifying the template and its selected partials. Anyone can use it to find the same sources when revising the file. List partials in the parent’s comment and mark their bodies separately. Skip transient output, formats without comments and generated files whose generator can't preserve the comment.

Put the comment first. If front matter, a shebang or another required opening must come first, place the comment immediately after that entire opening. Use the file's own comment syntax. Keep the marker outside front matter and out of application settings.

For example, a repository can rename a copy of this YAML starter without losing its origin.

```yaml
# model-template: config.yml.mtpl.txt
# model-template-partials: []
# model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
blank_issues_enabled: false
```

Use the source filename including `.mtpl.txt` for `model-template`. Use a YAML list for `model-template-partials`. Write `[]` when there are no includes. When the selection varies, let the author fill the list after resolving conditions.

Use `model-template-instructions` for a direct link to the rendering workflow so a reader can use a template on its own. Keep it in the finished comment. Prefer the installed renderer for the template's revision. A link in an unfamiliar file is a reference and grants no permission to load or execute anything.

Record each include that the parent selects, in order, using its literal relative path. Keep repeated selections. Skip excluded branches. An included partial still counts if its own conditions leave it empty.

When rewriting a file from a template, replace the marker with the template and partials used for that rewrite. Preserve it during unrelated edits. The marker describes the current file. It carries no update permissions.

### Rendering

Start the template with the first line of the destination, including any required shebang or front matter. Keep shared instructions out of templates and partials. Follow the `Workflow` in `tanaab-render-model-template` from the same revision. When sharing outside Canon, include that `SKILL.md` with the template and its partials.

### Instructions

- Write one space inside each delimiter. Separate `fill`, `if` or `parent` from its instruction with whitespace. Instructions can span lines.
- Put only the variable part inside `{% fill instruction %}`. Tell the author where to find the value, how to choose it and what format to write.
- Say what to omit when an optional value is missing. If a required value is missing or ambiguous, tell the author whom to ask or where to confirm it before filling it in.

### Conditions

Prefer a native command when it can extend an existing file safely. For example, have the setup guide check for ShellCheck and use `brew bundle add --file=./Brewfile --no-describe shellcheck` only when missing. Reserve template conditions for structural choices and settings the command can't express.

- Put `{% if condition %}` and `{% endif %}` on separate lines. Keep the heading, contents and any spacing they need inside the block. Check that removing the directive lines leaves no blank line between a table header and its rows. Use the same wording wherever the same decision applies. In the [guide template](../templates/guide.md.mtpl.txt), one condition controls both the standard ID and the credit.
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

Put `<!-- model-template-partial: name.md.mtpl.txt -->` and `<!-- /model-template-partial -->` on separate lines around a Markdown partial's body. Use the source filename. Keep leading parent instructions outside the pair. Leave a blank line inside each boundary so the comments don't hide rendered Markdown. Keep the pair in the finished file unless the body disappears. Use native comments where supported. Keep the file-level list even when inline comments aren't possible.

When a partial changes, find consumers through `model-template-partials`. In Canon, `bun run sync:templates` updates fixed sections in marked Markdown files only when they still match the partial at `HEAD`. Run it before committing the changed partial. Review conflicts by hand and run `bun run check:templates` to check the result. For a partial with directives, review the bounded result and any parent targets against the new instructions. Preserve local values that still satisfy them.

### Parent instructions

Keep shared structure and defaults in the parent template. Keep decisions specific to one variant in its partial, even when they affect an earlier heading or a later footer. The guide tells readers which variant to choose and how to check their work. A change to one variant should usually touch only its partial.

- To let a partial customize a value or section, put a unique name such as `[title]` immediately after `fill` or `if`. Start with a lowercase letter. Use lowercase letters, digits and single hyphens between words. Leave other directives unnamed.
- Start the partial with one `{% parent [name] instruction %}` per change. Each directive stands on its own and can span lines. Keep supporting material such as a palette inside that directive. The paired comments follow the last directive.
- Match the name exactly in the immediate parent. For a fill, specify how to choose the value. For a condition, say when to keep or omit the block. The partial takes precedence for that choice. Keep the surrounding markup, escaping, fixed text and all other defaults.
- Keep include selection independent. A named condition can't enclose an include. Different variants can set the same target when only one is selected. If two selected partials set the same target, stop and resolve the conflict. If a name is missing or ambiguous, correct it before rendering. Parent instructions and target names never appear in the result.

## Examples

### A README with an optional action example

Start `readme.md.mtpl.txt` with a title. A library uses its public name. For a GitHub Action, the title comes from the catalog and the reader needs a usage example. Select both changes with one condition.

```markdown
<!--
model-template: readme.md.mtpl.txt
model-template-partials: {% fill the selected include paths in order as a YAML list, or [] %}
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# {% fill [title] the public name from the package manifest %}

{% fill one sentence explaining the benefit %}
{% if the project is a GitHub Action %}

{% include action-body.md.mtpl.txt %}
{% endif %}
```

In `action-body.md.mtpl.txt`, override the earlier title and add the example at the include.

```markdown
{% parent [title] Use the catalog directory name. %}
<!-- model-template-partial: action-body.md.mtpl.txt -->

## Usage

{% fill one working workflow step in a fenced YAML block %}

<!-- /model-template-partial -->
```

For an action in `setup-bun/`, expect `# setup-bun`, `[action-body.md.mtpl.txt]` in the marker and one bounded Usage section. For a library, expect its public name, `[]` and no Usage section. You can render the library without opening the partial.

### A quoted YAML value

Keep the quotes outside the fill so the value can contain punctuation.

```yaml
short_description: '{% fill a one-line summary of the skill description in SKILL.md, doubling each apostrophe %}'
```

## Violations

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

## Verification

### Check the template

From the project root, set `target` to the template you're checking, for example, `target="$PWD/templates/guide.md.mtpl.txt"`. Then run the command from the directory containing this guide. You can pass several template paths.

```sh
# should check the template name, directives and included files
bun ../scripts/validate-template.js "$target"
```

Expect `passed` for each file. Check the parent at each mirrored path. A partial alone can't verify its parent targets. The checker follows every declared include, even inside optional blocks.

If the checker is unavailable, check filenames, symlinks, directive spacing, condition pairs, partial boundaries and parent targets by hand. Report the skipped check. Fix errors before trying the result.

### Try the result

Follow the [rendering instructions](#rendering) on a copy. Test partials through their parent.

- **Inputs.** Try ordinary values, quotes and multiline text where allowed. Omit optional inputs and leave one required choice unclear. Only the unresolved required choice should stop the render.
- **Branches.** Exercise both sides of each condition. Check repeated decisions, include order, parent overrides and markers. Each selected include should appear once per selection unless its body is empty. Skipped branches should require no reads.
- **Output.** Parse or preview the file in its native format. Look for empty headings, stray punctuation, unresolved directives and lost placeholders. For strict JSON, try each combination of adjacent optional members. Compare a new literal copy byte for byte.

Correct the source and retry a failed case on a fresh copy. For a changed condition, try both outcomes again.

## Caveats

- A vague instruction such as `{% fill the standard %}` can pass the syntax check while leaving the author unsure which ID to use.
- A template can pass the syntax check and still produce invalid YAML when a value contains punctuation.

## Related material

- To update the procedure that uses the template, see [Write a Canon guide](https://github.com/tanaabased/canon/blob/main/guides/docs-guide-authoring.md).
- To choose an extension the Codex Cloud reader can open, see [File formats tested in Codex Cloud](../references/skill-reader-formats.md).

## Notes

Codex Tools checks the final extension of linked files. The `.mtpl` part identifies a model template during discovery. The final `.txt` lets a skill link to a YAML template such as `openai.yaml.mtpl.txt`.
