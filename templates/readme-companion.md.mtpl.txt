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

<!--
canon-template: readme-companion.md.mtpl.txt
canon-partials: {% fill a YAML list of the selected include paths in order, or [] if none %}
-->

# {% fill a short title naming this task or reference. Distinguish multiple commands or configuration sources by name. %}

{% fill who needs this page and what it helps them do. Link closely related tasks only where readers need to switch documents. %}

[Back to the README]({% fill the relative path to the owning README from the final document, normally ../README.md or ./README.md for an existing sibling %})
{% if this is a CLI reference, a configuration reference with multiple sections or delegated keys, or another long guide without its own index %}

{% fill one unordered table of contents in final section order. For a CLI use Usage, Commands, Global options and Environment where applicable. Indent full commands or configuration keys one level under the actual section or filename. Keep peers at the same depth. Use backticks and one link per line. Only combine names that share a destination. Link delegated entries directly to the owning section alongside local entries. Omit invented groups and secondary links. %}
{% endif %}
{% if a non-CLI task has shared prerequisites beyond the README %}

## Requirements

{% fill common runtime, platform, permission or environment requirements. Put target-specific requirements beside the relevant procedure. %}
{% endif %}

{% if the companion type is install %}
{% include readme-companion-install.md.mtpl.txt %}
{% endif %}
{% if the companion type is cli %}
{% include readme-companion-cli.md.mtpl.txt %}
{% endif %}
{% if the companion type is config %}
{% include readme-companion-config.md.mtpl.txt %}
{% endif %}
{% if the companion type is api %}
{% include readme-companion-api.md.mtpl.txt %}
{% endif %}
{% if the companion type is standard %}
{% include readme-companion-standard.md.mtpl.txt %}
{% endif %}
{% if the reader needs a separate check shared across the procedures %}

## Verification

{% fill a safe check and the observable result. Link to the README quickstart when it already demonstrates success. %}
{% endif %}
{% if the task has known failures that readers can resolve and troubleshooting is not the main task %}

## Troubleshooting

{% fill symptoms, causes and safe recovery steps supported by tests or operational documentation. Explain any risk of repeating a write. %}
{% endif %}
