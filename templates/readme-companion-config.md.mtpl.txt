<!-- model-template-partial: readme-companion-config.md.mtpl.txt -->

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
{% fill one row per locally documented setting from the schema, defaults and loader. Use exact key paths. For settings owned elsewhere, link directly to the owning reference from the contents or relevant section. Keep a row linking to that same source only if it adds a useful comparison. Include accepted values or link to their details. Distinguish environment overrides from arbitrary variable references in a value. %}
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

<!-- /model-template-partial -->
