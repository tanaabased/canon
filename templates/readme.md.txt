<h1 align="center">{% fill the published name of this project or component, escaped for HTML. For a skill, match its display name. %}</h1>

<p align="center">
  {% fill an img with a relative src, descriptive alt text and width around 180. Use the component's own artwork or the repository's shared design. For a skill use the local icon_large path in agents/openai.yaml. Use picture for paired light and dark versions. If artwork is missing, create it in the project's style before linking it. %}
</p>

<p align="center">
  {% fill one HTML-escaped sentence selling the main benefit to the intended reader. Use a concrete outcome the product supports. %}
</p>

<p align="center">
  {% fill linked status badge images in order. Follow the README guide for channel selection. Use blue release values. Link STABLE to releases/latest, EDGE to releases and DEV to the development branch. Match behavioral checks and production deployment badges to the corresponding runs or history. Use the component's own release stream where one exists. Use a shared release only if it ships this component and identify it in the alt text. %}
</p>

<p align="center">
  {% fill linked interface badge images. Use uppercase labels with purple (#6f42c1) values in normal casing, such as CODEX / plugin or GITHUB / Action. Point each at the specific installation, usage or compatibility instructions. Include only interfaces the reader can actually use. %}
</p>

{% if a critical constraint affects the reader's decision to proceed %}
> [!IMPORTANT]
> {% fill the compatibility, permission or safety constraint and what the reader should do before starting %}

{% endif %}
## Overview

{% fill a short explanation of what this is, who it helps, why they would choose it and what they can accomplish. List distinctive capabilities in short bullets. Link the action in each bullet to a specific example, setting or procedure when available. Avoid repeating the pitch. %}

## Documentation

{% fill a short unordered list of linked section or document names. Start with the first task, then frequent use, reference, help and project policies. Indent narrower topics below their parent. Give Quickstart one link without children. List Installation separately and group any platform links under it. Keep the links to relevant support, contribution, changelog, release, license and policy documents here. Resolve local links from this README. For standalone bundles, link to the repository for files outside the bundle. %}

{% if a standard, catalog or plugin README needs a shared first run or a shorter introduction than Usage %}
## Quickstart

{% fill a single sequence without subheadings. Link to Installation if needed. Show a safe first command or prompt in a fenced block and tell readers what to expect. When useful, follow it with two or three copyable examples drawn from Overview. Put concise comments above the commands or prompts. %}

{% endif %}
{% if the README owns a single installation path that fits in one short code block %}
## Installation

{% fill required versions, permissions and the installation command in a commented shell block. Use the published package and supported host. Mention any activation needed before first use. %}

{% endif %}
{% if the README type is standard %}
{% include readme-standard.md.txt %}
{% endif %}
{% if the README type is catalog %}
{% include readme-catalog.md.txt %}
{% endif %}
{% if the README type is action %}
{% include readme-action.md.txt %}
{% endif %}
{% if the README type is plugin %}
{% include readme-plugin.md.txt %}
{% endif %}
{% if the README type is agent %}
{% include readme-agent.md.txt %}
{% endif %}
{% if the README type is tool %}
{% include readme-tool.md.txt %}
{% endif %}
{% if the README type is skill %}
{% include readme-skill.md.txt %}
{% endif %}
{% if the README type is site %}
{% include readme-site.md.txt %}
{% endif %}

## Contributors

<a href="https://github.com/{% fill the verified GitHub owner/repository %}/graphs/contributors">
  <img src="https://contrib.rocks/image?repo={% fill the same GitHub owner/repository %}" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
