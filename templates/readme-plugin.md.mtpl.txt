<!-- model-template-partial: readme-plugin.md.mtpl.txt -->

{% if there is no quickstart or usage shows a distinct everyday task %}
## Usage

{% fill a link to installation when needed, one working invocation through the host and its observable result. Link to the relevant commands or extensions when the plugin provides several. %}
{% endif %}
{% if the plugin exposes user settings %}

## Configuration

{% fill a minimal configuration and the defaults that affect the first run, verified against the host schema. Link to the full reference when available. %}
{% endif %}
{% if disabling or removing the plugin needs special handling %}

## Removal

{% fill how to disable or uninstall it safely and which settings or data remain %}
{% endif %}

<!-- /model-template-partial -->
