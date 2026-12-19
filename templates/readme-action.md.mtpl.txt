--- BEGIN INSTRUCTIONS ---
1. Copy only the body after END INSTRUCTIONS. Skip leading blank lines.
   Use the requested destination or strip the final `.mtpl.txt` from the name.
   For a partial, work in the including template. For updates, work on
   a copy and preserve local edits.

2. If there are no directives, you're done. Otherwise, look for these:

   - `include` inserts a partial from a path relative to this template.
   - `parent` overrides a named choice in the main template.
   - `if` and `endif` surround text to keep when the condition holds.
   - `fill` tells you what value to put in its place.

3. Choose the includes first. Read only those partials at the same revision.
   Use only the body after each partial's END INSTRUCTIONS. Apply its
   parent instructions, even above the include, then insert the remaining
   body. Stop on missing, invalid, nested or conflicting includes or
   unclear targets.

4. Resolve conditions consistently, then replace each entire fill. Ask for
   missing values. Keep fixed text, examples and other tools' placeholders.

5. Remove directives and target labels. Keep paired comments around nonempty
   partials. Check the source marker and list selected includes in order,
   even empty ones. Verify the result in its native format.
--- END INSTRUCTIONS ---

{% parent [title] Use the action directory name in a catalog and the public action name in a standalone repository. %}
{% parent [artwork] Use icon.svg beside the README. Center a recognizable mark
on a flat circle with transparent space around it. Skip text, gradients and
shadows. Retain artwork sources and applicable notices in the license.
Choose colors by the action's primary job from [Tanaab's palette](https://github.com/tanaabased/theme/blob/main/styles/colors.json).

| Role        | Use for                           | Base      | Circle    | Glyph     |
| ----------- | --------------------------------- | --------- | --------- | --------- |
| Setup       | Runtime and tool installation     | `#00c88a` | `#cff3e7` | `#008f64` |
| Preparation | Packaging and release preparation | `#db2777` | `#f2d9e4` | `#9c1c55` |
| Testing     | Tests and validation              | `#c7a0ff` | `#eeecfa` | `#6f42c1` |
| Publishing  | Release delivery                  | `#5ab0ff` | `#ddeffa` | `#0069b8` |

Use the circle and glyph colors from the same row. %}
{% parent [status-badges] Pair the action's release badge or the catalog's stable release badge with the action's own PR test badge when available. Link the test badge to its PR runs. %}
{% parent [interface-badges] Show OS badges for tested runner versions. Verify each against the runner matrix and link to that workflow. Omit unverified badges. %}
{% parent [overview] Omit. %}
{% parent [documentation] Omit. %}
{% parent [quickstart] Omit. %}
{% parent [installation] Omit. %}
{% parent [contributors] Include only for a standalone action. Embedded actions share the catalog's contributor credit. %}
<!-- canon-partial: readme-action.md.mtpl.txt -->

{% if the caller needs context beyond the pitch before trying the action %}
{% fill a short introduction explaining how the action works. Link to an upstream tool if it explains behavior. Keep setup and details below. %}

{% endif %}
## Usage

{% fill a copyable YAML example using the action's actual uses path, supported ref and required inputs. Put checkout, permissions and credentials beside the example when needed. Use safe placeholders for secrets. Explain the expected result, side effects, effective defaults and any important precedence rules. Keep the full input and output contract in this README. Check every row against the metadata, implementation and tested callers. Use descriptive H3s below the relevant table for longer explanations of inputs or the environment available to later steps. %}
{% if the action has inputs and uses the full table. Use this by default and whenever any input is required %}

## Inputs

| Input | Required | {% fill Default or Effective default when the runtime resolves defaults from several sources %} | Description |
| --- | --- | --- | --- |
{% fill one row per input. Use exact IDs in backticks, Yes or No, literal or effective defaults and a dash for none. Explain conditional requirements, accepted values and effects, including dry runs. Escape pipes. %}
{% endif %}
{% if the action has inputs, all inputs are optional and the action uses the compact table instead of the full table %}

## Inputs

| Input | Default | Description |
| --- | --- | --- |
{% fill one row per input. Use exact IDs in backticks, literal or effective defaults and a dash for none. Explain accepted values and effects, including dry runs. Escape pipes. %}
{% endif %}
{% if the action declares outputs %}

## Outputs

{% fill explain any shared availability conditions once before the table, followed by a blank line. Omit when each output stands alone. %}
| Output | Description |
| --- | --- |
{% fill cover every declared output by exact ID in backticks. Explain the value, format and when it is available. Group related IDs only when the explanation is unambiguous. Escape pipes. %}
{% endif %}
{% if the action provides commands for later steps in the job %}

## CLI commands

{% fill explain when the commands become available and what context they require. Use a heading per command with its invocation or link to the action's own CLI reference for details. %}
{% endif %}
{% if another example demonstrates a distinct use %}

## Examples

{% fill one or more distinct caller examples. Use descriptive H3s for multiple cases. Show relevant outputs in later steps where useful. Keep each standalone example in one action’s examples/ directory and link to it from other actions. %}
{% endif %}
{% if the action has additional caller-facing caveats %}

## Notes

{% fill short bullets covering operational limits or recovery. Keep blocking prerequisites in Usage and omit maintainer procedures. %}
{% endif %}

<!-- /canon-partial -->
