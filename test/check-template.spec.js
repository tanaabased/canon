import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import processing from '../templates/template-instructions.md' with { type: 'text' };
import { instructionHeader } from '../utils/template-format.js';
import checkTemplate from '../utils/check-template.js';

describe('utils/check-template', () => {
  it('should allow direct copies and placeholders owned by other tools', () => {
    checkTemplate('notice.txt.txt', 'Keep {{ canon_version }} and ${{ matrix.os }}.');
  });

  it('should require shared instructions even when a standalone body has no directives', () => {
    const instructions = instructionHeader(processing);
    const body = 'blank_issues_enabled: false\n';
    const check = (text) => checkTemplate('config.yml.txt', text, { instructions });
    assert.throws(() => check(body), /Missing or stale/);
    assert.throws(
      () => check(instructionHeader('Different instructions.') + body),
      /Missing or stale/,
    );
    check(instructions + body);
  });

  it('should allow adjacent fills, multiline instructions and repeated conditions', () => {
    const block = [
      '  {% if the standard applies %}',
      '  {% fill the standard ID from',
      '  the front matter %}{% fill the title %}',
      '  {% endif %}',
    ].join('\r\n');
    checkTemplate('guide.md.txt', block + '\r\n' + block);
  });

  it('should require a base name, native extension and final txt suffix', () => {
    for (const file of ['guide.md', 'guide.txt', 'guide..txt', '.md.txt'])
      assert.throws(() => checkTemplate(file, 'Copy me'), /native-extension/);
  });

  it('should check a conditional partial with independent conditions and multiple fills', () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'canon-include-'));
    try {
      const parent = path.join(directory, 'parent.md.txt');
      writeFileSync(
        path.join(directory, 'part.md.txt'),
        '{% if requested %}\n{% fill title %} and {% fill description %}\n{% endif %}',
      );
      const include = '  {% include part.md.txt %}';
      checkTemplate(parent, ['{% if selected %}', include, '{% endif %}', include].join('\r\n'));
      checkTemplate(parent, '{% include ./part.md.txt %}');
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });

  it('should match parent instructions to named fills and conditions on either side of an include', () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'canon-parent-'));
    try {
      const parent = path.join(directory, 'parent.md.txt');
      const child = path.join(directory, 'part.md.txt');
      const source = [
        '# {% fill [title] the public name %}',
        '{% if selected %}',
        '{% include part.md.txt %}',
        '{% endif %}',
        '{% if [show-credit] the credits apply %}',
        '## Credits',
        '{% endif %}',
      ].join('\n');
      const partial =
        '{% parent [title] Use the display name\nwith its emoji. %}\n{% parent [show-credit] Omit. %}\nBody';
      writeFileSync(child, partial);
      checkTemplate(parent, source);
      checkTemplate(child, partial);
      assert.throws(
        () => checkTemplate(parent, source.replace('[show-credit]', '[footer]')),
        /part.md.txt: line 3: Unknown parent target/,
      );
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });

  for (const [reason, input, error] of [
    ['a parent instruction without a target', '{% parent omit %}', /target-name/],
    ['an empty parent instruction', '{% parent [title] %}', /target-name/],
    ['an invalid target name', '{% fill [Title] name %}', /target-name/],
    ['a late parent instruction', 'Body\n{% parent [title] name %}', /start of the partial/],
    ['an inline parent instruction', '{% parent [title] name %} body', /own line/],
    [
      'duplicate parent instructions',
      '{% parent [id] one %}\n{% parent [id] two %}',
      /Duplicate target/,
    ],
    [
      'a duplicate target',
      '{% fill [id] one %}\n{% if [id] two %}\n{% endif %}',
      /Duplicate target/,
    ],
    [
      'a selectable include controlled by a target',
      '{% if [id] show %}\n{% include part.md.txt %}\n{% endif %}',
      /cannot select an include/,
    ],
    ['an unclosed directive', '{% fill a name', /closing delimiter/],
    ['a stray closing delimiter', 'title %}', /Unexpected closing/],
    ['a directive inside a fill', '{% fill {% fill a name %} %}', /previous directive/],
    ['missing delimiter spacing', '{%fill a name%}', /one space/],
    ['extra delimiter spacing', '{% fill a name  %}', /one space/],
    ['an unsupported verb', '{% else %}', /Expected fill/],
    ['an empty fill', '{% fill   %}', /Missing instruction/],
    ['an empty include', '{% include %}', /Missing instruction/],
    ['an inline include', '## {% include part.md.txt %}', /own line/],
    ['a multiline include', '{% include\npart.md.txt %}', /relative/],
    ['an include with two paths', '{% include a.md.txt b.md.txt %}', /relative/],
    ['a non-template include', '{% include part.md %}', /native-extension/],
    ['an absolute include', '{% include /tmp/part.md.txt %}', /relative/],
    ['a remote include', '{% include https://example.org/part.md.txt %}', /relative/],
    ['an escaping include', '{% include sub/../../part.md.txt %}', /relative/],
    ['a dynamic include', '{% include {{name}}.md.txt %}', /relative/],
    ['a missing condition', '{% if %}', /Missing instruction/],
    ['an inline condition', 'title {% if present %}', /own line/],
    ['text after endif', '{% if present %}\n{% endif %} trailing', /own line/],
    ['arguments to endif', '{% if present %}\n{% endif present %}', /after endif/],
    ['a nested condition', '{% if a %}\n{% if b %}\n{% endif %}\n{% endif %}', /nest/],
    ['a stray endif', '{% endif %}', /Unmatched endif/],
    ['an unclosed condition', '{% if present %}\ntext', /Missing endif/],
  ]) {
    it('should reject ' + reason, () => {
      assert.throws(() => checkTemplate('guide.md.txt', input), error);
    });
  }
});

