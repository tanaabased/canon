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

<!-- canon-partial: readme-companion-config.md.mtpl.txt -->

## Discovery

{% fill where the product reads this configuration, the file format or interface and the search order. Explain merging, overrides and when changes take effect using the loader and schema. %}

## {% fill Configuration for a single source or the first filename in backticks when several files share this reference %}

{% if a large schema needs field groups %}
### {% fill the first group or object name, using backticks for a literal key %}
{% endif %}

{% if the table includes environment mappings %}
| Field | Type | Required | Default | Environment variable | Description |
| --- | --- | --- | --- | --- | --- |
{% endif %}
{% if the table has no environment mappings %}
| Field | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
{% endif %}
{% fill one row per locally documented setting from the schema, defaults and loader. Use exact key paths. For settings owned elsewhere, use the direct contents link. Keep a row linking to that same source only if it adds a useful comparison. Include accepted values or link to their details. Distinguish environment overrides from arbitrary variable references in a value. %}
{% if settings need explanation beyond the table %}

{% fill immediately below each relevant table, explain only consequential details such as interactions, precedence, constraints or reload behavior. Use a short paragraph for shared caveats. Give a complex field its own linked heading one level below the table's section, using the key in backticks. Show nested fields with the same column order when useful. %}
{% endif %}

{% fill a minimal working example in a fence tagged with the actual format, such as yaml, json or js. Show related values together, explain their effect and use safe sample values. Only add comments the format permits. %}
{% if a large schema needs field groups %}

{% fill repeat the H3, table, relevant details and working example for each remaining local group. Decide which header applies to each table independently. %}
{% endif %}
{% if this reference covers more configuration sources %}

{% fill repeat the H2 filename, field tables, applicable details and example for each remaining source. Cross-link related keys instead of duplicating them. %}
{% endif %}

<!-- /canon-partial -->
