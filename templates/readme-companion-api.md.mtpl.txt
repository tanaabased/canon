<!-- model-template-partial: readme-companion-api.md.mtpl.txt -->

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

<!-- /model-template-partial -->
