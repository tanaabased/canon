<!-- model-template-partial: readme-standard.md.mtpl.txt -->

{% if there is no quickstart or usage shows a distinct everyday task %}
## Usage

{% fill a runnable, language-tagged example from a public entrypoint and its expected result. Link to installation if needed and name any additional prerequisites. %}
{% endif %}
{% if the README owns the command reference %}

## CLI

{% fill supported commands, options, defaults and examples from current help. Show how to check the result. %}
{% endif %}
{% if the README owns configuration details %}

## Configuration

{% fill the common choices, defaults and precedence from the current schema. Show a minimal working example. %}
{% endif %}
{% if the README owns a short public API reference %}

## API

{% fill the public signatures, parameters, return values and errors verified against exports and source documentation. Preserve generated sections and their generation markers. %}
{% endif %}
{% if the README owns additional advanced tasks %}

## Advanced

{% fill secondary workflows with concrete task headings, prerequisites and expected results. Keep long independent procedures in their own destinations. %}
{% endif %}

<!-- /model-template-partial -->
