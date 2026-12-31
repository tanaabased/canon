---
standard: test
owner: test
tags: [test, frontend]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Test a Vue component

**STANDARD:** [Testing](../standards/testing.md)

## Why

A component can render the right text and still send the wrong event. Exercise the control a person uses and check what both the person and the parent component observe.

## Before you start

Find the component, a real caller and the package’s test commands. Reuse its Vue suite and shared setup. In a Bun project, restore dependencies with `bun install --frozen-lockfile --ignore-scripts` at the lockfile root. For a new Vue 3 suite, select [setup files](#inventory) and compatible versions for the installed Vite and Node releases.

```sh
# should add tools for mounting VUE components in a simulated DOM
bun add --dev vite @vitejs/plugin-vue vitest @vue/test-utils@2 jsdom
```

## Steps

1. Pick a visible outcome or public event that could break. Check what the caller supplies and expects.
2. Put `<Component>.test.ts` or `<Component>.test.js` beside the component. Match the exact stem and suite language. Recommend moving detached tests there.
3. Check [discovery](#discovery), mount the component and exercise the [interaction](#interaction). Run the focused test and the owning suite.

## Inventory

Destinations are relative to the package that owns the suite unless marked as repository root. Reuse inherited settings. Check existing runner settings before adding files.

| Destination          | Template                                                       | When needed                                                                            | Ownership |
| -------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | At the repository root when Bun setup reads it.                                        | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | When local caches or build output would otherwise be tracked.                          | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | At the repository root when Node setup reads it.                                       | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for core and project-specific system tools.            | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | For package-owned linting. Use `lintkit` for ESLint 10.                                | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | When the package owns component or test dependencies.                                  | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | When the package owns its Prettier settings. Preserve local overrides after `lintkit`. | `starter` |
| `tsconfig.json`      | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)           | When this package owns TypeScript settings.                                            | `starter` |

## Rules

- Drive public controls with realistic props and slots. Assert visible state, accessible relationships and relevant event payloads. Avoid assertions about private refs or component internals.
- Await updates. Control requests and timers when timing matters. Keep real children when stubbing them would hide the failure.
- Clean up mounts, listeners, timers and mocks. Reuse shared teardown if provided. Attach to the document when visibility depends on it.
- Keep isolated helpers in unit specs. Use a real browser for layout, focus and native keyboard behavior.

## Examples

### Discovery

For a new suite with components under `components/`, use `vitest.config.ts` like this. In an existing project, preserve shared plugins, aliases and setup. Skip `enableAutoUnmount` in the spec if shared setup already registers it. Include every owning directory and keep Mocha specs separate.

```ts
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [vue()],
  test: { environment: 'jsdom', include: ['components/**/*.test.{js,ts}'] },
});
```

### Interaction

In `components/DisclosurePanel.test.ts`, check a panel that starts closed, displays its slot when opened and emits a boolean on every toggle. This example registers its own cleanup.

```ts
import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, expect, it } from 'vitest';
import DisclosurePanel from './DisclosurePanel.vue';

enableAutoUnmount(afterEach);

it('should show delivery details and report each toggle', async () => {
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

Prefer the package’s test scripts. To run the installed Vitest directly, use the path to your spec.

```sh
# should run the interaction and then the whole VUE suite
bunx --no-install vitest run components/DisclosurePanel.test.ts
bunx --no-install vitest run
```

Confirm the test runs once in the intended suite. Check that a broken payload fails the assertion. After a move, compare the collected files before and after, check fixture paths and run the package’s lint and type checks. Report any browser behavior you couldn’t verify.

## Related material

- To implement the panel, see [Build a Vue component](https://github.com/tanaabased/canon/blob/main/guides/code-vue-component.md#component).
- To test an isolated helper, see [Write a TypeScript or JavaScript unit test](https://github.com/tanaabased/canon/blob/main/guides/test-typescript-unit.md).
- To run rendered component tests on pull requests, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
