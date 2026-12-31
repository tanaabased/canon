<!--
model-template: readme.md.mtpl.txt
model-template-partials: {% fill a YAML list of the selected include paths in order, or [] if none %}
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">{% fill [title] the HTML-escaped project or component name %}</h1>

{% if artwork suitable for the selected layout is available %}
<p align="center">
  {% fill [artwork] an img with a relative src, descriptive alt text and width around 180. Use the component’s artwork or the repository’s shared design. Use picture for paired light and dark versions. %}
</p>

{% endif %}
<p align="center">
  {% fill [pitch] a one- or two-sentence HTML-escaped pitch. What problem brought the reader here, and what result makes it worth reading on? Lead with the strongest concrete outcome. Use a second sentence only when it explains why that matters or what makes the approach useful. %}
</p>

{% if at least one status badge is verified %}
<p align="center">
  {% fill [status-badges] linked status badge images in order. Follow the README guide for channel selection. Source EDGE from the channel tag itself. Omit it if only release dates are available. Use blue release values. Link STABLE to releases/latest, EDGE to releases and DEV to the development branch. Components inherit the project’s release badges. Name the project in the alt text. Use component channels only for independently released components in external projects. Choose behavioral checks and deployments separately. %}
</p>

{% endif %}
{% if at least one interface badge is verified %}
<p align="center">
  {% fill [interface-badges] linked interface badge images. Use uppercase labels with purple (#6f42c1) values in normal casing. Point each at specific installation, usage or compatibility instructions. Include only interfaces the reader can actually use. %}
</p>

{% endif %}
{% if a critical constraint affects the reader's decision to proceed %}
> [!IMPORTANT]
> {% fill the compatibility, permission or safety constraint and what the reader should do before starting %}

{% endif %}
{% if [overview] include by default %}
## Overview

{% fill a short explanation of what this is, who it helps, why they would choose it and what they can accomplish. List distinctive capabilities in short bullets. Link the action in each bullet to a specific example, setting or procedure when available. Avoid repeating the pitch. %}

{% endif %}
{% if [documentation] readers need navigation to find distinct tasks, companion documents or project resources %}
## Documentation

{% fill a short unordered list of linked section or document names. Put Installation first when applicable, with any platform links indented beneath it. Follow with the first task, frequent use, reference, help and project policies. Give Quickstart one link without children. Link to #security when that section is present. Keep the links to relevant support, contribution, changelog, release, license and policy documents here. Resolve local links from this README. For standalone bundles, link to the repository for files outside the bundle. %}

{% endif %}
{% if [quickstart] readers need a shared first run or a shorter introduction than Usage %}
## Quickstart

{% fill a single sequence without subheadings. Link to Installation if needed. Show a safe first command or prompt in a fenced block and tell readers what to expect. When useful, follow it with two or three copyable examples drawn from Overview. Put concise comments above the commands or prompts. %}

{% endif %}
{% if [installation] the README owns a single installation path that fits in one short code block %}
## Installation

{% fill required versions, permissions and the installation command in a commented shell block. Use the published package and supported host. Mention any activation needed before first use. If source setup is documented, link to CONTRIBUTING.md#install or the actual contributor section relative to this README. Keep the procedure there. %}

{% endif %}
{% if the README type is standard %}
{% include readme-standard.md.mtpl.txt %}
{% endif %}
{% if the README type is catalog %}
{% include readme-catalog.md.mtpl.txt %}
{% endif %}
{% if the README type is action %}
{% include readme-action.md.mtpl.txt %}
{% endif %}
{% if the README type is plugin %}
{% include readme-plugin.md.mtpl.txt %}
{% endif %}
{% if the README type is agent %}
{% include readme-agent.md.mtpl.txt %}
{% endif %}
{% if the README type is tool %}
{% include readme-tool.md.mtpl.txt %}
{% endif %}
{% if the README type is skill %}
{% include readme-skill.md.mtpl.txt %}
{% endif %}
{% if the README type is site %}
{% include readme-site.md.mtpl.txt %}
{% endif %}

{% if this is the repository root README and the repository contains a SECURITY.md, including one added with this README %}
## Security

[Report a vulnerability privately]({% fill the relative path to the existing .github/SECURITY.md, SECURITY.md or docs/SECURITY.md %}). Keep the details out of public issues and pull requests.

{% endif %}
{% if [contributors] include by default %}
## Contributors

<a href="https://github.com/{% fill the verified GitHub owner/repository %}/graphs/contributors">
  <img src="https://contrib.rocks/image?repo={% fill the same GitHub owner/repository %}" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
{% endif %}
