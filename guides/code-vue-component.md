---
standard: code
owner: code
tags: [code, frontend]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Build a Vue component

**STANDARD:** [Coding](../standards/coding.md)

## Why

A component is easier to reuse when its inputs and events are predictable. Test the interaction a caller depends on through the controls people use.

## Before you start

Find a nearby component, a caller and its tests. Use TypeScript for new projects. Match the language, Vue version and tooling of existing projects. For Bun projects, select the [setup files](#inventory) you need and run only the applicable commands.

```sh
# should install missing system tools from the repository root
brew bundle install --file=./Brewfile --no-upgrade

# should restore existing dependencies at the lockfile root
bun install --frozen-lockfile --ignore-scripts

# should add VUE to a new app
bun add vue@3

# should check single-file components in a new VUE project
bun add --dev typescript@6 vue-tsc

# should add SASS for SCSS if the project lacks a compatible compiler
bun add --dev sass

# should install the shared checks for VUE and TYPESCRIPT scripts
bun add --dev @tanaab/canon eslint@10 prettier@3
```

Keep an existing checker that covers `.vue` files. For a new TypeScript setup, use `vue-tsc --noEmit` as the `typecheck` script and include the components in `tsconfig.json`. The command above uses TypeScript 6 because `vue-tsc` 3.4.4 can’t load TypeScript 7’s compiler.

## Steps

1. Write the smallest call that solves the user's problem. Choose props for inputs, slots for caller content and events for changes the parent needs to observe. Preserve existing names, defaults and payloads.
2. Build the [component](#component) around that call. Decide which state belongs to the parent. Check empty, disabled, loading and failure states where relevant.
3. Check the visible result and any public event. For gaps, use the [interaction testing guide](#related-material). [Verify](#verification) the interaction in a real browser.

## Inventory

Destinations are relative to the package that owns the component unless marked as repository root. Reuse inherited settings. Adding a component to an existing app rarely requires new configuration.

| Destination          | Template                                                       | When needed                                                                            | Ownership |
| -------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | At the repository root when Bun setup reads it.                                        | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | When local caches or build output would otherwise be tracked.                          | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | At the repository root when Node setup reads it.                                       | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for core and project-specific system tools.            | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | For package-owned linting. Use `lintkit` for ESLint 10.                                | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | When the package owns component dependencies.                                          | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | When the package owns its Prettier settings. Preserve local overrides after `lintkit`. | `starter` |
| `tsconfig.json`      | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)           | When this package owns TypeScript settings.                                            | `starter` |

## Rules

- Prefer native controls. Keep accessible names, keyboard behavior, focus and announced state consistent with what users see. Give related controls and panels unique IDs across instances.
- Use `<template>`, `<script setup>` and, when needed, `<style scoped lang="scss">` in that order. In TypeScript use `lang="ts"`, typed props and emits, and `import type` for types. Keep existing JavaScript components in JavaScript.
- Keep templates declarative. Keep reactive state and events in the component. Extract independent decisions into functions you can test without mounting Vue. Use JSX or render functions when the project or behavior calls for them.
- Reuse theme tokens and classes. Keep component-specific layout and state styles local. Extract shared behavior into a composable or child component when the same responsibility recurs.
- Cancel or ignore stale async results after a newer request or unmount. Clean up listeners and timers. Keep essential interactions usable if an enhancement fails.

### Shared packages

Expose components and styles through the theme or library’s package exports. A theme can export `.vue` files directly when the host compiles them. For a prebuilt library, use [Vite library mode](https://vite.dev/guide/build#library-mode) separately from the docs build. Externalize `vue` and declare it as a peer dependency so the app supplies the runtime.

If the library also supports plain Vue, keep VitePress adapters in separate exports and make the VitePress peer dependency optional.

## Examples

### Component

Name the file after the component in PascalCase. In `components/DisclosurePanel.vue`, let the caller supply the button label and panel content. The panel starts closed and emits its new state on each toggle. This example uses Vue 3.5's `useId()` so two panels on the same page control different elements.

```vue
<template>
  <button type="button" :aria-expanded="open" :aria-controls="panelId" @click="toggle">
    {{ label }}
  </button>
  <div v-show="open" :id="panelId"><slot /></div>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue';

const { label = 'Details' } = defineProps<{ label?: string }>();
const emit = defineEmits<{ toggle: [open: boolean] }>();
const panelId = useId();
const open = ref(false);

function toggle() {
  open.value = !open.value;
  emit('toggle', open.value);
}
</script>
```

In a view that imports the panel, try two instances together. Each button should control only its own panel.

```html
<DisclosurePanel label="Delivery">Ships tomorrow.</DisclosurePanel>
<DisclosurePanel>Returns are free.</DisclosurePanel>
```

## Verification

Run the owning package’s component suite and lint checks. For TypeScript, run `bun run typecheck` as well.

Open the [two panels](#component) in the app. Expect buttons labeled `Delivery` and `Details`. Tab to each button and use Enter and Space. Check visible focus, the expanded state and that only the associated panel opens. A jsdom test cannot establish browser layout or keyboard behavior.

For asynchronous behavior, finish controlled requests out of order and unmount while a request is pending. Check that stale results cannot change the visible state.

For packaged components, install the candidate tarball in a small app or site outside the checkout. Import a component and its styles through the public package paths and build the consumer. Test each supported adapter in its host. Reuse an existing Leia example that covers this.

## Related material

- To cover rendered interactions, see [Test a Vue component](https://github.com/tanaabased/canon/blob/main/guides/test-vue-component.md).
- To document a component on a VitePress site, see [Write VitePress documentation](https://github.com/tanaabased/canon/blob/main/guides/docs-vitepress.md#component-pages).
- To register a component for one site, see [Build a VitePress site](https://github.com/tanaabased/canon/blob/main/guides/docs-vitepress-site.md#themes).
- To share a component across sites through a theme, see [Build a VitePress theme](https://github.com/tanaabased/canon/blob/main/guides/code-vitepress-theme.md#steps).
- To see a package used in both Vue and VitePress, see [Component Playground’s consumer examples](https://github.com/tanaabased/component-playground/tree/main/examples).
- To publish the package, see [Configure `npm` releases](https://github.com/tanaabased/canon/blob/main/guides/release-npm-package.md).
- To extract a standalone helper from a component, see [Write a TypeScript or JavaScript function](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-function.md).
- To test an extracted helper in isolation, see [Write a TypeScript or JavaScript unit test](https://github.com/tanaabased/canon/blob/main/guides/test-typescript-unit.md).
