---
standard: code
owner: code
tags: [code, frontend, vitepress]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Build a VitePress theme

**STANDARD:** [Coding](../standards/coding.md)

## Why

A theme lets several sites share a layout, components and visual defaults. Its own demo can work through relative imports even when the published package is missing a stylesheet or a public entrypoint. Check the theme through the imports a consuming site will use.

## Before you start

Identify the sites that will use the theme, their VitePress and Vue versions, and which defaults each site can override. Keep a single site's navigation, plugin setup and local overrides in the site. Extract a theme package when other sites need the same behavior or the theme has its own release cycle.

### Choose a base

Keep an established base unless a requirement calls for a change. Check the installed version's public exports, inherited layout, configuration helper, registrations and styles before adding your own.

| Starting point                                                                 | When to use it                                                                                 |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| [Tanaab Theme](https://github.com/tanaabased/theme)                            | The default for a new Tanaab subtheme. Inherit its components and branding.                    |
| [Default Plus](https://github.com/lando/vitepress-theme-default-plus)          | Developing Tanaab Theme itself or a theme that needs the extensions with its own branding.     |
| [VitePress default theme](https://vitepress.dev/guide/extending-default-theme) | A theme with a specific need to avoid the additional dependencies or behavior of either layer. |

For a new Tanaab subtheme, try `@tanaab/theme` first. If the registry confirms it is still unpublished, use `@tanaabased/theme` instead. Match the dependency, imports and server rendering settings to the installed name.

### Prepare the package

Reuse the project's tools and lockfile. For Bun projects, select missing [setup files](#inventory) and run only the applicable commands.

```sh
# should install missing system tools from the repository root
brew bundle install --file=./Brewfile --no-upgrade

# should restore the committed dependencies from the lockfile root
bun install --frozen-lockfile --ignore-scripts

# should add development hosts to a new VITEPRESS 1 theme package
bun add --dev vitepress@1 vue@3

# should compile SCSS when the theme uses it
bun add --dev sass
```

## Steps

1. List the public imports consumers need. Start with the theme entrypoint. Add a config helper, base theme, components or style tokens only when sites use them independently. Check existing imports before renaming or removing an export.
2. [Extend the existing theme](https://vitepress.dev/guide/extending-default-theme) for shared changes. Prefer a layout slot over replacing a whole layout. For a [custom layout](https://vitepress.dev/guide/custom-theme), render page content and retain the navigation and accessibility features readers rely on.
3. Register shared components through the theme's `enhanceApp` hook. Load common styles once. Keep component behavior with the component and expose stable names for Markdown authors.
4. If sites share build settings, export a separate configuration helper. Identify which settings replace defaults and which combine with them. Keep the site's title, URLs, navigation and content in the consumer.
5. Declare the public paths, dependencies and files in the theme package. Prepare any generated output. [Pack the theme and build a separate site](#verification) using only its public imports.

## Inventory

Destinations are relative to the selected theme package unless marked as repository root. Reuse inherited configuration. A demo site's own settings belong to that site.

| Destination          | Template                                                       | When needed                                                                            | Ownership |
| -------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | At the repository root when Bun setup reads it.                                        | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | When local caches or build output would otherwise be tracked.                          | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | At the repository root when Node setup reads it.                                       | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for core and project-specific system tools.            | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | For package-owned linting. Use `lintkit` for ESLint 10.                                | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | Required for a packaged theme. Include all public entrypoints.                         | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | When the package owns its Prettier settings. Preserve local overrides after `lintkit`. | `starter` |

## Rules

- Preserve the base theme's initialization exactly once. Use `extends` or explicitly call the base hook before local registration. Await asynchronous work. Keep browser-only operations out of server rendering.
- Keep the configuration import usable without loading browser styles or Vue files. Preserve explicit overrides, including `false` and empty lists. Test the intended order for merged settings such as `head`.
- Give authors a Markdown example for each new container or global component. Describe when it helps, what the site must enable and which defaults it inherits. Check the name against inherited registrations. Keep presentation in the theme so pages can use the feature without raw HTML or CSS.
- Scope shared styles and expose documented tokens. Keep the base theme usable without optional branded styles when a separate base entrypoint promises that behavior.
- Declare runtime dependencies where consumers resolve them. Document compatible host versions and any required style processor. Check that every exported path and its transitive assets ship with the package.

## Examples

### Extend a base theme

In a theme package's `index.js`, add a component without replacing the base layout. Include `Notice.vue` and `theme.scss` in the package alongside this file.

```js
import TanaabTheme from '@tanaab/theme';
import Notice from './Notice.vue';
import './theme.scss';

export default {
  extends: TanaabTheme,
  enhanceApp({ app }) {
    app.component('TeamNotice', Notice);
  },
};
```

Declare the installed base theme as a dependency. For a package named `theme-probe`, re-export its default from the consumer's `.vitepress/theme/index.js`. Use `<TeamNotice>Pack test</TeamNotice>` in Markdown. The package ships Vue and SCSS source, so install `sass` in the consuming site and include the package in its `.vitepress/config.mjs` for server rendering.

```js
export default {
  vite: { ssr: { noExternal: ['theme-probe', '@tanaab/theme'] } },
};
```

Use the inherited configuration helper when the site needs its Markdown extensions. Check an inherited `TMSBox`, the new `TeamNotice` and an enabled navigation link in the built site. If every site needs the same setting, include it in the theme's configuration helper.

### Consume Tanaab Theme

Test the base theme independently if the subtheme fails. Tanaab Theme exposes its configuration separately from its layout and components. This example uses the fallback package `@tanaabased/theme@0.5.0` with VitePress `1.6.3` in a separate test site.

In `.vitepress/theme/index.js`, load the installed theme.

```js
export { default } from '@tanaabased/theme';
```

In `.vitepress/config.mjs`, supply an absolute URL for the inherited feeds. The package imports SCSS, so let Vite process it during server rendering. Use the consuming site's own URL.

```js
import { defineConfig } from '@tanaabased/theme/config';

export default defineConfig({
  title: 'Pilot',
  baseUrl: 'https://docs.example.org/',
  themeConfig: { siteTitle: 'Pilot' },
  vite: { ssr: { noExternal: ['@tanaabased/theme'] } },
});
```

In `index.md`, exercise the global registration without importing the component directly.

```md
# Consumer

<TMSBox>Theme probe</TMSBox>
```

## Verification

Run the theme's lint, tests and required build steps. From the prepared package directory, pack the files consumers will receive. Stop on a failed command. Set `SITE` to the absolute path of a disposable consumer outside the theme checkout with the intended host versions and test pages.

```sh
# should pack the prepared theme without invoking release scripts
archive=$(npm pack --ignore-scripts --silent)

# should install the archive into the separate consumer
npm install --prefix "${SITE:?set the consumer directory}" --ignore-scripts --no-audit --no-fund "$PWD/$archive"

# should render the consumer using its installed VITEPRESS version
(cd "$SITE" && bunx --no-install vitepress build .)
```

- Confirm the consumer resolves the installed package without aliases into the checkout. Exercise each promised public import. Check the final build status, including feed and other post-build tasks.
- Inspect the generated HTML and CSS. For the Tanaab example, expect a `.tms-box` containing “Theme probe”, the site's title and feed URLs under the configured origin. An unresolved component tag or missing styles is a failure even if the build succeeds.
- Preview the built site. Check navigation, layout slots, keyboard interaction and browser console errors after a reload and a client-side route change. Verify inherited behavior and one consumer override. Record any checks you could not run.

## Related material

- To build a Vue component for the theme, see [Build a Vue component](https://github.com/tanaabased/canon/blob/main/guides/code-vue-component.md).
- To use the theme in a site or override it locally, see [Build a VitePress site](https://github.com/tanaabased/canon/blob/main/guides/docs-vitepress-site.md#themes).
- To write pages that use the theme’s components and containers, see [Write VitePress documentation](https://github.com/tanaabased/canon/blob/main/guides/docs-vitepress.md#presentation).
- To check readiness and prepare a GitHub Release draft, see [Prepare a GitHub Release](https://github.com/tanaabased/canon/blob/main/guides/release-preparation.md).
- To configure `npm` publishing for the theme package, see [Configure `npm` releases](https://github.com/tanaabased/canon/blob/main/guides/release-npm-package.md).
