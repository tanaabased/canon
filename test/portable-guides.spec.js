import assert from 'node:assert/strict';
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { checkSourceGuide } from '../lib/guide-validation.js';
import { advisorGuides, processGuides } from '../lib/portable-guides.js';
import parseFrontmatter from '../utils/parse-skill-frontmatter.js';

describe('Canon guide distribution', () => {
  const directory = 'skills/demo-advisor';
  const canon = { portableGuides: ['guides/demo.md'] };
  const version = '0.20.0-3-gabc1234';
  const revision = 'a'.repeat(40);
  const guide = [
    '---',
    'status: needs-review',
    'tags: [docs]',
    '---',
    '# Write a demo',
    '## Why',
    'Share a result.',
    '## Rules',
    'Check [the example](./more.md#example). Browse [all guides](./) or see `[example](./)`.',
    '## Examples',
    '```yaml',
    "version: '{{ canon_version }}'",
    '```',
  ].join('\n');
  const skill = [
    '---',
    'metadata:',
    '  type: advisor',
    '  org: tanaab',
    '---',
    '# Demo',
    '## Workflow',
    'Read [the guide](./guides/demo.md) or `contributors/demo.md`.',
    '## Search criteria',
    'Check demos in examples/*.md.',
    '## Adopt the guide',
    'Copy `portable/demo.md`.',
    '## Update the guide',
    'Compare.',
  ].join('\n');
  let root;
  let local;
  beforeEach(() => {
    root = realpathSync(mkdtempSync(path.join(os.tmpdir(), 'canon-portable-')));
    local = path.join(root, directory);
    mkdirSync(path.join(root, 'guides'));
    mkdirSync(path.join(local, 'guides'), { recursive: true });
    writeFileSync(path.join(local, 'SKILL.md'), skill);
    writeFileSync(path.join(root, 'guides/docs-demo.md'), guide);
    writeFileSync(
      path.join(root, 'guides/more.md'),
      guide.replace('[the example](./more.md#example)', 'an example'),
    );
    symlinkSync('../../../guides/docs-demo.md', path.join(local, 'guides/demo.md'));
    symlinkSync('../../../guides/more.md', path.join(local, 'guides/more.md'));
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it('should require a linked directory inside the skill without copying its contents', () => {
    mkdirSync(path.join(root, 'examples'));
    writeFileSync(path.join(root, 'examples/extra.md'), 'Optional example');
    const source = guide + '\n\nBrowse [examples](../examples/).';
    writeFileSync(path.join(root, 'guides/docs-demo.md'), source);
    assert.throws(() => advisorGuides(root, directory, canon), /missing directory in the skill/);
    mkdirSync(path.join(local, 'examples'));
    writeFileSync(path.join(local, 'examples/local.md'), 'Bundled example');
    advisorGuides(root, directory, canon);
    assert.equal(readFileSync(path.join(local, 'guides/demo.md'), 'utf8'), source);
  });

  it('should stamp only the portable copy and reject stale or missing output', () => {
    const plans = advisorGuides(root, directory, canon);
    assert.equal(plans[0].source, 'guides/docs-demo.md');
    const file = path.join(local, 'guides/demo.md');
    const output = path.join(local, 'portable/demo.md');
    // Simulate the two materialized files after Codex Tools has bundled the skill.
    unlinkSync(file);
    writeFileSync(file, guide);
    unlinkSync(path.join(local, 'guides/more.md'));
    writeFileSync(
      path.join(local, 'guides/more.md'),
      readFileSync(path.join(root, 'guides/more.md')),
    );
    processGuides(root, plans, revision, version, true);
    assert.equal(readFileSync(file, 'utf8'), guide);
    assert.equal(
      readFileSync(output, 'utf8'),
      guide
        .replace('---\n', '---\nversion: "' + version + '"\n')
        .replace(
          './more.md',
          'https://github.com/tanaabased/canon/blob/' + revision + '/guides/more.md',
        )
        .replace('](./)', '](https://github.com/tanaabased/canon/tree/' + revision + '/guides)'),
    );
    const prepared = advisorGuides(root, directory, canon, true);
    processGuides(root, prepared, revision, version);
    assert.throws(() => processGuides(root, prepared, 'v0.20.0', version), /differs/);
    assert.throws(() => processGuides(root, prepared, revision, '0.20.1'), /differs/);
    assert.throws(() => processGuides(root, prepared, revision, ''), /missing package version/);
    writeFileSync(output, guide);
    assert.throws(() => processGuides(root, prepared, revision, version), /differs/);
    unlinkSync(output);
    assert.throws(() => processGuides(root, prepared, revision, version), /ENOENT/);
  });

  it('should catch adoption mismatches and missing resources without copying them', () => {
    for (const config of [
      undefined,
      { portableGuides: ['guides/other.md'] },
      { portableGuides: ['../other.md'] },
    ])
      assert.throws(() => advisorGuides(root, directory, config), /portableGuides/);
    unlinkSync(path.join(local, 'guides/more.md'));
    assert.throws(() => advisorGuides(root, directory, canon), /mirror/);
    writeFileSync(path.join(local, 'guides/more.md'), '# Example');
    assert.throws(() => advisorGuides(root, directory, canon), /mirror/);
  });

  it('should reject malformed guides, stale Canon links and missing files before building', () => {
    for (const [from, to, pattern] of [
      ['## Examples', '## Wrong', /template order/],
      ['Share a result.', '{% fill why %}', /instructions/],
      ['needs-review', 'draft', /front matter/],
      ['status: needs-review', 'status: needs-review\nversion: 1', /only portable/],
      ['./more.md', './missing.md', /missing/],
      ['[the example](./more.md#example)', '![image](./)', /image file/],
      [
        './more.md',
        'https://github.com/tanaabased/canon/blob/main/guides/more.md',
        /relative Canon/,
      ],
    ]) {
      writeFileSync(path.join(root, 'guides/docs-demo.md'), guide.replace(from, to));
      assert.throws(() => checkSourceGuide(root, 'guides/docs-demo.md'), pattern);
    }
  });

  it('should stamp the skill and keep its internal guides unversioned', async () => {
    for (const id of ['skill-advisor', 'changelog-advisor']) {
      const skillRoot = path.resolve(import.meta.dir, '../skills', id);
      const { default: config } = await import('../skills/' + id + '/build.config.js');
      assert.deepEqual(Object.keys(config.render), ['SKILL.md']);
      const source = readFileSync(path.join(skillRoot, 'SKILL.md'), 'utf8');
      assert.equal(parseFrontmatter(source).metadata.version, '{{ canon_version }}');
      const stamp = config.render['SKILL.md'];
      assert.deepEqual(stamp.delimiters, ['{{ }}']);
      for (const value of [version, '0.20.0-beta.1']) {
        assert.equal(stamp.values.canon_version({ version: value }), value);
      }
    }
  });

  it('should keep the authoring guides and Skill Advisor source links valid', () => {
    const checkout = realpathSync(path.join(import.meta.dir, '..'));
    for (const file of ['docs-guide-authoring', 'docs-template-authoring', 'skill-authoring'])
      checkSourceGuide(checkout, 'guides/' + file + '.md');
    const plans = advisorGuides(checkout, 'skills/skill-advisor');
    assert.deepEqual(plans.map((plan) => plan.file).sort(), [
      'guides/skill-advisor-authoring.md',
      'guides/skill-generic-authoring.md',
      'guides/skill-operation-authoring.md',
      'guides/skill-review-authoring.md',
    ]);
    assert.ok(plans.every((plan) => !plan.adoption));
    assert.throws(
      () => advisorGuides(checkout, 'skills/skill-advisor', { portableGuides: [plans[0].file] }),
      /portableGuides/,
    );
  });
});
