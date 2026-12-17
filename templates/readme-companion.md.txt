# {% fill the subject of the requested topical guide or Advanced for mixed secondary tasks %}

{% fill who needs this guide and what they can accomplish after the README's main path %}

[Back to the README](../README.md)
{% if the topic has additional prerequisites %}

## Requirements

{% fill only the platform, permission and environment requirements specific to this task. Link to shared setup in the README. %}
{% endif %}
{% if the companion owns a detailed reference %}

## {% fill a descriptive reference title for the configuration, CLI options or installed components %}

{% fill a table or list derived from current help, schemas or defaults. Explain precedence and relationships that affect the reader’s choices. %}
{% endif %}
{% if the companion covers distinct workflows %}

{% fill task-specific H2 sections for the requested procedures with runnable examples and expected results from the project %}
{% endif %}
{% if the reader needs a separate way to confirm success %}

## Verification

{% fill diagnostic commands and the signals to look for in health checks or logs, based on the supported interface %}
{% endif %}
{% if the task has known failures that readers can resolve %}

## Troubleshooting

{% fill symptoms, causes and safe recovery steps supported by the project’s tests or operational guidance %}
{% endif %}
