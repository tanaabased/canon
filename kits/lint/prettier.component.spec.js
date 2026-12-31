import assert from 'node:assert/strict';

import config from '@tanaab/canon/lint/prettier';
import { resolveConfig } from 'prettier';

describe('kits/lint/prettier', () => {
  it('should apply the same public defaults through the root configuration', async () => {
    const { overrides, ...base } = config;
    assert.deepEqual(base, {
      printWidth: 100,
      semi: true,
      singleQuote: true,
      trailingComma: 'all',
      arrowParens: 'always',
      bracketSpacing: true,
      proseWrap: 'preserve',
      endOfLine: 'lf',
    });
    assert.deepEqual(await resolveConfig('src/index.ts'), base);
    assert.equal(overrides.length, 1);
    for (const file of ['.vitepress/config.js', 'docs/.vitepress/theme/index.ts']) {
      assert.deepEqual(await resolveConfig(file), {
        ...base,
        printWidth: 140,
        objectWrap: 'collapse',
      });
    }
  });
});
