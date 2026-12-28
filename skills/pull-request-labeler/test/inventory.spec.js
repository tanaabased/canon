import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { inspectInventory, previewTests } from '../utils/inventory.js';

const workflow = (prefix = 'ci:', patterns = 'examples/*/README.md') => `on:
  pull_request:
    types: [labeled, synchronize]
jobs:
  select:
    steps:
      - uses: tanaabased/actions/test-discovery@v1
        with:
          prefix: '${prefix}'
          patterns: '${patterns}'
          color: 'E8EFF5'
`;

describe('skills/pull-request-labeler/utils/inventory', () => {
  let root;
  let workflows;
  const input = {
    target: { repository: 'org/tool', number: 12, base: 'a'.repeat(40), head: 'b'.repeat(40) },
    repositoryLabels: ['ci:app', 'bug'],
    labels: ['CI:APP'],
    evidenceComplete: true,
  };

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'labeler-'));
    workflows = join(root, '.github/workflows');
    await mkdir(workflows, { recursive: true });
    for (const name of ['api', 'app']) {
      const directory = join(root, 'examples', name);
      await mkdir(directory, { recursive: true });
      await writeFile(join(directory, 'README.md'), '');
    }
    await writeFile(join(workflows, 'primary.yml'), workflow());
  });

  afterEach(async () => {
    await rm(root, { recursive: true, force: true });
  });

  it('should resolve actual files across workflows and create only missing names', async () => {
    await writeFile(join(workflows, 'another.yml'), workflow('ci:', 'examples/app/*.md'));
    await writeFile(join(workflows, 'third.yml'), workflow('qa:'));
    const catalog = await inspectInventory(root);
    const result = previewTests(catalog, input);
    assert.equal(result.ready, true);
    assert.deepEqual(result.missing, ['ci:discovery-done']);
    assert.deepEqual(result.labels, ['ci:app']);
    assert.deepEqual(
      result.workflows.flatMap((w) => w.selection[0].groups.flatMap((g) => g.files)),
      ['examples/app/README.md', 'examples/app/README.md'],
    );
    assert.equal(result.workflows[0].selection[0].groups[0].color, 'E8EFF5');
    assert.ok(result.workflows.every((w) => w.rerunsOnPush));
    const both = previewTests(catalog, {
      ...input,
      labels: ['qa:api', 'ci:app'],
      repositoryLabels: ['CI:APP', 'CI:DISCOVERY-DONE'],
    });
    assert.deepEqual(both.missing, ['qa:api', 'qa:discovery-done']);
  });

  it('should require evidence for a skip and leave every marker off', async () => {
    const catalog = await inspectInventory(root);
    const empty = { ...input, labels: [] };
    assert.equal(previewTests(catalog, empty).ready, false);
    const skip = { ...empty, skipReason: 'prose only, no build or executable consumers' };
    const result = previewTests(catalog, skip);
    assert.equal(result.ready, true);
    assert.deepEqual(result.markers, []);
    assert.deepEqual(result.missing, []);
    assert.equal(previewTests(catalog, { ...skip, evidenceComplete: false }).ready, false);
    assert.throws(() => previewTests(catalog, { ...skip, labels: ['ci:app'] }), /skip/);
  });

  it('should require both revisions to identify the proposed selection', async () => {
    const catalog = await inspectInventory(root);
    for (const field of ['base', 'head']) {
      const target = { ...input.target, [field]: undefined };
      assert.equal(previewTests(catalog, { ...input, target }).ready, false);
    }
  });

  it('should reject unknown groups and markers supplied as choices', async () => {
    const catalog = await inspectInventory(root);
    for (const label of ['ci:missing', 'ci:discovery-done', 'bug']) {
      const result = previewTests(catalog, { ...input, labels: [label] });
      assert.equal(result.ready, false);
      assert.deepEqual(result.markers, []);
      assert.deepEqual(result.missing, []);
    }
  });

  it('should distinguish incomplete discovery from a verified skip', async () => {
    await writeFile(
      join(workflows, 'other.yml'),
      workflow('qa:', '${{ inputs.patterns }}') +
        '  indirect:\n    uses: org/tool/.github/workflows/tests.yml@main\n',
    );
    const result = previewTests(await inspectInventory(root), {
      ...input,
      labels: [],
      skipReason: 'no match',
    });
    assert.equal(result.ready, false);
    assert.match(result.issues.join(' '), /reusable workflow/);
    assert.match(result.issues.join(' '), /dynamic patterns/);
  });

  it('should skip repositories without a discovery workflow', async () => {
    await writeFile(join(workflows, 'primary.yml'), 'on: push\njobs: {}\n');
    const result = previewTests(await inspectInventory(root), {
      ...input,
      labels: [],
      skipReason: 'no workflow',
    });
    assert.equal(result.ready, false);
    assert.deepEqual(result.issues, ['No discovery workflow']);
  });
});
