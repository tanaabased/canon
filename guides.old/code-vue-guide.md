# Working on Vue components

Use this guide when changing a Vue 3 component, the interaction it exposes, its usage examples, or the entrypoints through which an application imports it. Inspect the component, a nearby consumer, and its behavior tests. Include the playground, theme, or package exports when the change affects them.

## Conventions

### Component API and accessible behavior

Keep props, emitted events, and slots small enough that a consumer can tell how to use the component from its public interface. Preserve established names and defaults. In a TypeScript component, use typed props and emits and `import type` for type-only dependencies.

Choose native elements that already support the interaction. A disclosure can use a button with an accessible name, `:aria-expanded="open"`, and `aria-controls` pointing to the panel's ID. Drive the panel and its announced state from the same Vue state. Give icon-only controls a name. Check keyboard activation, visible focus, and logical focus order when changing an interactive element.

When a newer request can finish before an older one, cancel the superseded request or guard its result before updating state. Apply the same discipline when the component unmounts. Keep the essential interaction usable if an optional enhancement fails.

### Rendering and styling

Order the single-file component as `<template>`, `<script setup>`, then `<style scoped lang="scss">` when styling is needed. Use `<script setup lang="ts">` in TypeScript code. Keep the template declarative and move computed state and helpers into the script block. Use render functions or JSX where the project or behavior calls for them.

Look for an existing component, semantic element, theme class, or CSS variable before adding markup and selectors. Use scoped SCSS for layout or state the component owns. If a site-wide treatment is missing, raise it at the theme level. Keep shared tokens and branding with the theme.

Keep SCSS structure readable: shared variables, mixins, token maps, and partials should clarify the design system rather than hide it.

### Document the component API

Update an example when a consumer needs it to use a changed prop, slot, event, or state. Use the project's existing playground when available. For a new component documentation page, introduce the component, show a working Usage example, then document meaningful props, slots, and styling variables. Exercise boolean and enum states in the example. Keep generated snippets consistent with the live preview. Use an `html` fence for template usage and `vue` for a complete single-file component.

For an interactive docs site, prefer the existing playground pattern or the `@tanaab/component-playground` package. Use a source link when a stable path exists. Add a new page to the component index or sidebar and open it through that route.

### Linting single-file components

When the project lints Vue files, install `eslint-plugin-vue` and `vue-eslint-parser`. Scope the Vue rules to `**/*.vue`. Use the Vue parser for SFCs and delegate script parsing to the TypeScript parser where needed. Keep the Prettier compatibility config last.

### Library exports

For a published component library, build the package separately from the docs site. Use Vite library mode, externalize Vue, and declare Vue as a peer dependency. Export the supported module formats, public entrypoints, and generated stylesheet when present. Give framework adapters their own exports and optional peers so a plain Vue app can import the base library.

## Usage example

Give each disclosure instance a unique panel ID. A parent that imports `Disclosure` can supply the button label and panel contents in its template:

```html
<Disclosure panel-id="report-filters" label="Report filters"> Choose a date range. </Disclosure>
```

In `components/Disclosure.vue`, use the same reactive value for the button's announced state and the panel's visibility. [Vue component basics](https://vuejs.org/guide/essentials/component-basics.html)

```vue
<template>
  <button type="button" :aria-expanded="open" :aria-controls="panelId" @click="open = !open">
    {{ label }}
  </button>
  <div :id="panelId" v-show="open"><slot /></div>
</template>

<script setup>
import { ref } from 'vue';

defineProps({ panelId: { type: String, required: true }, label: { type: String, required: true } });
const open = ref(false);
</script>
```

## Verification

### Test the interaction

Mount the example in `test/disclosure.test.js`. If the click handler stops opening the panel, this test fails even when the button still renders. Await the click so Vue can update the DOM. [Vue Test Utils event handling](https://test-utils.vuejs.org/guide/essentials/event-handling.html)

```js
import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, expect, it } from 'vitest';
import Disclosure from '../components/Disclosure.vue';

enableAutoUnmount(afterEach);

it('opens the panel and announces the expanded state', async () => {
  const wrapper = mount(Disclosure, {
    attachTo: document.body,
    props: { panelId: 'report-filters', label: 'Report filters' },
    slots: { default: 'Choose a date range.' },
  });
  const button = wrapper.get('button');
  const panel = wrapper.get('#report-filters');

  expect(button.attributes('aria-controls')).toBe(panel.attributes('id'));
  expect(button.attributes('aria-expanded')).toBe('false');
  expect(panel.isVisible()).toBe(false);

  await button.trigger('click');

  expect(button.attributes('aria-expanded')).toBe('true');
  expect(panel.isVisible()).toBe(true);
});
```

Use the project's effective component suite. For a new Vue 3 suite, use compatible versions of Vitest, Vue Test Utils, jsdom, Vite, and the Vue plugin for Vite. Enable the Vue plugin in the Vitest config, set `test.environment` to `jsdom`, and include the component specs. Install the preprocessor used by the components, such as Sass. If Mocha already discovers `test/*.spec.js` for pure helpers, use a separate pattern such as `test/*.test.js` for Vitest. With Bun managing dependencies and a Vite toolchain requiring Node, a package script can run `node ./node_modules/vitest/vitest.mjs run`.

Await interactions and Vue updates before asserting. For async components, use controlled promises to finish requests out of order and exercise disposal while work is pending. Unmount wrappers and clean up test-owned DOM, teleports, timers, and mocks. Use a browser when layout or visible focus is the behavior under test. Run the repo's lint, build, and component checks applicable to the change. In GitHub Actions, run the component suite in `pr-component-tests.yml` and lint and production builds in `pr-build-checks.yml`.

### Check the published library

Check the prepared tarball in a minimal consumer app. Import the component and any public stylesheet by their published names and build the app. Exercise a framework adapter separately if its import or rendering contract differs. Run this consumer build in `pr-examples-tests.yml` when the project uses GitHub Actions. This catches missing files and broken exports that a successful docs build can hide.
