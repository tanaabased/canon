import assert from 'node:assert/strict';

import config from '@tanaab/canon/lint/eslint';
import { ESLint } from 'eslint';

const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: config });

async function messages(filePath, source) {
  const [result] = await eslint.lintText(source, { filePath });
  return result.messages.map(({ ruleId, message }) => ruleId ?? message);
}

describe('kits/lint/eslint', () => {
  const panel = '<template><div /></template>';
  const script = '<script>export default { name: "UserPanel" }</script>';
  const cases = [
    ['a.js', 'prefer-const', 'let x = 1; export { x }', 'let x = 1; x++; export { x }'],
    ['a.js', 'no-var', 'var x = 1; export { x }', 'export const x = 1'],
    ['a.js', 'no-restricted-syntax', 'module.exports = 1', 'export default 1'],
    ['a.js', 'no-debugger', 'debugger;', ''],
    ['a.js', 'no-duplicate-imports', "import 'a'; import 'a';", "import 'a'"],
    [
      'a.ts',
      '@typescript-eslint/consistent-type-imports',
      "import { A } from 'a'; export type T = A",
      "import type { A } from 'a'; import { b } from 'a'; export const c: A = b",
    ],
    ['a.js', 'no-undef', "it('example', () => {})", 'export default process.pid'],
    ['a.spec.js', 'no-restricted-properties', "it.only('a', () => {})", "it.skip('a', () => {})"],
    [
      'a.component.spec.ts',
      'no-restricted-properties',
      "describe.only('a', () => {})",
      "describe('a', () => {}); const list = { only() {} }; list.only()",
    ],
    ['a.js', 'canon/node-imports', "import 'fs'", "import 'node:fs'"],
    ['a.js', 'canon/node-imports', "export * from 'path'", "export * from 'node:path'"],
    [
      'a.mts',
      'canon/node-imports',
      "await import('fs/promises')",
      "await import('node:fs/promises')",
    ],
    ['a.cjs', 'canon/node-imports', "require('os')", "require('node:os')"],
    [
      'a.mjs',
      'canon/node-imports',
      "const { strict, equal } = await import('node:assert'); strict(equal)",
      "const { strict: assert } = await import('node:assert'); assert(true)",
    ],
    [
      'a.mjs',
      'canon/node-imports',
      "(await import('node:assert')).equal(1, 1)",
      "(await import('node:assert')).strict(true)",
    ],
    [
      'a.mjs',
      'canon/node-imports',
      "(await import('assert')).strict(true)",
      "await import('node:assert/strict')",
    ],
    [
      'a.cjs',
      'canon/node-imports',
      "require('node:assert').equal(1, 1)",
      "require('node:assert').strict(true)",
    ],
    ['a.cts', 'canon/node-imports', "require('node:assert')", "require('node:assert/strict')"],
    [
      'a.js',
      'canon/node-imports',
      "import assert from 'node:assert'; assert(true)",
      "import { strict as assert } from 'node:assert'; assert(true)",
    ],
    [
      'UserPanel.vue',
      'vue/component-definition-name-casing',
      panel + script.replace('UserPanel', 'user-panel'),
      panel + script,
    ],
    [
      'UserPanel.vue',
      'vue/match-component-file-name',
      panel + script.replace('UserPanel', 'OtherPanel'),
      panel + script,
    ],
    [
      'UserPanel.vue',
      'vue/block-order',
      script + panel,
      panel + script + '<style>div { color: red }</style>',
    ],
  ];
  for (const [file, rule, bad, good] of cases) {
    it('should enforce ' + rule + ' in ' + file + ' for ' + bad, async () => {
      const failures = await messages(file, bad);
      assert.ok(failures.includes(rule), JSON.stringify(failures));
      assert.deepEqual(await messages(file, good), []);
    });
  }

  it('should support unnamed setup components with browser globals and both script languages', async () => {
    for (const code of [
      '<script setup>window.focus()</script>',
      '<script setup lang="ts">const count: number = 1; window.alert(count)</script>',
    ]) {
      assert.deepEqual(await messages('UserPanel.vue', panel + code), []);
    }
  });

  for (const directory of ['.temp', '.tmp', '.scratch']) {
    it(`should ignore ${directory} at root and nested depths`, async () => {
      for (const path of [`${directory}/probe.js`, `packages/demo/${directory}/nested/probe.js`]) {
        assert.equal(await eslint.isPathIgnored(path), true, path);
      }
    });
  }

  it('should lint ordinary temp and cache source directories', async () => {
    for (const directory of ['src/temp', 'src/cache']) {
      assert.deepEqual(await messages(`${directory}/probe.js`, 'debugger;'), ['no-debugger']);
    }
  });

  it('should keep Bun modules and legitimate source directories', async () => {
    assert.deepEqual(await messages('src/cache/main.tsx', "import 'bun'; import 'bun:test'"), []);
    assert.deepEqual(await messages('src/temp/main.js', "import 'bun:sqlite'"), []);
    assert.equal(await eslint.isPathIgnored('docs/.vitepress/cache/a.js'), true);
  });
});
