import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, realpath, rm, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import stampDevelopmentVersion from './stamp-development-version.js';

describe('packaging/stamp-development-version', () => {
  const manifests = ['package.json', '.codex-plugin/plugin.json', 'openclaw.plugin.json'];
  let root;

  beforeEach(async () => {
    root = await realpath(await mkdtemp(path.join(os.tmpdir(), 'canon-version-')));
    await mkdir(path.join(root, '.codex-plugin'));
    for (const name of manifests) {
      await writeFile(path.join(root, name), JSON.stringify({ name, version: '0.1.0' }));
    }
  });

  afterEach(() => rm(root, { recursive: true, force: true }));

  it('should keep all three manifests in sync with tagged, dirty and shallow checkouts', async () => {
    for (const [description, version] of [
      ['v1.2.3', '1.2.3'],
      ['v1.2.3-4-gabc1234-dirty', '1.2.3-4-gabc1234-dirty'],
      ['abc1234', '0.0.0-dev.gabc1234'],
    ]) {
      await stampDevelopmentVersion(root, description);
      for (const name of manifests) {
        const manifest = JSON.parse(await readFile(path.join(root, name), 'utf8'));
        assert.deepEqual(manifest, { name, version });
      }
    }
  });

  it('should never follow a manifest link back to source', async () => {
    const file = path.join(root, 'package.json');
    const original = path.join(root, 'source.json');
    await writeFile(original, '{"version":"0.1.0"}');
    await rm(file);
    await symlink(original, file);
    await assert.rejects(stampDevelopmentVersion(root, 'v1.2.3'), /regular snapshot manifest/);
    assert.equal(await readFile(original, 'utf8'), '{"version":"0.1.0"}');
  });
});
