---
standard: docs
owner: docs
tags: [docs, vitepress]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Build a VitePress site

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A page can build successfully and still be impossible to find. Give readers a path from a familiar starting point to a working example, then check that path on the built site.

## Before you start

Identify the reader's task, the site root passed to VitePress and the package that runs the build. Check the site's source directory, base path, rewrites, languages and navigation. Find a comparable page and inspect the active theme, local overrides, global components, Markdown containers and style tokens.

Reuse the project's package manager and installed tools. For Bun projects, select missing [setup files](#inventory) first. Run only the applicable commands.

```sh
# should install missing system tools from the repository root
brew bundle install --file=./Brewfile --no-upgrade

# should restore the committed dependencies from the lockfile root
bun install --frozen-lockfile --ignore-scripts

# should add VITEPRESS to a new site package
bun add --dev vitepress@1

# should add MARKDOWN export when the site has no existing exporter
bun add --dev vitepress-plugin-llms

# should support SCSS when the theme uses it
bun add --dev sass
```

## Steps

1. Decide what the reader needs to do. Update an existing page when it already owns the task. For a move from repository documentation, [map the existing material](#move-repository-documentation) first.
2. Choose the route and its entry point together. For a new site, start with an `index.md` in the selected site root and link to the first task from there. Follow the nearest page's front matter, heading structure and examples. Put prerequisites next to the steps that need them.
3. Use the site's Markdown and [theme components](#page-and-theme) to show the result. For a component reference, [start with a working example](#component-pages).
4. Add the page to the appropriate sidebar, navigation, collection or index. If no navigation exists, link from the nearest landing page. Update incoming links, assets and anchors affected by the move.
5. [Build the site and follow the reader's path](#verification). Check both the new page and the pages that lead to it.

### Move repository documentation

Start with a map of existing files and headings, proposed destinations, incoming links and what stays in the repository. Include generated sources and public URLs. Keep a short companion when it already answers the question in one place. A collection of tasks with different entry points or a reference shared across several guides can justify a site.

- Keep the product pitch, first useful task and links to the published documentation in the README. Preserve the README's existing layout unless its main purpose changes.
- Publish contributor guides from `contributing/` under the site’s Markdown source directory. For a move, update the links in `CONTRIBUTING.md` and `AGENTS.md` at the owning scope. Check guide links on GitHub and in the site build.
- Move each selected procedure or reference to one maintained source. For generated API pages, change the generator or its inputs. Link to runnable examples where they already live.
- Keep essential warnings on the page. Link to a [worked example](../standards/documentation.md#examples) for a narrow case with separate setup or more than one short bullet. Check that readers can reach the example from the published site.
- Reuse existing routes where possible. For renamed paths, update local links and preserve public entry points through supported redirects or short pointers. Check old heading links separately.
- Keep working repository instructions available until the replacement is reachable for the same readers. Switch public links and retire superseded text only within the agreed migration. A preview should identify unresolved destinations and show the proposed moves.

## Inventory

Use the package that owns the site build unless a different directory is specified. For example, a root package that builds `docs/` owns the setup at the root. Reuse inherited settings. A page edit alone needs no new setup files.

| Destination          | Template                                                       | When needed                                                                 | Ownership |
| -------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | At the repository root when Bun setup reads it.                             | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | When local caches or build output would otherwise be tracked.               | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | At the repository root when Node setup reads it.                            | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for core and project-specific system tools. | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | For site-owned linting. Select Vue only for actual Vue lint targets.        | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | Required in the package that declares site dependencies and commands.       | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | When the site owns its Prettier settings.                                   | `starter` |

## Rules

### Page and theme

- Prefer VitePress 1 and SCSS for new sites. Extend the existing theme locally. For a new Tanaab site, start with [Tanaab Theme](https://github.com/tanaabased/theme). For other sites, consider [Default Plus](https://github.com/lando/vitepress-theme-default-plus). Preserve an established project theme.
- Use language tags on fenced code blocks so VitePress can highlight them with Shiki. Reuse the site’s syntax theme in interactive examples.
- Check generated API descriptions against the [site’s writing style](../standards/documentation.md#style). Use sentence case in published prose and preserve the exact spelling of signatures, identifiers and code.
- Check the active theme, base theme, local registrations and existing pages for reusable components before adding page-specific code. Keep a one-off demo local only when removing the page would also remove the need for it.
- Use styled Markdown, semantic HTML and existing accessible components before adding wrappers or CSS. Keep one-off content with the page. Put repeated layouts, branded treatments and shared styles in the theme. Use existing tokens and keep overrides local.
- Configure plugins and register site-specific components in the site or local theme. When a change affects the defaults or public imports of a theme used by other sites, make it in the theme package and verify it from a consumer. Keep reusable interaction, keyboard behavior and accessibility in the component. Avoid defining widgets in Markdown or forking a theme to change one page.

### Markdown for agents

Publish `llms.txt` and a Markdown copy of each public documentation page from the same source as the HTML. Reuse any exporter the theme or site already provides. Otherwise, import `llmstxt` from [`vitepress-plugin-llms`](https://github.com/okineadev/vitepress-plugin-llms#usage) and add `llmstxt({ excludeIndexPage: false })` to `vite.plugins` in the VitePress configuration. The plugin skips the home page by default.

Keep essential instructions and code samples readable without running Vue. For example, show the usage snippet alongside an interactive playground.

### Component pages

After the title and introduction, put one representative playground under **Usage**. Use the site's existing playground and schema to show both a working interaction and the code that produces it. Link to the source when stable. Without a playground, show a working usage snippet and identify any reusable component the site needs.

Follow with props, slots, variables and other supported extension points as applicable. Use `html` for template fragments and `vue` for complete single-file components. Keep API details out of the introduction.

## Examples

### Add an installation page

For a site rooted at `docs/`, put the steps in `docs/guide/install.md`. With the default theme and no route rewrites, add the item to the existing Guide group in `docs/.vitepress/config.mjs`. Preserve the other entries.

```js
export default {
  themeConfig: {
    sidebar: [{ text: 'Guide', items: [{ text: 'Install', link: '/guide/install' }] }],
  },
};
```

### Move a CLI reference

For a site rooted at `docs/`, link to `docs/cli.md#options` from the repository README and to `./cli.md#options` from `docs/index.md`. VitePress builds the latter link for the site. Check the result against the actual base path and clean URL settings.

| Source                      | Destination                                                         | What stays                                                                       |
| --------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `README.md#quickstart`      | Keep in the README                                                  | A working command and a link to the command reference.                           |
| `docs/cli.md#options`       | Keep the file as a VitePress page at `/cli.html#options` by default | The existing heading and repository links. Add the page to the sidebar.          |
| `docs/advanced.md#profiles` | `docs/guide/profiles.md`                                            | A pointer for old links once the new page is published. Keep unrelated sections. |

## Verification

Run the project's lint and production build. Build any package imported by the site first. For a standalone Bun site with these scripts, run the following from its package directory.

```sh
# should check the site's sources
bun run lint

# should produce the deployable site
bun run build

# should serve the production output for navigation checks
bun run preview
```

For a new site in `docs/` without project scripts, use the installed VitePress CLI from the package root. Substitute `.` for a root site.

```sh
# should build the documentation
bunx --no-install vitepress build docs

# should serve the built site
bunx --no-install vitepress preview docs
```

If a package has a separate documentation build, use its script, such as `bun run build:docs`. In pull requests, reuse the existing site check. On Linux, prefer [vitepress-build-check](https://github.com/tanaabased/actions/tree/main/vitepress-build-check) when its preparation and build inputs fit. Keep setup, lint and required check names in the calling workflow.

- Start at the home page or relevant index. Reach the changed page without typing its URL. Reload the deep link and check links, fragments and assets under the configured base path.
- Open `llms.txt` under the site’s base path. Follow links to the home page and a page with an interactive example. Check that both return [readable Markdown](#markdown-for-agents) and the example makes sense without Vue. Check all generated files for unpublished content.
- Check changed layouts on a narrow screen and navigate interactive examples by keyboard. Run the project's Vue tests for changed component behavior.
- For migrations, follow links from the README and old entry points. Confirm examples still work, including relative paths and downloads. Check published destinations separately from local previews. Report any unavailable checks.
