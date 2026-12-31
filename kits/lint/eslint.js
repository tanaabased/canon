import js from '@eslint/js';
import prettierConfig from 'eslint-config-prettier';
import vuePlugin from 'eslint-plugin-vue';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

import nodeImports from './node-imports.js';

const typescript = '**/*.{ts,tsx,mts,cts}';
const commonjs = '**/*.{cjs,cts}';

export default defineConfig([
  globalIgnores([
    '**/node_modules/**',
    '**/dist/**',
    '**/coverage/**',
    '**/.temp/**',
    '**/.tmp/**',
    '**/.scratch/**',
    '**/_site/**',
    '**/.vitepress/cache/**',
    '**/.vitepress/dist/**',
  ]),
  {
    files: ['**/*.{js,mjs,cjs}', typescript, '**/*.vue'],
    extends: [js.configs.recommended],
    plugins: { canon: { rules: { 'node-imports': nodeImports } } },
    rules: {
      'canon/node-imports': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
      'no-console': 'warn',
      'no-debugger': 'error',
      'no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
    },
  },
  {
    files: ['**/*.{js,mjs,cjs}', typescript],
    languageOptions: { globals: globals.node },
  },
  {
    files: [typescript],
    extends: [tseslint.configs.recommended],
    rules: { '@typescript-eslint/consistent-type-imports': 'error' },
  },
  {
    files: [commonjs],
    languageOptions: { sourceType: 'commonjs' },
  },
  {
    files: ['**/*.cts'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    files: ['**/*.{js,mjs,ts,mts,tsx,vue}'],
    languageOptions: { sourceType: 'module' },
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: "CallExpression[callee.type='Identifier'][callee.name='require']",
          message: 'Use ESM imports instead of require() in module files.',
        },
        {
          selector:
            "AssignmentExpression[left.type='MemberExpression'][left.object.type='Identifier'][left.object.name='module'][left.property.type='Identifier'][left.property.name='exports']",
          message: 'Use ESM exports instead of module.exports in module files.',
        },
        {
          selector:
            "AssignmentExpression[left.type='MemberExpression'][left.object.type='Identifier'][left.object.name='exports']",
          message: 'Use ESM named exports instead of exports.* assignments in module files.',
        },
      ],
    },
  },
  {
    files: [
      '**/test/**/*.{js,mjs,cjs,ts,mts,cts,tsx}',
      '**/*.{spec,test}.{js,mjs,cjs,ts,mts,cts,tsx}',
    ],
    languageOptions: { globals: globals.mocha },
    rules: {
      'no-restricted-properties': [
        'error',
        ...['it', 'describe', 'context', 'specify', 'suite', 'test'].map((object) => ({
          object,
          property: 'only',
          message: 'Remove .only to run the full suite.',
        })),
      ],
    },
  },
  {
    files: ['**/*.vue'],
    extends: [vuePlugin.configs['flat/recommended']],
    languageOptions: {
      parser: vueParser,
      parserOptions: { parser: { ts: tseslint.parser, tsx: tseslint.parser } },
      globals: globals.browser,
    },
    rules: {
      'vue/component-definition-name-casing': ['error', 'PascalCase'],
      'vue/match-component-file-name': ['error', { extensions: ['vue'], shouldMatchCase: true }],
      'vue/block-order': ['error', { order: ['template', 'script', 'style'] }],
    },
  },
  prettierConfig,
]);
