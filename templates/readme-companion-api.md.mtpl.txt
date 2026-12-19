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

<!-- canon-partial: readme-companion-api.md.mtpl.txt -->

## Usage

{% fill a minimal import and call through a public entrypoint and the expected result. For generated sections use this partial as a coverage reference only and follow the repository's generator. %}
{% if readers need to locate several exports %}

## Index

{% fill links to public exports grouped by module or kind using the published package entrypoints %}
{% endif %}

## {% fill the public module or export group, such as Functions or Types %}

### `{% fill the first public export name %}`

{% fill its purpose and public signature. Describe applicable parameters, types, defaults, return values, errors and side effects from the public declarations and documentation. Include an example where behavior needs explanation. Exclude private symbols. %}
{% if the API has additional public exports %}

{% fill the remaining public entries in the same format. Preserve the generator's headings, anchors and grouping for generated material. %}
{% endif %}

<!-- /canon-partial -->
