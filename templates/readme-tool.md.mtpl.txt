{% parent [quickstart] Omit. Show the first call in Usage. %}
<!-- model-template-partial: readme-tool.md.mtpl.txt -->

## Requirements

{% fill the runtime, access and configuration required to enable this tool. Link to shared host setup where appropriate. %}

## Usage

{% fill a safe invocation with required arguments and expected output or side effects from the tool contract. Use separate H3s when CLI and agent calls differ. %}
{% if the tool accepts options or configuration %}

## Options

{% fill the supported settings, defaults, precedence and restrictions from the schema or command help. Link to a separate reference for a large surface. %}
{% endif %}
{% if readers can recover from common failures %}

## Troubleshooting

{% fill how to recognize and recover from documented failures, including when retrying might repeat a write %}
{% endif %}

<!-- /model-template-partial -->
