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

# Build a VitePress site

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A documentation site gives readers several ways into the same material. A marketing site might need only a landing page. Set up the smallest site that serves its audience and keep existing links working as content moves.

## Before you start

Check the build command, its working directory and any existing `.vitepress/` directory. A package at the repository root can build a site in `docs/`. The Markdown source is the site root unless [`srcDir`](https://vitepress.dev/reference/site-config#srcdir) selects a directory under it. Resolve public routes with the site's base path, locales, exclusions, dynamic pages and rewrites.

Reuse the project's package manager and installed tools. For Bun projects, select missing [setup files](#inventory) first. Run only the applicable commands.

```sh
# should install missing system tools from the repository root
brew bundle install --file=./Brewfile --no-upgrade

# should restore the committed dependencies from the lockfile root
bun install --frozen-lockfile --ignore-scripts

# should add VITEPRESS to a new site package
bun add --dev vitepress@1 vue@3

# should install TANAAB THEME for a new TANAAB site
bun add --dev @tanaab/theme

# should add MARKDOWN export when the site has no existing exporter
bun add --dev vitepress-plugin-llms

# should support SCSS when the theme uses it
bun add --dev sass
```

If the registry confirms `@tanaab/theme` is still unpublished, use `bun add --dev @tanaabased/theme` instead. Resolve network or authentication errors before switching packages. Use the installed name consistently in the theme entry, `/config` import and `ssr.noExternal`.

## Steps

1. Confirm the audience, site root and publication URL. Keep an established site in place. Default to `docs/` for project documentation or the repository root for a dedicated site. For a migration, [map the move](#move-repository-documentation) before changing files.
2. Choose the [theme](#themes). For a new site, use the [config template](../templates/vitepress-config.mjs.mtpl.txt) at `.vitepress/config.mjs` under the site root. Reuse existing config files and imports. Set the public base path for subdirectory deployments.
3. For a custom theme, use the [theme entry template](../templates/vitepress-theme-index.js.mtpl.txt) at `.vitepress/theme/index.js`. The stock theme needs no entry file unless you [extend it locally](#register-a-site-component). Preserve existing registrations.
4. Create `index.md` in the Markdown source if missing. Give readers one useful starting point. For documentation, link to a first task and configure [Markdown exports](#markdown-for-agents). For marketing, follow the campaign's intended next action. Enable collections only when you have entries and an index to serve them.
5. Use the owning package's existing commands or add scripts for development, build and preview. Check the [supporting files](#inventory) and [verify the production build](#verification).

### Move repository documentation

Start with a map of existing files and headings, proposed destinations, incoming links and what stays in the repository. Include generated sources and public URLs. Keep a short companion when it already answers the question in one place. A collection of tasks with different entry points or a reference shared across several guides can justify a site.

- Keep the product pitch, first useful task and links to the published documentation in the README. Preserve the README's existing layout unless its main purpose changes.
- Publish contributor guides from `contributing/` under the site’s Markdown source directory. For a move, update the links in `CONTRIBUTING.md` and `AGENTS.md` at the owning scope. Check guide links on GitHub and in the site build.
- Move each selected procedure or reference to one maintained source. For generated API pages, change the generator or its inputs. Link to runnable examples where they already live.
- Keep essential warnings on the page. Link to a [worked example](../standards/documentation.md#examples) for a narrow case with separate setup or more than one short bullet. Check that readers can reach the example from the published site.
- Reuse existing routes where possible. For renamed paths, update local links and preserve public entry points through supported redirects or short pointers. Check old heading links separately.
- Keep working repository instructions available until the replacement is reachable for the same readers. Switch public links and retire superseded text only within the agreed migration. A preview should identify unresolved destinations and show the proposed moves.

## Inventory

Use the package that owns the site build unless a different directory is specified. For example, a root package that builds `docs/` owns the setup at the root. Reuse inherited settings. Skip optional files when the corresponding feature is unused.

| Destination          | Template                                                       | When needed                                                                         | Ownership |
| -------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | At the repository root when Bun setup reads it.                                     | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | When local caches or build output would otherwise be tracked.                       | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | At the repository root when Node setup reads it.                                    | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for core and project-specific system tools.         | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | For site-owned linting. Use `lintkit` for ESLint 10.                                | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | Required in the package that declares site dependencies and commands.               | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | When the site owns its Prettier settings. Preserve local overrides after `lintkit`. | `starter` |

## Rules

### Themes

- Keep the existing theme and its public imports. For new Tanaab sites, start with [Tanaab Theme](https://github.com/tanaabased/theme). Use [Default Plus](https://github.com/lando/vitepress-theme-default-plus) for sites that need its extensions without Tanaab branding. For other themes, check the installed version's entrypoint, config helper, assets and peer dependencies.
- Prefer VitePress 1 and SCSS for new Tanaab sites. Register site-specific components in the local theme’s `enhanceApp` hook with `app.component(name, component)`. Keep site-specific style overrides local. Propose reusable changes to the shared theme separately.
- Check the effective configuration. Tanaab Theme can disable the navbar and collections by default. Enable the features needed for the selected layout and check their routes. Keep detailed page and navigation decisions with the content.
- For new and migrated pages, use Markdown, supported containers and existing components. Keep raw HTML and custom styling out of rendered page content.
- Preserve existing public URLs and intentional direct links. Keep preview-only pages and private sources out of public builds and exports.

### Publication

- Confirm the public URL, repository and social accounts. Ask for missing publication details. Use the public URL for feeds, canonical links, sitemap and Markdown exports. For a subpath, check that the built URLs contain it exactly once.
- For documentation, lead with a useful task and its sidebar. For marketing, lead with one action and link to the documentation. Omit empty menus and unused collections.
- On Tanaab sites that share reporting, use the existing Google Analytics stream only on production deployments. Keep analytics off locally and in previews. Preserve an existing integration and avoid loading a second tag.

### Markdown for agents

Generate Markdown from the same source as the HTML for every public page on a documentation site. List those pages in `llms.txt`, including the home page, blog posts and team page when present. Reuse any exporter the theme or site already provides. Otherwise, import `llmstxt` from [`vitepress-plugin-llms`](https://github.com/okineadev/vitepress-plugin-llms#usage) and add `llmstxt({ baseUrl, excludeIndexPage: false, excludeBlog: false, excludeTeam: false })` to `vite.plugins`. Set `baseUrl` to the full public site URL.

Keep the default HTML stripping. Compare a component page with its export. If instructions or links disappear, restore them in the Markdown source. Leave the generated files alone.

## Examples

### A project site

With `.vitepress/config.mjs` under `docs/` and `srcDir: 'src'`, the home page is `docs/src/index.md` and contributor guides live in `docs/src/contributing/`. In the root package, use these scripts alongside any existing build.

```json
{
  "scripts": {
    "dev:docs": "vitepress dev docs",
    "build:docs": "vitepress build docs",
    "preview:docs": "vitepress preview docs"
  }
}
```

### Register a site component

To make `ReleaseNote` available on every page of one site, replace the theme re-export in `.vitepress/theme/index.js` with the following. For the stock theme, import the base from `vitepress/theme`. If the site already extends a theme, add only the registration to its existing hook.

```js
import BaseTheme from '@tanaab/theme';
import ReleaseNote from './ReleaseNote.vue';

export default {
  extends: BaseTheme,
  enhanceApp({ app }) {
    app.component('ReleaseNote', ReleaseNote);
  },
};
```

Use `<ReleaseNote />` on a page without importing it. Check that both the note and an inherited component render after a full reload.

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

- Start at the home page or relevant index. Follow the intended path to each changed destination. For deliberate direct links, start at the supplied URL. Reload the deep link and check links, fragments and assets under the configured base path.
- For documentation sites, open `llms.txt` under the site’s base path. Check the resolved base URL and follow links to the home page and a representative task. Check a blog post, the team page and an interactive example when present. Expect [readable Markdown](#markdown-for-agents) without running Vue. Check all generated files for unpublished content.
- Check the built canonical URL, social metadata and links. Confirm preview HTML loads no production analytics.
- Check changed layouts on a narrow screen and navigate interactive examples by keyboard. Run the project's Vue tests for changed component behavior.
- For migrations, follow links from the README and old entry points. Confirm examples still work, including relative paths and downloads. Check published destinations separately from local previews. Report any unavailable checks.

### Build failures

- If Default Plus fails in `tags.data.js`, build from the project’s `git` checkout with at least one commit. For a separate site, set `gitRoot` to the project checkout. A release tag is optional.
- If server rendering fails because `js-yaml` has no default export, check the installed Default Plus version. For an affected release, add `'js-yaml'` to the existing `vite.ssr.noExternal` list and rebuild. Remove the workaround once the build passes without it.

## Related material

- To write pages, organize navigation and preserve essential content in Markdown exports, see [Write VitePress documentation](https://github.com/tanaabased/canon/blob/main/guides/docs-vitepress.md#markdown-for-agents).
- To share layouts and defaults across sites, see [Build a VitePress theme](https://github.com/tanaabased/canon/blob/main/guides/code-vitepress-theme.md).
- To update the repository entry point after a migration, see [Write a README](https://github.com/tanaabased/canon/blob/main/guides/docs-readme.md).
- To check the site build on pull requests, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
