import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  globSync,
  readFileSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import checkTemplate, { templateGlobs } from './check-template.js';

describe('template-validation/check-template', () => {
  it('should point every marked Canon template at the rendering workflow', () => {
    const workflow = 'skills/render-model-template/SKILL.md';
    assert.match(readFileSync(workflow, 'utf8'), /^## Workflow$/m);
    const link = 'https://github.com/tanaabased/canon/blob/main/' + workflow + '#workflow';
    for (const entry of globSync(templateGlobs, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const file = path.join(entry.parentPath, entry.name);
      const source = readFileSync(file, 'utf8');
      const marker = source.match(/^(# |\/\/ |)model-template: (\S+)$/m);
      if (!marker) continue;
      assert.equal(marker[2], entry.name, file);
      const start = marker[1] + 'model-template-';
      const fields = source.slice(marker.index).split('\n');
      assert.ok(fields[1].startsWith(start + 'partials:'), file);
      assert.equal(fields[2], start + 'instructions: ' + link, file);
    }
  });

  it('should allow direct copies and placeholders owned by other tools', () => {
    checkTemplate('notice.txt.mtpl.txt', 'Keep {{ canon_version }} and ${{ matrix.os }}.');
  });

  it('should accept literal starters and reject embedded rendering instructions', () => {
    const body = 'blank_issues_enabled: false\n';
    const check = (text) => checkTemplate('config.yml.mtpl.txt', text);
    check(body);
    assert.throws(
      () => check('--- BEGIN INSTRUCTIONS ---\nRead me.\n--- END INSTRUCTIONS ---\n' + body),
      /embedded instructions/,
    );
    assert.throws(() => check('--- END INSTRUCTIONS ---\n' + body), /embedded instructions/);
  });

  it('should allow adjacent fills, multiline instructions and repeated conditions', () => {
    const block = [
      '  {% if the standard applies %}',
      '  {% fill the standard ID from',
      '  the front matter %}{% fill the title %}',
      '  {% endif %}',
    ].join('\r\n');
    checkTemplate('guide.md.mtpl.txt', block + '\r\n' + block);
  });

  it('should accept the full destination filename followed by .mtpl.txt', () => {
    for (const file of [
      'guide.md.mtpl.txt',
      'note.txt.mtpl.txt',
      'LICENSE.mtpl.txt',
      '.gitignore.mtpl.txt',
      '.mcp.json.mtpl.txt',
    ])
      checkTemplate(file, 'Copy me');
    for (const file of [
      'guide.md',
      'guide.md.txt',
      'notes.txt',
      '.mtpl.txt',
      '..mtpl.txt',
      '...mtpl.txt',
      'guide..mtpl.txt',
    ])
      assert.throws(() => checkTemplate(file, 'Copy me'), /destination filename/);
  });

  it('should check a conditional partial with independent conditions and multiple fills', () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'canon-include-'));
    try {
      const parent = path.join(directory, 'parent.md.mtpl.txt');
      writeFileSync(
        path.join(directory, 'part.md.mtpl.txt'),
        '<!-- model-template-partial: part.md.mtpl.txt -->\n{% if requested %}\n{% fill title %} and {% fill description %}\n{% endif %}\n<!-- /model-template-partial -->',
      );
      const include = '  {% include part.md.mtpl.txt %}';
      checkTemplate(parent, ['{% if selected %}', include, '{% endif %}', include].join('\r\n'));
      checkTemplate(parent, '{% include ./part.md.mtpl.txt %}');
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });

  it('should omit partial comments only for strict JSON', () => {
    const check = (ext, body) =>
      checkTemplate(`parent.${ext}.mtpl.txt`, `{% include part.${ext}.mtpl.txt %}`, {
        readInclude: () => body,
      });
    check('json', '{"type":"command"}');
    assert.throws(() => check('md', 'No markers'), /Wrap the partial/);
    assert.throws(
      () =>
        check(
          'json',
          '// model-template-partial: part.json.mtpl.txt\n{}\n// /model-template-partial',
        ),
      /Omit partial comments/,
    );
  });

  it('should match parent instructions to named fills and conditions on either side of an include', () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'canon-parent-'));
    try {
      const parent = path.join(directory, 'parent.md.mtpl.txt');
      const child = path.join(directory, 'part.md.mtpl.txt');
      const source = [
        '# {% fill [title] the public name %}',
        '{% if selected %}',
        '{% include part.md.mtpl.txt %}',
        '{% endif %}',
        '{% if [show-credit] the credits apply %}',
        '## Credits',
        '{% endif %}',
      ].join('\n');
      const partial =
        '{% parent [title] Use the display name\nwith its emoji. %}\n{% parent [show-credit] Omit. %}\n<!-- model-template-partial: part.md.mtpl.txt -->\nBody\n<!-- /model-template-partial -->';
      writeFileSync(child, partial);
      checkTemplate(parent, source);
      checkTemplate(child, partial);
      assert.throws(
        () => checkTemplate(parent, source.replace('[show-credit]', '[footer]')),
        /part.md.mtpl.txt: line 3: Unknown parent target/,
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
      '{% if [id] show %}\n{% include part.md.mtpl.txt %}\n{% endif %}',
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
    ['an inline include', '## {% include part.md.mtpl.txt %}', /own line/],
    ['a multiline include', '{% include\npart.md.mtpl.txt %}', /relative/],
    ['an include with two paths', '{% include a.md.mtpl.txt b.md.mtpl.txt %}', /relative/],
    ['a plain text include', '{% include part.md.txt %}', /ending in \.mtpl\.txt/],
    ['an absolute include', '{% include /tmp/part.md.mtpl.txt %}', /relative/],
    ['a remote include', '{% include https://example.org/part.md.mtpl.txt %}', /relative/],
    ['an escaping include', '{% include sub/../../part.md.mtpl.txt %}', /relative/],
    ['a dynamic include', '{% include {{name}}.md.mtpl.txt %}', /relative/],
    ['a missing condition', '{% if %}', /Missing instruction/],
    ['an inline condition', 'title {% if present %}', /own line/],
    ['text after endif', '{% if present %}\n{% endif %} trailing', /own line/],
    ['arguments to endif', '{% if present %}\n{% endif present %}', /after endif/],
    ['a nested condition', '{% if a %}\n{% if b %}\n{% endif %}\n{% endif %}', /nest/],
    ['a stray endif', '{% endif %}', /Unmatched endif/],
    ['an unclosed condition', '{% if present %}\ntext', /Missing endif/],
  ]) {
    it('should reject ' + reason, () => {
      assert.throws(() => checkTemplate('guide.md.mtpl.txt', input), error);
    });
  }
});

describe('scripts/validate-template', () => {
  const command = path.resolve(import.meta.dir, '../scripts/validate-template.js');

  it('should check each declared include from the skill path and report errors in the partial', () => {
    const cwd = mkdtempSync(path.join(tmpdir(), 'canon-includes-'));
    const check = () =>
      spawnSync(process.execPath, [command, 'mirror/main.md.mtpl.txt'], { cwd, encoding: 'utf8' });
    try {
      mkdirSync(path.join(cwd, 'mirror'));
      const source = path.join(cwd, 'main.md.mtpl.txt');
      const part = path.join(cwd, 'part.md.mtpl.txt');
      writeFileSync(source, '{% if used %}\n{% include part.md.mtpl.txt %}\n{% endif %}');
      const body =
        '<!-- model-template-partial: part.md.mtpl.txt -->\n\nready to copy\n\n<!-- /model-template-partial -->';
      writeFileSync(part, body);
      symlinkSync(source, path.join(cwd, 'mirror/main.md.mtpl.txt'));
      assert.match(check().stderr, /main.md.mtpl.txt: line \d+: part.md.mtpl.txt: .*ENOENT/);
      symlinkSync(part, path.join(cwd, 'mirror/part.md.mtpl.txt'));
      assert.equal(check().status, 0);
      writeFileSync(part, 'Unmarked');
      assert.match(check().stderr, /model-template-partial/);
      writeFileSync(part, '# Title\n{% fill %}');
      assert.match(check().stderr, /line \d+: part.md.mtpl.txt: line 2: Missing instruction/);
      writeFileSync(part, '{% include main.md.mtpl.txt %}');
      assert.match(check().stderr, /part.md.mtpl.txt: line 1: .*cannot include/);
      writeFileSync(source, '{% include main.md.mtpl.txt %}');
      assert.match(check().stderr, /cannot include/);
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });

  it('should check shared templates and skill links by default', () => {
    const result = spawnSync(process.execPath, [command], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /^templates\/guide\.md\.mtpl\.txt passed$/m);
    assert.match(result.stdout, /^templates\/\.gitignore\.mtpl\.txt passed$/m);
    assert.match(result.stdout, /^templates\/LICENSE\.mtpl\.txt passed$/m);
    assert.match(result.stdout, /^skills\/task-author\/templates\/bug\.yml\.mtpl\.txt passed$/m);
  });

  it('should ignore ordinary text during discovery and reject it as an explicit template', () => {
    const cwd = mkdtempSync(path.join(tmpdir(), 'canon-text-'));
    try {
      for (const dir of ['templates', 'skills/demo/templates']) {
        mkdirSync(path.join(cwd, dir), { recursive: true });
        writeFileSync(path.join(cwd, dir, 'notes.txt'), 'plain text');
        writeFileSync(path.join(cwd, dir, '.example.md.txt'), '{% if missing %}');
      }
      const run = (...files) =>
        spawnSync(process.execPath, [command, ...files], { cwd, encoding: 'utf8' });
      const scan = run();
      assert.equal(scan.status, 0, scan.stderr);
      assert.equal(scan.stdout, '');
      const explicit = run('templates/notes.txt');
      assert.equal(explicit.status, 1);
      assert.match(explicit.stderr, /Append \.mtpl\.txt/);
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });

  it('should scan the calling project even when the validator lives elsewhere', () => {
    const cwd = mkdtempSync(path.join(tmpdir(), 'canon-templates-'));
    try {
      mkdirSync(path.join(cwd, 'templates'));
      writeFileSync(path.join(cwd, 'templates/local.md.mtpl.txt'), '{% if missing %}');
      mkdirSync(path.join(cwd, 'skills/demo/templates'), { recursive: true });
      writeFileSync(path.join(cwd, 'skills/demo/templates/.editorconfig.mtpl.txt'), '{% endif %}');
      const result = spawnSync(process.execPath, [command], { cwd, encoding: 'utf8' });
      assert.equal(result.status, 1);
      assert.match(result.stderr, /local\.md\.mtpl\.txt: line 1: .*endif/);
      assert.match(result.stderr, /\.editorconfig\.mtpl\.txt: line 1: .*endif/);
      assert.equal(result.stdout, '');
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });

  it('should report the failing line and renamed link while checking the remaining inputs', () => {
    const cwd = mkdtempSync(path.join(tmpdir(), 'canon-templates-'));
    try {
      writeFileSync(path.join(cwd, 'bad.md.mtpl.txt'), '# Title\n{% if missing %}\ncontent');
      writeFileSync(path.join(cwd, 'good.md.mtpl.txt'), '# Title');
      symlinkSync('good.md.mtpl.txt', path.join(cwd, 'alias.md.mtpl.txt'));
      const result = spawnSync(
        process.execPath,
        [command, 'bad.md.mtpl.txt', 'alias.md.mtpl.txt', 'good.md.mtpl.txt'],
        { cwd, encoding: 'utf8' },
      );
      assert.equal(result.status, 1);
      assert.match(result.stderr, /bad\.md\.mtpl\.txt: line 2: .*endif/);
      assert.match(result.stderr, /alias\.md\.mtpl\.txt: .*good\.md\.mtpl\.txt/);
      assert.equal(result.stdout.trim(), 'good.md.mtpl.txt passed');
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });
});
