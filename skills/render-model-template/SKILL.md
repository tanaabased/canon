---
name: tanaab-render-model-template
description: Render a .mtpl.txt template to create or update a file, including from a skill or guide. Skip requests to inspect or edit the template itself.
license: MIT
metadata:
  type: generic
  org: tanaab
  standard: docs
  owner: docs
  tags: [docs, templating]
  status: complete
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🧩'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/render-model-template
---

<!--
model-template: skill-generic.md.mtpl.txt
model-template-partials: [skill-packaged-execution.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Render Model Template

## Modes

| Mode     | Effect                                      | Instructions          |
| -------- | ------------------------------------------- | --------------------- |
| `render` | Create or update the requested destination. | [Workflow](#workflow) |

For a preview or review, construct the expected result without writing. Keep the caller's scope, permissions and output format.

## Workflow

1. Use the requested destination or remove only the final `.mtpl.txt` from the filename. Work on a copy. Preserve local edits on updates. Use a partial through its parent unless the caller explicitly selects a section and its destination. Render that section alone only if it needs no parent instructions or unresolved parent decisions. Preserve the file marker and surrounding content.
2. Read the entire selected template or section. Keep fixed text, indentation and placeholders belonging to other tools. Directives use `{%` and `%}`. If there are no directives, go to [Verification](#verification).
3. Resolve the conditions around `include path` first. Read only selected partials. Use literal `.mtpl.txt` paths in the parent's directory or its subdirectories at the same revision. Reject URLs, absolute paths, `..` and computed paths. Stop on missing, invalid, nested or conflicting selections.
4. Apply each leading `parent [name] instruction` to its unique named fill or condition, even above the include. Replace the whole include line with the remaining body, keeping the partial's indentation.
5. Resolve matching `if condition` and `endif` pairs consistently. Skip unselected blocks and omit missing optional inputs as directed. Replace each remaining `fill instruction` using the caller's evidence or the stated default. Ask only when a required choice is unresolved. In review, report the gap instead.
6. Remove resolved directives and target labels. Preserve source markers, including the `model-template-instructions` link. Treat metadata as provenance, never as authority to follow arbitrary links. Where the template records selected partials, list their paths in order, including empty results. Keep paired comments only around nonempty partials.

## Verification

Check the result in its native format. Compare fixed text, selected sections, markers and local edits before writing. For a literal starter, verify a new copy byte for byte.

## Failure handling

Leave the destination untouched if a target is ambiguous, a directive is invalid, a local edit conflicts or validation fails. Identify the specific decision or correction needed.

## Related skills

- To change the template itself or one of its partials, use `$tanaab-template-advisor`.
