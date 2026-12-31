<!-- model-template-partial: readme-companion-install.md.mtpl.txt -->

## {% fill the first supported target or a concrete installation task for a single target %}

{% fill when to choose this path, target-specific requirements and any permission or state changes to expect. Use the release package, manifest and tested installation workflow. %}

```sh
# {% fill a short lowercase description of the installation %}
{% fill the supported installation command with the published package name and required options. For a graphical installer replace this fence with numbered steps. %}
```

{% fill any activation or reload step and how to confirm success. Link to the project’s quickstart when appropriate. %}

{% if other installation targets are supported %}
{% fill one H2 per remaining target in the same order and format. Keep mutually exclusive alternatives separate. %}
{% endif %}
{% if version selection or upgrades need shared instructions %}

## Versions and upgrades

{% fill how to select supported versions and upgrade safely. Distinguish a package upgrade from reloading or synchronizing a local copy. %}
{% endif %}
{% if the project documents a source installation for contributors %}

## Install from source

{% fill a link directly to the source installation section in the contributor documentation. Keep the procedure there. %}
{% endif %}

<!-- /model-template-partial -->
