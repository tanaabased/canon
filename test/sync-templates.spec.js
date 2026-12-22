import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { reconcile } from '../lib/sync-templates.js';

const header = '--- BEGIN INSTRUCTIONS ---\nCopy the body.\n--- END INSTRUCTIONS ---\n\n';
const name = 'steps.md.mtpl.txt';
const wrap = (body) =>
  '<!-- model-template-partial: ' +
  name +
  ' -->\n\n' +
  body +
  '\n\n<!-- /model-template-partial -->';
const fixed = wrap('Shared instructions');
const parts = new Map([[name, fixed]]);

describe('guided template synchronization', () => {
  it('should replace only intact fixed copies and preserve surrounding text and fenced examples', () => {
    const example = '~~~md\n' + wrap('example') + '\n~~~\n';
    const old = wrap('Old');
    const draft = example + old + '\nMiddle\n' + old + '\nFooter';
    const updated = reconcile(draft, [name, name], parts, () => old);
    assert.equal(updated, draft.replaceAll(old, fixed));
    assert.equal(reconcile(updated, [name, name], parts), updated);
    assert.throws(() => reconcile(old, [name], parts), /Stale/);
    assert.throws(() => reconcile(wrap('local'), [name], parts, () => old), /Local edits/);
    assert.throws(() => reconcile(old, [name], parts, () => null), /unavailable baseline/);
  });

  it('should leave rendered values and parent changes for review and allow empty conditional results', () => {
    const source = '{% parent [title] Use the project name. %}\n' + wrap('{% fill the price %}');
    const variants = new Map([[name, source]]);
    const page = '# Orbit\n' + wrap('$15');
    assert.equal(reconcile(page, [name], variants), page);
    assert.throws(() => reconcile('', [name], variants), /Missing/);
    variants.set(name, wrap('{% if enabled %}\nOptional\n{% endif %}'));
    assert.equal(reconcile('', [name], variants), '');
  });

  it('should reject broken boundaries, repeated copies and unknown selections', () => {
    assert.throws(() => reconcile(wrap(fixed), [name], parts), /Nested/);
    assert.throws(() => reconcile(fixed.split('<!-- /')[0], [name], parts), /closing/);
    assert.throws(() => reconcile('<!-- /model-template-partial -->', [], parts), /Unmatched/);
    assert.throws(() => reconcile(fixed, [], parts), /Unexpected/);
    assert.throws(() => reconcile(fixed, ['../bad.md.mtpl.txt'], parts), /Unknown/);
    assert.throws(() => reconcile(fixed + '\n' + fixed, [name], parts), /Unexpected/);
  });

  it('should keep quoted instructions and reject leaked boundaries outside code examples', () => {
    const examples = [
      'Use `--- BEGIN INSTRUCTIONS ---` on its own line.',
      '```text\n' + header + '```',
      '~~~\n' + header + '~~~',
      header
        .trim()
        .split('\n')
        .map((line) => '    ' + line)
        .join('\n'),
    ].join('\n\n');
    assert.equal(reconcile(examples, [], parts), examples);
    for (const leak of [header, '--- BEGIN INSTRUCTIONS ---\n', '--- END INSTRUCTIONS ---\r\n']) {
      assert.throws(
        () => reconcile(examples + '\n\n' + leak, [], parts),
        /Leaked template instructions/,
      );
    }
  });

  it('should preserve template sources and protect edited copies without a baseline', () => {
    const cwd = mkdtempSync(path.join(tmpdir(), 'canon-sync-'));
    const run = (...args) =>
      spawnSync(
        process.execPath,
        [path.resolve(import.meta.dir, '../bin/sync-templates.js'), ...args],
        { cwd, encoding: 'utf8' },
      );
    const save = (file, text) => writeFileSync(path.join(cwd, file), text);
    const read = (file) => readFileSync(path.join(cwd, file), 'utf8');
    try {
      mkdirSync(path.join(cwd, 'templates'));
      const file = 'templates/example.md.mtpl.txt';
      const body = '---\ntitle: {% fill title %}\n---\n{% include steps.md.mtpl.txt %}\n';
      save(file, body);
      save('templates/' + name, fixed);
      save('templates/raw.yml.mtpl.txt', '\n\nenabled: true\n');
      save('templates/.bun-version.mtpl.txt', '1.4.x\n');
      save('templates/LICENSE.mtpl.txt', 'MIT License\n');
      save('templates/notes.txt', 'Leave this alone.\n');
      save('templates/.example.md.txt', '{% if unfinished %}');
      assert.equal(run('--check').status, 0);
      assert.equal(read(file), body);
      assert.equal(run().status, 0);
      assert.equal(read(file), body);
      assert.equal(read('templates/' + name), fixed);
      const rendered =
        '<!--\nmodel-template: example.md.mtpl.txt\nmodel-template-partials: [steps.md.mtpl.txt]\n-->\n' +
        fixed;
      save('example.md', rendered);
      save('example.md', rendered.replace('Shared instructions', 'Old instructions'));
      assert.equal(run('--check').status, 1);
      assert.match(read('example.md'), /Old instructions/);
      assert.equal(run().status, 1);
      assert.match(read('example.md'), /Old instructions/);
      save('example.md', rendered);
      assert.equal(read('templates/.bun-version.mtpl.txt'), '1.4.x\n');
      assert.equal(read('templates/LICENSE.mtpl.txt'), 'MIT License\n');
      assert.equal(read('templates/raw.yml.mtpl.txt'), '\n\nenabled: true\n');
      assert.equal(run('--check').status, 0);
      assert.equal(run().stdout, '');
      assert.equal(read('templates/notes.txt'), 'Leave this alone.\n');
      assert.equal(read('templates/.example.md.txt'), '{% if unfinished %}');
      for (const leaked of [header + rendered, rendered + '\n--- END INSTRUCTIONS ---\n']) {
        save('example.md', leaked);
        for (const args of [['--check'], []]) {
          const result = run(...args);
          assert.equal(result.status, 1);
          assert.match(result.stderr, /example\.md: line \d+: Leaked template instructions/);
          assert.equal(read('example.md'), leaked);
        }
      }
      save('example.md', rendered);
      mkdirSync(path.join(cwd, 'standards'));
      save('standards/example.md', header + rendered);
      assert.match(
        run('--check').stderr,
        /standards\/example\.md: line 1: Leaked template instructions/,
      );
      save('standards/example.md', rendered);
      assert.equal(run('--check').status, 0);
      const missing = rendered.replace(fixed, '').replace('[' + name + ']', '[]');
      save('example.md', missing);
      for (const args of [['--check'], []]) {
        assert.match(run(...args).stderr, /Missing or misplaced required partial steps/);
        assert.equal(read('example.md'), missing);
      }
      save('example.md', rendered);
      save('templates/' + name, 'no markers');
      assert.match(run('--check').stderr, /model-template-partial/);
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });
});