describe('scripts/validate-template', () => {
  const command = path.resolve(import.meta.dir, '../scripts/validate-template.js');

  it('should check each declared include from the skill path and report errors in the partial', () => {
    const cwd = mkdtempSync(path.join(tmpdir(), 'canon-includes-'));
    const check = () =>
      spawnSync(process.execPath, [command, 'mirror/main.md.txt'], { cwd, encoding: 'utf8' });
    try {
      mkdirSync(path.join(cwd, 'mirror'));
      const source = path.join(cwd, 'main.md.txt');
      const part = path.join(cwd, 'part.md.txt');
      const header = instructionHeader(processing);
      writeFileSync(source, header + '{% if used %}\n{% include part.md.txt %}\n{% endif %}');
      const body =
        '<!-- canon-partial: part.md.txt -->\n\nready to copy\n\n<!-- /canon-partial -->';
      writeFileSync(part, body);
      symlinkSync(source, path.join(cwd, 'mirror/main.md.txt'));
      assert.match(check().stderr, /main.md.txt: line \d+: part.md.txt: .*ENOENT/);
      symlinkSync(part, path.join(cwd, 'mirror/part.md.txt'));
      assert.match(check().stderr, /part.md.txt: Missing or stale instructions/);
      writeFileSync(part, instructionHeader('Outdated.') + body);
      assert.match(check().stderr, /part.md.txt: Missing or stale instructions/);
      writeFileSync(part, header + body);
      assert.equal(check().status, 0);
      writeFileSync(part, '# Title\n{% fill %}');
      assert.match(check().stderr, /line \d+: part.md.txt: line 2: Missing instruction/);
      writeFileSync(part, '{% include main.md.txt %}');
      assert.match(check().stderr, /part.md.txt: line 1: .*cannot include/);
      writeFileSync(source, header + '{% include main.md.txt %}');
      assert.match(check().stderr, /cannot include/);
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });

  it('should check shared templates and skill links by default', () => {
    const result = spawnSync(process.execPath, [command], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /^templates\/guide\.md\.txt passed$/m);
    assert.match(result.stdout, /^skills\/task-author\/templates\/bug\.yml\.txt passed$/m);
  });

  it('should scan the calling project even when the validator lives elsewhere', () => {
    const cwd = mkdtempSync(path.join(tmpdir(), 'canon-templates-'));
    try {
      mkdirSync(path.join(cwd, 'templates'));
      writeFileSync(path.join(cwd, 'templates/local.md.txt'), '{% if missing %}');
      const result = spawnSync(process.execPath, [command], { cwd, encoding: 'utf8' });
      assert.equal(result.status, 1);
      assert.match(result.stderr, /local\.md\.txt: line 1: .*endif/);
      assert.equal(result.stdout, '');
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });

  it('should report the failing line and renamed link while checking the remaining inputs', () => {
    const cwd = mkdtempSync(path.join(tmpdir(), 'canon-templates-'));
    try {
      writeFileSync(path.join(cwd, 'bad.md.txt'), '# Title\n{% if missing %}\ncontent');
      writeFileSync(path.join(cwd, 'good.md.txt'), instructionHeader(processing) + '# Title');
      symlinkSync('good.md.txt', path.join(cwd, 'alias.md.txt'));
      const result = spawnSync(
        process.execPath,
        [command, 'bad.md.txt', 'alias.md.txt', 'good.md.txt'],
        { cwd, encoding: 'utf8' },
      );
      assert.equal(result.status, 1);
      assert.match(result.stderr, /bad\.md\.txt: line 2: .*endif/);
      assert.match(result.stderr, /alias\.md\.txt: .*good\.md\.txt/);
      assert.equal(result.stdout.trim(), 'good.md.txt passed');
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });
});
