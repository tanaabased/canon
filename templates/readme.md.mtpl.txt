--- BEGIN INSTRUCTIONS ---
1. Copy only the body after END INSTRUCTIONS. Skip leading blank lines.
   Use the requested destination or strip the final `.mtpl.txt` from the name.
   For a partial, work in the including template. For updates, work on
   a copy and preserve local edits.

2. If there are no directives, you're done. Otherwise, look for these:

   - `include` inserts a partial from a path relative to this template.
   - `parent` overrides a named choice in the main template.
   - `if` and `endif` surround text to keep when the condition holds.
   - `fill` tells you what value to put in its place.

3. Choose the includes first. Read only those partials at the same revision.
   Use only the body after each partial's END INSTRUCTIONS. Apply its
   parent instructions, even above the include, then insert the remaining
   body. Stop on missing, invalid, nested or conflicting includes or
   unclear targets.

4. Resolve conditions consistently, then replace each entire fill. Ask for
   missing values. Keep fixed text, examples and other tools' placeholders.

5. Remove directives and target labels. Keep paired comments around nonempty
   partials. Check the source marker and list selected includes in order,
   even empty ones. Verify the result in its native format.
--- END INSTRUCTIONS ---

<!--
canon-template: readme.md.mtpl.txt
canon-partials: {% fill a YAML list of the selected include paths in order, or [] if none %}
-->

<h1 align="center">{% fill [title] the HTML-escaped project or component name %}</h1>

<p align="center">
  {% fill [artwork] an img with a relative src, descriptive alt text and width around 180. Use the component’s artwork or the repository’s shared design. Use picture for paired light and dark versions. If artwork is missing, create it in the project’s style before linking it. %}
</p>

<p align="center">
  {% fill [pitch] a one- or two-sentence HTML-escaped pitch. What problem brought the reader here, and what result makes it worth reading on? Lead with the strongest concrete outcome. Use a second sentence only when it explains why that matters or what makes the approach useful. %}
</p>

<p align="center">
  {% fill [status-badges] linked status badge images in order. Follow the README guide for channel selection. Use blue release values. Link STABLE to releases/latest, EDGE to releases and DEV to the development branch. For a component released with its parent, reuse the parent's release badges and name the parent in the alt text. Use component-specific releases when available. Choose behavioral checks and deployments separately. %}
</p>

<p align="center">
  {% fill [interface-badges] linked interface badge images. Use uppercase labels with purple (#6f42c1) values in normal casing. Point each at specific installation, usage or compatibility instructions. Include only interfaces the reader can actually use. %}
</p>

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

{% fill a short unordered list of linked section or document names. Put Installation first when applicable, with any platform links indented beneath it. Follow with the first task, frequent use, reference, help and project policies. Give Quickstart one link without children. Keep the links to relevant support, contribution, changelog, release, license and policy documents here. Resolve local links from this README. For standalone bundles, link to the repository for files outside the bundle. %}

{% endif %}
{% if [quickstart] readers need a shared first run or a shorter introduction than Usage %}
## Quickstart

{% fill a single sequence without subheadings. Link to Installation if needed. Show a safe first command or prompt in a fenced block and tell readers what to expect. When useful, follow it with two or three copyable examples drawn from Overview. Put concise comments above the commands or prompts. %}

{% endif %}
{% if [installation] the README owns a single installation path that fits in one short code block %}
## Installation

{% fill required versions, permissions and the installation command in a commented shell block. Use the published package and supported host. Mention any activation needed before first use. %}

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

{% if [contributors] include by default %}
## Contributors

<a href="https://github.com/{% fill the verified GitHub owner/repository %}/graphs/contributors">
  <img src="https://contrib.rocks/image?repo={% fill the same GitHub owner/repository %}" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
{% endif %}
