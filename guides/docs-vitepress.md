---
standard: docs
owner: docs
tags: [docs, vitepress]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write VitePress documentation

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A working example helps only if readers can find it. Give them a clear path from a familiar starting point to something they can try.

## Before you start

Find the site's build command, VitePress root and Markdown source (`srcDir` if set). Check nearby pages, the active theme and how the site builds navigation. Use the project's package manager and locked dependencies. For a Bun project with a lockfile, run this from the lockfile root if dependencies are missing.

```sh
# should restore the site's dependencies
bun install --frozen-lockfile --ignore-scripts
```

## Steps

1. Name the reader's task or decision. Check the product, command help and existing pages for the answer. Fix the owning section first. Give a distinct task its own page when readers need to reach it independently.
2. Choose the route and [entry point](#navigation) together. Resolve paths from the Markdown source. Check the site's locales, base path, excluded files and rewrites.
3. For a new page, use the [page template](../templates/vitepress-page.md.mtpl.txt) at the selected `.md` path. Choose one [page type](#page-types). Keep working layouts and stable heading links on edits. Update generated pages through their source or generator.
4. Show the reader what to do and how to tell it worked. Put requirements and warnings before the steps that need them. Apply [presentation](#presentation) where it improves the explanation.
5. Connect the page to its entry point. Update affected links, fragments and assets, then [follow the route](#verification) in the built site.

### Page types

| Type      | Choose for                                                                                    |
| --------- | --------------------------------------------------------------------------------------------- |
| `regular` | A walkthrough, concept, collection entry or [component page](#component-pages).               |
| `install` | Supported installation paths, activation and a first successful run.                          |
| `cli`     | Commands, arguments and examples beyond what installed help already explains.                 |
| `config`  | Settings, defaults, precedence and working examples.                                          |
| `api`     | Handwritten API references. Use the structure only to check coverage of generated references. |

## Rules

### Writing

- Lead with the result and the first useful example. Match the project's voice and use sentence case in published prose, including generated descriptions. Preserve exact identifiers, signatures and command spelling.
- Keep one maintained answer. Link to the relevant section when another page owns a detail. Move a narrow example with independent setup into a separate walkthrough.
- Give headings useful names in the page outline. Skip manual contents lists that repeat it. Keep front matter to the fields the layout, collection or reader needs.

### Presentation

- Start with Markdown. Use language-tagged fences, a warning for a consequential mistake, code groups for equivalent commands and details for optional output.
- Check the [Markdown and component reference](../references/docs-vitepress-markdown.md) against the active configuration, inherited themes and site registrations. Reuse a supported container or component when it communicates something better.
- Keep raw HTML, inline styles, style blocks and custom CSS out of rendered page content. HTML in a fenced example is fine. Keep widget implementation in Vue components. Limit page scripts to necessary example imports and bindings.
- If the available components and styles fall short, explain what readers are missing and ask whether to add the smallest useful improvement. Propose a local change for one site or a shared theme change for reuse across sites. Keep the page usable in Markdown while that decision is pending.

### Navigation

- Use a heading for part of the same task, a sidebar item for a separate page and a group when readers need to distinguish related tasks. A small site can start with links from its landing page.
- Start with one sidebar in reading order. Split it by route when readers working in one area repeatedly have to scan unrelated material. Several related routes can share a sidebar.
- Reserve the navbar for enduring destinations. Consider Getting Started, Guides, Reference and Contributing when they have content. Promote Installation, CLI or API when they justify a separate entry point. Leave marketing navigation to the site's audience and intended next action.
- Use the existing collection's metadata and index for growing sets of guides or posts. Link to the collection once. Preserve intentional direct links and avoid adding a page to every menu.
- Keep contributor guides under `contributing/` in the Markdown source. Link readers to the appropriate index or guide. Leave managed text to its owner.

### Markdown for agents

**Keep the page useful when every component disappears.** Put essential steps, warnings, examples and links in ordinary Markdown. A grid of cards can disappear with its labels and destinations. Link to the next task in the surrounding text.

With `vitepress-plugin-llms`, the build strips HTML by default. It can remove an entire Vue block without generating alternate text. Prefer one explanation for both audiences. Use the [export controls](#adapt-an-interactive-example) only when the outputs need different information.

### Component pages

Start **Usage** with a copyable example and expected result. Reuse an existing playground when interaction helps. If the site has none, offer [Component Playground](https://github.com/tanaabased/component-playground) as an optional enhancement. Check the installed version's exports and matching documentation before using an adapter or schema. Keep the working snippet if setup is unavailable or declined.

Document applicable props, slots, events and styling hooks after usage. Match names, defaults and supported values to the actual component. Use `html` for template fragments and `vue` for complete single-file examples.

## Examples

### Give readers a first result

For a site built from `docs/`, link to `./guide/preview.md` from `docs/index.md`. The new page might start like this.

````md
# Preview your site

Run this from the package that builds the site.

```sh
# should serve the local site and print its URL
bunx --no-install vitepress dev docs
```

Open the printed URL. Edit a heading in `docs/index.md` and watch the page refresh.

::: tip
Press `Ctrl+C` in the terminal to stop the server.
:::
````

### Adapt an interactive example

Keep shared instructions outside both blocks. For example, put the release command and its expected output in ordinary Markdown.

- Wrap browser-only directions in `<llm-exclude>` when they make no sense without the widget. For example, “Click the underlined version to open the channel picker.”
- Wrap a short text equivalent in `<llm-only>` when the widget alone conveys a result. For example, “The picker starts on `stable` and also accepts `edge`.”

Use matching closing tags and leave a blank line around block content. Both outputs are public. Never use these blocks to hide sensitive content.

### Grow a sidebar

When the command reference outgrows the guide sidebar, reuse the existing groups for related routes and give commands their own sidebar. In `themeConfig`, with both arrays already defined, use the following mapping.

```js
sidebar: {
  '/guide/': guideGroups,
  '/install/': guideGroups,
  '/cli/': commandGroups,
}
```

## Verification

Run the site's lint and production build from the owning package. Build imported packages first when required. For a Bun project with a docs build, use its script.

```sh
# should build the documentation and report broken links
bun run build:docs
```

Serve the production output with the project's preview command. For a site rooted at `docs/` without a preview script, run this from the package root.

```sh
# should serve the built documentation
bunx --no-install vitepress preview docs
```

- Follow the intended entry point to the changed page. For a deliberate direct link, open it directly. Reload the deep link and check affected links, anchors, assets and examples under the configured base path.
- Check changed layouts at narrow widths and interactions by keyboard. For a playground, try the controls and compare their defaults, the preview and the copied example with the actual component.
- Compare the built page with its Markdown export. Check that both explain the task, preserve essential links and examples and show the intended text for each audience. Watch for empty sections and stray markup outside code examples. Report a missing exporter as a site setup concern.
- For a navigation audit, trace routes in both directions across the selected area. Report missing destinations and unintended orphans. After requested repairs, repeat affected checks and identify anything you couldn't verify.

## Related material

- To move repository docs into a new site, see [Build a VitePress site](https://github.com/tanaabased/canon/blob/main/guides/docs-vitepress-site.md#move-repository-documentation).
- To build and test a component for an example, see [Build a Vue component](https://github.com/tanaabased/canon/blob/main/guides/code-vue-component.md).
- To share a new component or container across sites, see [Build a VitePress theme](https://github.com/tanaabased/canon/blob/main/guides/code-vitepress-theme.md).
- To keep a short reference alongside the README, see [Write a README](https://github.com/tanaabased/canon/blob/main/guides/docs-readme.md#choose-a-companion-type).
