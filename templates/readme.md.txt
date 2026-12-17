<h1 align="center">{% fill the published project name from the repository, escaped for HTML %}</h1>

{% if the project has a usable image %}
<p align="center">
  {% fill the project image with a repository-relative src, descriptive alt text and width 180. Use picture for separate dark and light assets. %}
</p>

{% endif %}
<p align="center">
  {% fill one HTML-escaped sentence naming the reader and what the product does for them, based on its primary entrypoint %}
</p>

{% if release, behavioral test or deployment status is available %}
<p align="center">
  {% fill linked badge images in README guide status order using verified release, workflow and deployment URLs with descriptive alt text %}
</p>

{% endif %}
{% if the product has distinct interfaces or compatibility limits worth highlighting %}
<p align="center">
  {% fill linked interface badges using the supported hosts and usage destinations from the project %}
</p>

{% endif %}
{% if the reader needs a warning or prerequisite before trying the product %}
> {% fill the relevant compatibility, permission or safety constraint from the supported environment %}

{% endif %}
{% if a supported first run can be shown separately from usage %}
## Quickstart

{% fill the shortest supported install and first run from the published package or installation instructions, in a language-tagged fence, followed by the expected result %}

{% endif %}
{% if a separate installation or setup procedure is needed %}
## Installation

{% fill the supported setup steps, including runtime versions, platforms and required credentials from the project %}

{% endif %}
## Usage

{% fill the primary workflow and its observable result. Use a runnable example from tests or the released interface. For a GitHub Action show a fenced YAML step using the published ref and required inputs. Include a second example only for a distinct use case. %}
{% if the GitHub Action declares inputs %}

## Inputs

| Name | Purpose | Required | Default | Example |
| --- | --- | --- | --- | --- |
{% fill one Markdown table row per metadata input, matching the header. Escape pipes in values. %}
{% endif %}
{% if the GitHub Action declares outputs %}

## Outputs

| Name | Meaning | Example |
| --- | --- | --- |
{% fill one Markdown table row per declared output using actual runtime values. Escape pipes in values. %}
{% endif %}
{% if the action has permissions, trigger, checkout or runner constraints %}

## Caveats

{% fill the action's requirements and effects from its metadata and smoke workflow. Keep critical prerequisites visible before use. %}
{% endif %}
{% if the project exposes user configuration %}

## Configuration

{% fill common choices and defaults from the current schema or help. Link to any companion reference at the choice it explains. %}
{% endif %}
{% if less common tasks need a separate explanation or companion %}

## Advanced

{% fill concise secondary instructions for a full README or contextual links to the companion files for longer procedures %}
{% endif %}
{% if the project has a documentation site %}

## Documentation

{% fill a short set of task-specific links to live site pages for the relevant audiences %}
{% endif %}
{% if contributors need local commands here %}

## Development

{% fill supported development, test and build commands from the repository. Distinguish local checks from release-only tasks. %}
{% endif %}
{% if support, changelog, releases, maintainers or policy destinations exist %}

{% fill short headings and labeled links to the actual destinations readers need, using repository files and published URLs %}
{% endif %}
{% if the project credits contributors here %}

## Contributors

<a href="https://github.com/{% fill the verified GitHub owner/repository %}/graphs/contributors">
  <img src="https://contrib.rocks/image?repo={% fill the same GitHub owner/repository %}" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
{% endif %}
