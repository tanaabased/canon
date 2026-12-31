import assert from 'node:assert/strict';
import {
  mkdir,
  mkdtemp,
  realpath,
  readFile,
  readlink,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import { snapshotFiles } from './snapshot-files.js';

describe('snapshotFiles', () => {
  let root;
  let output;
  beforeEach(async () => {
    root = await realpath(await mkdtemp(path.join(os.tmpdir(), 'canon-snapshot-')));
    output = path.join(root, 'output');
  });

  afterEach(() => rm(root, { recursive: true, force: true }));

  it('should copy only selected files and preserve a relative mirror', async () => {
    await mkdir(path.join(root, 'skill'));
    await writeFile(path.join(root, 'guide.md'), 'guide');
    await writeFile(path.join(root, 'notes.md'), 'local');
    await symlink('../guide.md', path.join(root, 'skill/guide.md'));

    await snapshotFiles(root, output, ['guide.md', 'skill/guide.md', 'deleted.md']);

    assert.equal(await readlink(path.join(output, 'skill/guide.md')), '../guide.md');
    assert.equal(await readFile(path.join(output, 'skill/guide.md'), 'utf8'), 'guide');
    await assert.rejects(readFile(path.join(output, 'notes.md')), { code: 'ENOENT' });
  });

  it('should reject a tracked directory replaced by a link', async () => {
    await symlink('.', path.join(root, 'skill'), 'dir');
    await assert.rejects(snapshotFiles(root, output, ['skill/guide.md']), /regular tracked parent/);
  });
});
