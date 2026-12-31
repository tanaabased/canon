import assert from 'node:assert/strict';
import { globSync } from 'node:fs';

import { buildTestCatalog } from '@tanaab/actions/test-discovery';

describe('Leia discovery', () => {
  it('should discover every executable example exactly once', async () => {
    const catalog = await buildTestCatalog({ root: process.cwd() });
    assert.ok(catalog.complete, JSON.stringify(catalog.diagnostics));

    const scenarios = catalog.workflows
      .flatMap(({ steps }) => steps)
      .flatMap(({ inventory }) => inventory)
      .flatMap(({ files }) => files)
      .filter((file) => file.endsWith('/README.md'));
    assert.deepEqual(scenarios.sort(), globSync('examples/*/README.md').sort());
  });
});
