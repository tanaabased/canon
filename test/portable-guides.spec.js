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
import { advisorGuides, pinGuideDirectories, processGuides } from '../lib/portable-guides.js';

describe('Canon guide distribution', () => {
  const directory = 'skills/demo-advisor';
  const canon = { portableGuides: ['guides/demo.md'] };
  const version = '0.20.0-3-gabc1234';
  const revision = 'a'.repeat(40);
  const guide = [
    '---',
    'status: needs-review',
    'tags: [docs]',
    "version: '{{ canon_version }}'",
    '---',
    '# Write a demo',
    '## Why',
    'Share a result.',
    '## Rules',
    'Check [the example](./more.md#example).',
    '## Examples',
    'A demo.',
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
      guide
        .replace('[the example](./more.md#example)', 'an example')
        .replace("'{{ canon_version }}'", 'null'),
    );
    symlinkSync('../../../guides/docs-demo.md', path.join(local, 'guides/demo.md'));
    symlinkSync('../../../guides/more.md', path.join(local, 'guides/more.md'));
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it('should pin only directory links in primary and supporting guides before packaging', () => {
    const examples = '\n\nBrowse [all guides](./) or see `[example](./)`.';
    const original = path.join(root, 'guides/docs-demo.md');
    const other = path.join(root, 'guides/more.md');
    writeFileSync(original, guide + examples);
    const extra = readFileSync(other, 'utf8') + examples;
    writeFileSync(other, extra);
    const plans = advisorGuides(root, directory, canon);
    pinGuideDirectories(root, plans, revision);
    const url = 'https://github.com/tanaabased/canon/tree/' + revision + '/guides';
    for (const [name, source] of [
      ['demo.md', guide + examples],
      ['more.md', extra],
    ]) {
      const copy = readFileSync(path.join(local, 'guides', name), 'utf8');
      assert.equal(copy, source.replace('](./)', '](' + url + ')'));
    }
    assert.equal(readFileSync(original, 'utf8'), guide + examples);
    assert.equal(readFileSync(other, 'utf8'), extra);
  });

  it('should preserve the stamped input and reject a changed or missing portable file', () => {
    const plans = advisorGuides(root, directory, canon);
    assert.equal(plans[0].source, 'guides/docs-demo.md');
    const bundled = guide.replace('{{ canon_version }}', version);
    const file = path.join(local, 'guides/demo.md');
    const output = path.join(local, 'portable/demo.md');
    // Simulate the two materialized files after Codex Tools has stamped the guide.
    unlinkSync(file);
    writeFileSync(file, bundled);
    unlinkSync(path.join(local, 'guides/more.md'));
    writeFileSync(
      path.join(local, 'guides/more.md'),
      readFileSync(path.join(root, 'guides/more.md')),
    );
    processGuides(root, plans, revision, version, true);
    assert.equal(readFileSync(file, 'utf8'), bundled);
    assert.equal(
      readFileSync(output, 'utf8'),
      bundled.replace(
        './more.md',
        'https://github.com/tanaabased/canon/blob/' + revision + '/guides/more.md',
      ),
    );
    const prepared = advisorGuides(root, directory, canon, true);
    processGuides(root, prepared, revision, version);
    assert.throws(() => processGuides(root, prepared, 'v0.20.0', version), /differs/);
    writeFileSync(output, bundled);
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

  it('should keep the authoring guides and Skill Advisor source links valid', () => {
    const checkout = realpathSync(path.join(import.meta.dir, '..'));
    for (const file of ['docs-guide-authoring', 'docs-template-authoring', 'skill-authoring'])
      checkSourceGuide(checkout, 'guides/' + file + '.md');
    assert.equal(advisorGuides(checkout, 'skills/skill-advisor')[0].adoption, false);
  });
});
