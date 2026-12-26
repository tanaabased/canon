---
standard: code
owner: code
tags: [code, frontend, vue]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Build a Vue component

**STANDARD:** [Coding](../standards/coding.md)

## Why

A component is easier to reuse when you can try it, copy the example and get the same behavior in your app. Use the real component in the playground and test the interaction a caller depends on.

## Before you start

Find a nearby component, a caller, its tests and the project’s component docs. Use TypeScript for new projects. Match the language, Vue version and tooling of existing projects. For Bun projects, select the [setup files](#inventory) you need and run only the applicable commands.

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

# should add COMPONENT PLAYGROUND to the docs project
bun add --dev @tanaab/component-playground

# should add a VUE test suite compatible with the project's VITE version
bun add --dev vite @vitejs/plugin-vue vitest @vue/test-utils@2 jsdom

# should support VUE files in an existing ESLINT setup
bun add --dev eslint-plugin-vue vue-eslint-parser

# should parse TYPESCRIPT in VUE scripts when linting
bun add --dev typescript-eslint
```

Keep an existing checker that covers `.vue` files. For a new TypeScript setup, use `vue-tsc --noEmit` as the `typecheck` script and include the components in `tsconfig.json`. The command above uses TypeScript 6 because `vue-tsc` 3.4.4 can’t load TypeScript 7’s compiler.

## Steps

1. Write the smallest call that solves the user's problem. Choose props for inputs, slots for caller content and events for changes the parent needs to observe. Preserve existing names, defaults and payloads.
2. Build the [component](#component) around that call. Decide which state belongs to the parent. Check empty, disabled, loading and failure states where relevant.
3. Document the interaction with [Component Playground](#component-playground) from `@tanaab/component-playground`. Reuse the site's registration and styles when available. Otherwise import the component and stylesheet in the docs host. Keep the playground out of the shipped component.
4. Add a [behavior test](#behavior-test) for the visible result and any public event. [Verify](#verification) the actual component, its playground and the copied example.

## Inventory

Destinations are relative to the package that owns the component, tests or docs unless marked as repository root. Reuse inherited settings. Adding a component to an existing app rarely requires new configuration.

| Destination          | Template                                                       | When needed                                                                 | Ownership |
| -------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | At the repository root when Bun setup reads it.                             | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | When local caches or build output would otherwise be tracked.               | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | At the repository root when Node setup reads it.                            | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for core and project-specific system tools. | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | For package-owned linting. Include Vue for owned single-file components.    | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | When the package owns component, test or docs dependencies.                 | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | When the package owns its Prettier settings.                                | `starter` |
| `tsconfig.json`      | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)           | When this package owns TypeScript settings.                                 | `starter` |

## Rules

- Prefer native controls. Keep accessible names, keyboard behavior, focus and announced state consistent with what users see. Give related controls and panels unique IDs across instances.
- Use `<template>`, `<script setup>` and, when needed, `<style scoped lang="scss">` in that order. In TypeScript use `lang="ts"`, typed props and emits, and `import type` for types. Keep existing JavaScript components in JavaScript.
- Keep templates declarative. Move computed state and helpers into the script. Use JSX or render functions when the project or behavior calls for them.
- Reuse theme tokens and classes. Keep component-specific layout and state styles local. Extract shared behavior into a composable or child component when the same responsibility recurs.
- Cancel or ignore stale async results after a newer request or unmount. Clean up listeners and timers. Keep essential interactions usable if an enhancement fails.
- Match the [playground schema](https://github.com/tanaabased/component-playground/blob/main/docs/reference.md) to the public component. Use real prop names, types, defaults and enum choices. Use text slots for plain content and reserve HTML slots for trusted examples. Document events and other behavior the controls cannot demonstrate. Try boolean and enum choices. Link new pages from the component index or sidebar.

## Examples

### Component

In `components/DisclosurePanel.vue`, let the caller supply the button label and panel content. The panel starts closed and emits its new state on each toggle. This example uses Vue 3.5's `useId()` so two panels on the same page control different elements.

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

### Component Playground

For a VitePress page at `docs/disclosure-panel.md` without global registration, import the public package exports directly. Edit the label in the code and open the panel to see the slot content.

```md
<script setup>
import { ComponentPlayground } from '@tanaab/component-playground';
import '@tanaab/component-playground/style.css';
import DisclosurePanel from '../components/DisclosurePanel.vue';

const schema = {
  name: 'DisclosurePanel',
  props: { label: { kind: 'string', default: 'Details' } },
  slots: { default: { kind: 'text', default: 'Ships in two business days.' } },
};
</script>

# Disclosure panel

Let readers expand delivery details without leaving the order page.

## Usage

<ComponentPlayground :component="DisclosurePanel" :schema="schema" />

## Props

| Prop    | Type   | Default   | Purpose      |
| ------- | ------ | --------- | ------------ |
| `label` | String | `Details` | Button text. |

## Slots

The default slot holds the content revealed by the button.

## Events

`toggle` emits `true` when the panel opens and `false` when it closes.
```

### Behavior test

In `test/disclosure-panel.test.js`, exercise the public controls with Vue Test Utils. Use the project's Vue suite or configure Vitest with `@vitejs/plugin-vue`, a `jsdom` environment and a test pattern that keeps component tests separate from any Mocha specs.

```js
import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, expect, it } from 'vitest';
import DisclosurePanel from '../components/DisclosurePanel.vue';

enableAutoUnmount(afterEach);

it('shows delivery details and reports each toggle', async () => {
  const wrapper = mount(DisclosurePanel, {
    attachTo: document.body,
    props: { label: 'Delivery' },
    slots: { default: 'Ships tomorrow.' },
  });
  const button = wrapper.get('button');
  const panel = wrapper.get('div');
  expect(button.text()).toBe('Delivery');
  const panelId = panel.attributes('id');
  expect(panelId).toMatch(/\S/);
  expect(button.attributes('aria-controls')).toBe(panelId);
  expect(button.attributes('aria-expanded')).toBe('false');
  expect(panel.isVisible()).toBe(false);

  await button.trigger('click');
  expect(button.attributes('aria-expanded')).toBe('true');
  expect(panel.isVisible()).toBe(true);
  expect(panel.text()).toBe('Ships tomorrow.');

  await button.trigger('click');
  expect(panel.isVisible()).toBe(false);
  expect(wrapper.emitted('toggle')).toEqual([[true], [false]]);
});
```

## Verification

For TypeScript, run `bun run typecheck` from the owning package. Run the project’s component suite, lint and docs build. For the example with Vitest and a VitePress site rooted at `docs/`, run these commands from the project root.

```sh
# should exercise the public interaction
bunx vitest run test/disclosure-panel.test.js

# should render the component page with the real playground
bunx vitepress build docs
```

Open the page in a browser. Change the label to `Delivery` and edit the slot text. Check that the preview and generated usage agree, then paste the usage into another view that imports the component. Confirm the same result there. Reset the playground and check the defaults.

For asynchronous behavior, finish controlled requests out of order and unmount while a request is pending. Check that stale results cannot change the visible state.

Tab to each button and use Enter and Space. Check visible focus, the expanded state and that only the associated panel opens. A jsdom test cannot establish browser layout or keyboard behavior.

For a published library, [build a consumer against the candidate tarball](./release-vue-library.md#consumer-build) to check public imports and styles.
