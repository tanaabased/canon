# VitePress sites

Use this guide when editing VitePress pages, navigation, site config, and local subthemes. Apply its page UI rules only to Markdown rendered inside VitePress or comparable docs sites.

## Global Component Reuse

- Start by inspecting globally available components from the active VitePress theme, inherited or base theme, and local subtheme, plus markdown containers, theme styles, CSS variables, and tokens.
- Start with project-local examples. Existing component doc wrappers, documented components, and companion Markdown docs pages are the strongest starting points.
- Use existing global components for demos, grids, media embeds, callouts, layout primitives, and other repeated page UI patterns when the project already provides them.
- Use already-styled Markdown and semantic HTML before adding wrapper markup, bespoke classes, or new page-local Vue components.
- Prefer semantic HTML and existing accessible global components. Ad hoc ARIA or custom widget behavior belongs in reusable Vue or theme components, not page-local Markdown.
- Do not define ad hoc Vue components inside Markdown pages. Promote reusable needs into the theme, component, or style layer, or call out the missing primitive explicitly.
- Promote a pattern into the shared theme, component, or style layer when it is likely to appear on 2 or more pages, expresses site navigation or brand language, or would be awkward to maintain as copied Markdown.
- When a Markdown page reveals a missing shared component, style primitive, token, or layout pattern, call that out explicitly instead of hiding it inside page-local markup.

## Page-Local Glue

- Use page-local markup or `<style>` only when the behavior is narrow, content-specific, and unlikely to repeat.
- Keep page-local glue small enough that deleting the page also deletes the whole custom treatment without leaving a reusable pattern behind.
- Avoid page-local `<style>` blocks as the default answer for spacing, layout, cards, buttons, callouts, demos, or repeated visual treatments.
- Keep interactive demos page-local only when they explain that one page and do not define a reusable docs primitive.

## Markdown Writing

- Write for the reader and the task. Keep prerequisites, runnable examples, and the next action close together.

- Treat Markdown as content structure first: headings, prose, lists, examples, and links should carry the user-facing explanation.
- Do not turn Markdown into a layout language by stacking raw HTML wrappers when a shared component or theme style should own the presentation.
- Keep headings and section order concrete to the reader's task; avoid visual-only sections whose purpose depends on styling to make sense.
- Use VitePress features or existing components for repeated callouts, examples, and demos instead of hand-rolled markup blocks.

## Component Documentation Pages

- When a VitePress page documents a reusable component, prefer the project’s existing global playground component when one is available.
- Put the representative playground at the top of the page under `## Usage`, after frontmatter, H1, intro copy, and any required `<script setup>` schema.
- Let that playground combine live preview and generated component usage code; avoid separate Basic Usage and Demo sections when they would duplicate the same example.
- Keep API material after Usage: Props, Slots when present, Variables or other extension surfaces when present, and short notes only when they clarify behavior that does not fit a table.
- If no suitable playground primitive exists, promote the need into a reusable Vue or theme component rather than building a one-off page-local demo.

## Page Reachability

- When adding or moving a durable VitePress page, place it in the best existing sidebar, nav, index, collection, or equivalent route surface as part of the same change.
- Choose the information-architecture location from the site's current structure instead of asking by default.
- Do not leave durable pages orphaned. If the site has no clear IA surface, add the smallest reachable link from the nearest index or landing page and call out the structural gap.

## Theme and site configuration

- Prefer VitePress 1 and SCSS. Extend the existing theme locally. For Tanaab styling, extend [tanaabased/theme](https://github.com/tanaabased/theme). For other sites, prefer [lando/vitepress-theme-default-plus](https://github.com/lando/vitepress-theme-default-plus). Preserve a justified project-specific theme.
- Keep implementation work on VitePress pages, local theme wiring, and subtheme structure rather than widening into docs policy or generic Vue ownership.
- Keep Markdown page implementation centered on existing global components and call out missing shared-system primitives instead of hiding them inside one page.

Keep SCSS structure readable: shared variables, mixins, token maps, and partials should clarify the design system rather than hide it.

### Lifecycle Surfaces

- Markdown page implementation is the primary VitePress surface: frontmatter, headings, examples, embedded components, links, page-local glue, and navigation reachability.
- Site structure and config are secondary VitePress surfaces: `.vitepress/` config, `themeConfig`, sidebars, nav, plugins, source layout, base/site metadata, and docs routing.
- Local subtheme wiring is the frontend extension surface: theme entrypoints, layout extension, global component registration, styles, composables, and local theme overrides.
- When work crosses surfaces, keep the smallest VitePress-owned path that makes the page or site coherent instead of turning the task into generic Vue, README, or JavaScript work.

## Testing

- Use site builds and lint for the owned VitePress surface.
- Test embedded Vue behavior through its component interface. Check site rendering and navigation through the built site.
- Treat repo-native `build` and `lint` commands as the canonical direct-test mechanism when they exist.

Minimal generic example:

```bash
bun run lint
bun run build
```

## Usage example

For a page at `docs/guide/install.md`, add an entry to the existing sidebar for its section.

```js
export default {
  themeConfig: {
    sidebar: [{ text: 'Guide', items: [{ text: 'Install', link: '/guide/install' }] }],
  },
};
```

Run the production site build in `.github/workflows/pr-build-checks.yml`. On Linux, prefer [vitepress-build-check](https://github.com/tanaabased/actions/tree/main/vitepress-build-check) when its inputs fit. Keep setup, installation, lint, and the required-check identity in the caller.

## Verification

- Confirm VitePress 1 remained the site stack unless the repo or user explicitly requires another path.
- Confirm local subtheme changes were preferred over upstream theme forks when a subtheme is sufficient.
- Confirm Markdown documentation uses frontmatter, headings, examples, links, and navigation consistent with the existing VitePress site.
- Confirm Markdown page work inspected globally available theme and subtheme components before adding markup, styles, or new Vue.
- Confirm repeated or brand-significant Markdown page patterns were promoted or explicitly called out rather than silently embedded in one page.
- Confirm site builds and lint remain covered, and that component tests exercise interactive behavior.
- Run the relevant lint, build, or smoke checks, then confirm links, navigation, page reachability, and theme behavior across the touched VitePress surface.
