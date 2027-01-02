<!--
model-template: readme-companion.md.mtpl.txt
model-template-partials: {% fill a YAML list of the selected include paths in order, or [] if none %}
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# {% fill a short title naming this task or reference. Distinguish multiple commands or configuration sources by name. %}

{% fill who needs this page and what it helps them do. Link closely related tasks only where readers need to switch documents. %}

[Back to the README]({% fill the relative path to the owning README from the final document, normally ../README.md or ./README.md for an existing sibling %})
{% if this is a hand-written CLI reference, a configuration reference with multiple sections or delegated keys, or another long guide without its own index %}

{% fill one unordered table of contents in final section order. For a CLI use Usage, Commands, Global options and Environment where applicable. Indent full commands or configuration keys one level under the actual section or filename. Keep peers at the same depth. Use backticks and one link per line. Only combine names that share a destination. Link delegated entries directly to the owning section alongside local entries. Omit invented groups and secondary links. %}
{% endif %}
{% if a non-CLI task has shared prerequisites beyond the README %}

## Requirements

{% fill common runtime, platform, permission or environment requirements. Put target-specific requirements beside the relevant procedure. %}
{% endif %}

{% if the companion type is install %}
{% include readme-companion-install.md.mtpl.txt %}
{% endif %}
{% if the companion type is cli and no reference generator exists %}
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
