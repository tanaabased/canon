import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  globSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  readlinkSync,
  realpathSync,
  rmSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { check } from 'prettier';

import prettierConfig from '../prettier.config.js';
import { checkSourceGuide } from '../lib/guide-validation.js';
import { skillResources, processResources, rewriteResources } from '../lib/portable-guides.js';
import advisorGuide from '../utils/advisor-guide.js';
import parseFrontmatter from '../utils/parse-skill-frontmatter.js';

describe('CANON guide distribution', () => {
  const directory = 'skills/demo-advisor';
  const canon = { externalize: [{ 'guides/demo.md': 'portable/demo.md' }] };
  const version = '0.20.0-3-gabc1234';
  const revision = 'a'.repeat(40);
  const guide = [
    '---',
    'status: needs-review',
    'tags: [docs]',
    '---',
    '<!--',
    'model-template: guide.md.mtpl.txt',
    'model-template-partials: []',
    '-->',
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
    'Read [the guide](./guides/demo.md) or `contributing/demo.md`.',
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

  it('should pin declared standards without inventory markers and keep local definitions', async () => {
    const source = 'standards/demo.md';
    const file = path.join(directory, source);
    const mirror = path.join(root, file);
    const text = [
      '## Tools',
      '',
      '[Proposal](../ideas/demo.md#overview)',
      '',
      '| Tool | Use | Skills | Guides |',
      '| --- | --- | --- | --- |',
      '| [Demo](../definitions/demo.md) | [Setup](../templates/demo.txt) | <ul><li>[$demo](../skills/demo-advisor/SKILL.md)</li></ul> | <ul><li>[Demo](../guides/docs-demo.md#rules)</li></ul> |',
    ].join('\n');
    for (const folder of ['standards', 'templates', 'definitions', 'ideas'])
      mkdirSync(path.join(root, folder));
    mkdirSync(path.dirname(mirror));
    writeFileSync(path.join(root, 'ideas/demo.md'), '## Overview');
    writeFileSync(path.join(root, 'templates/demo.txt'), 'demo');
    writeFileSync(path.join(root, 'definitions/demo.md'), 'demo');
    writeFileSync(path.join(root, source), text);
    symlinkSync('../../../' + source, mirror);
    mkdirSync(path.join(local, 'definitions'));
    writeFileSync(path.join(local, 'definitions/demo.md'), 'demo');
    const plans = skillResources(root, directory, { externalize: ['standards/*.md'] }).filter(
      (plan) => plan.standard,
    );
    rewriteResources(root, plans, revision);
    assert.equal(readFileSync(path.join(root, source), 'utf8'), text);
    const expected = text.replaceAll(
      /\(\.\.\/(skills|guides|ideas|templates)\//g,
      '(https://github.com/tanaabased/canon/blob/' + revision + '/$1/',
    );
    assert.equal(readFileSync(mirror, 'utf8'), expected);
    await processResources(root, plans, revision, version);
    writeFileSync(mirror, text);
    await assert.rejects(
      () => processResources(root, plans, revision, version),
      /resource differs/,
    );
  });

  it('should pin unbundled standards and references while keeping bundled links local', () => {
    for (const folder of ['standards', 'references']) {
      mkdirSync(path.join(root, folder));
      mkdirSync(path.join(local, folder));
      for (const name of ['local.md', 'remote.md'])
        writeFileSync(path.join(root, folder, name), '# Example');
      symlinkSync('../../../' + folder + '/local.md', path.join(local, folder, 'local.md'));
    }
    const file = 'standards/demo.md';
    const text = [
      '[local](./local.md) [other](./remote.md#example)',
      '[local](../references/local.md) [other](../references/remote.md#example)',
    ].join('\n');
    writeFileSync(path.join(root, file), text);
    symlinkSync('../../../' + file, path.join(local, file));
    const plans = skillResources(root, directory, { externalize: ['standards/*.md'] });
    rewriteResources(root, plans, revision);
    const base = 'https://github.com/tanaabased/canon/blob/' + revision;
    assert.equal(
      readFileSync(path.join(local, file), 'utf8'),
      '[local](./local.md) [other](' +
        base +
        '/standards/remote.md#example)\n' +
        '[local](../references/local.md) [other](' +
        base +
        '/references/remote.md#example)',
    );
  });

  it('should keep undeclared standards local even with inventory markers', () => {
    mkdirSync(path.join(root, 'standards'));
    mkdirSync(path.join(local, 'standards'));
    const text = '<!-- canon-section: inventory -->\n[demo](../guides/docs-demo.md)';
    writeFileSync(path.join(root, 'standards/demo.md'), text);
    const mirror = path.join(local, 'standards/demo.md');
    symlinkSync('../../../standards/demo.md', mirror);
    rewriteResources(root, skillResources(root, directory, canon), revision);
    assert.equal(readlinkSync(mirror), '../../../standards/demo.md');
    assert.equal(readFileSync(mirror, 'utf8'), text);
  });

  it('should rewrite in place and copy nested MARKDOWN without flattening names or stamping references', async () => {
    const refs = path.join(local, 'references');
    mkdirSync(path.join(refs, 'one'), { recursive: true });
    mkdirSync(path.join(refs, 'two'));
    const text = '[Read](../SKILL.md#workflow)';
    writeFileSync(path.join(refs, 'index.md'), text);
    for (const folder of ['one', 'two'])
      writeFileSync(path.join(refs, folder, 'demo.md'), '[See](../index.md)');
    const config = {
      externalize: ['references/index.md', { 'references/*/*.md': 'copies/{path}' }],
    };
    const plans = skillResources(root, directory, config).filter((plan) => plan.output);
    rewriteResources(root, plans, revision);
    await processResources(root, plans, revision, version, true);
    await processResources(root, plans, revision, version);
    const base = 'https://github.com/tanaabased/canon/blob/' + revision + '/' + directory;
    assert.equal(
      readFileSync(path.join(refs, 'index.md'), 'utf8'),
      '[Read](' + base + '/SKILL.md#workflow)',
    );
    for (const folder of ['one', 'two']) {
      assert.equal(readFileSync(path.join(refs, folder, 'demo.md'), 'utf8'), '[See](../index.md)');
      assert.equal(
        readFileSync(path.join(local, 'copies', folder, 'demo.md'), 'utf8'),
        '[See](' + base + '/references/index.md)',
      );
    }
  });

  it('should keep each adoption path aligned with the installed skill', async () => {
    const checkout = realpathSync(path.join(import.meta.dir, '..'));
    for (const id of readdirSync(path.join(checkout, 'skills'))) {
      const directory = 'skills/' + id;
      if (!id.endsWith('-advisor')) continue;
      const text = readFileSync(path.join(checkout, directory, 'SKILL.md'), 'utf8');
      const { canon } = await import('../' + directory + '/build.config.js');
      const plans = skillResources(checkout, directory, canon);
      const offered = advisorGuide(text, id);
      const outputs = plans.filter((p) => p.portable).map(({ file, output }) => [file, output]);
      const expected = offered.adoption
        ? offered.files.map((file) => [file, 'portable/' + path.basename(file)])
        : [];
      assert.deepEqual(outputs, expected, directory);
    }
  });

  it('should reject invalid outputs before overwriting sources or following a symlink', async () => {
    for (const dest of [
      'fixed.md',
      '../out/{path}',
      '/tmp/{basename}',
      'bad/{missing}.md',
      'guides/{basename}',
      'out/{basename}/../other.md',
    ]) {
      assert.throws(
        () => skillResources(root, directory, { externalize: [{ 'guides/*.md': dest }] }),
        /externalize/,
      );
    }
    const config = { externalize: [{ 'guides/*.md': 'copies/{basename}' }] };
    const plans = skillResources(root, directory, config);
    for (const { file, source } of plans) {
      unlinkSync(path.join(local, file));
      writeFileSync(path.join(local, file), readFileSync(path.join(root, source)));
    }
    symlinkSync('../../guides', path.join(local, 'copies'));
    await assert.rejects(
      () => processResources(root, plans, revision, version, true),
      /regular directory/,
    );
  });

  it('should mirror an inventory template locally and pin its link in the portable guide', async () => {
    const inventory = [
      '## Steps',
      'Choose files from the [inventory](#inventory).',
      '## Inventory',
      '| Destination | Template | When needed | Ownership |',
      '| --- | --- | --- | --- |',
      '| `demo.json` | [Config](../templates/demo.json.mtpl.txt) | Required for exports | `starter` |',
    ].join('\n');
    const file = path.join(root, 'guides/docs-demo.md');
    const source = guide.replace('## Rules', inventory + '\n## Rules');
    const renderer = 'skills/render-model-template/SKILL.md';
    mkdirSync(path.join(root, 'skills/render-model-template'));
    writeFileSync(path.join(root, renderer), '## Workflow');
    const template = 'templates/demo.json.mtpl.txt';
    mkdirSync(path.join(root, 'templates'));
    writeFileSync(path.join(root, template), '{}');
    writeFileSync(file, source);
    assert.throws(() => skillResources(root, directory, canon), /mirror/);
    mkdirSync(path.join(local, 'templates'));
    symlinkSync('../../../' + template, path.join(local, template));
    const plans = skillResources(root, directory, canon);
    for (const name of ['guides/demo.md', 'guides/more.md', template]) {
      const target = path.join(local, name);
      const bytes = readFileSync(target);
      unlinkSync(target);
      writeFileSync(target, bytes);
    }
    await processResources(root, plans, revision, version, true);
    const portable = readFileSync(path.join(local, 'portable/demo.md'), 'utf8');
    assert.ok(await check(portable, { ...prettierConfig, parser: 'markdown' }));
    assert.ok(portable.includes('[inventory](#inventory)'));
    assert.ok(
      portable.includes(
        'https://github.com/tanaabased/canon/blob/' + revision + '/' + renderer + '#workflow',
      ),
    );
    assert.ok(
      portable.includes('https://github.com/tanaabased/canon/blob/' + revision + '/' + template),
    );
    assert.equal(readFileSync(path.join(local, 'guides/demo.md'), 'utf8'), source);
    writeFileSync(file, guide + '\n' + inventory);
    assert.throws(() => checkSourceGuide(root, 'guides/docs-demo.md'), /template order/);
  });

  it('should require a linked directory inside the skill without copying its contents', () => {
    mkdirSync(path.join(root, 'examples'));
    writeFileSync(path.join(root, 'examples/extra.md'), 'Optional example');
    const source = guide + '\n\nBrowse [examples](../examples/).';
    writeFileSync(path.join(root, 'guides/docs-demo.md'), source);
    assert.throws(() => skillResources(root, directory, canon), /missing directory in the skill/);
    mkdirSync(path.join(local, 'examples'));
    writeFileSync(path.join(local, 'examples/local.md'), 'Bundled example');
    skillResources(root, directory, canon);
    assert.equal(readFileSync(path.join(local, 'guides/demo.md'), 'utf8'), source);
  });

  it('should stamp only the portable copy and reject stale or missing output', async () => {
    const plans = skillResources(root, directory, canon);
    assert.equal(plans[0].source, 'guides/docs-demo.md');
    const file = path.join(local, 'guides/demo.md');
    const output = path.join(local, 'portable/demo.md');
    // simulate the two materialized files after CODEX TOOLS has bundled the skill.
    unlinkSync(file);
    writeFileSync(file, guide);
    unlinkSync(path.join(local, 'guides/more.md'));
    writeFileSync(
      path.join(local, 'guides/more.md'),
      readFileSync(path.join(root, 'guides/more.md')),
    );
    await processResources(root, plans, revision, version, true);
    assert.equal(readFileSync(file, 'utf8'), guide);
    const portable = readFileSync(output, 'utf8');
    assert.ok(
      portable.includes(
        `managed-by: tanaab/canon\nsource: guides/docs-demo.md\nversion: '${version}'\n---`,
      ),
    );
    const base = 'https://github.com/tanaabased/canon/';
    assert.ok(portable.includes(base + 'blob/' + revision + '/guides/more.md#example'));
    assert.ok(portable.includes(base + 'tree/' + revision + '/guides)'));
    assert.ok(portable.includes('`[example](./)`'));
    const prepared = skillResources(root, directory, canon, true);
    assert.equal(prepared[0].source, 'guides/docs-demo.md');
    await processResources(root, prepared, revision, version);
    writeFileSync(output, portable.replace('managed-by: tanaab/canon\n', ''));
    await assert.rejects(() => processResources(root, prepared, revision, version), /differs/);
    writeFileSync(output, portable.replace('guides/docs-demo.md', 'guides/more.md'));
    assert.throws(() => skillResources(root, directory, canon, true), /does not match/);
    writeFileSync(output, portable.replace('guides/docs-demo.md', '../outside.md'));
    assert.throws(() => skillResources(root, directory, canon, true), /invalid Canon guide source/);
    writeFileSync(output, portable);
    await assert.rejects(() => processResources(root, prepared, 'v0.20.0', version), /differs/);
    await assert.rejects(() => processResources(root, prepared, revision, '0.20.1'), /differs/);
    await assert.rejects(
      () => processResources(root, prepared, revision, ''),
      /missing package version/,
    );
    writeFileSync(output, guide);
    await assert.rejects(() => processResources(root, prepared, revision, version), /differs/);
    unlinkSync(output);
    await assert.rejects(() => processResources(root, prepared, revision, version), /ENOENT/);
  });

  for (const type of ['advisor', 'operation', 'review', 'generic']) {
    it(
      'should export only declared guides for a ' + type + ' regardless of its workflow',
      async () => {
        writeFileSync(
          path.join(local, 'SKILL.md'),
          skill.split('## Workflow')[0].replace('type: advisor', 'type: ' + type),
        );
        const config = { externalize: [{ 'guides/{demo,more}.md': 'portable/{basename}' }] };
        writeFileSync(path.join(root, 'guides/internal.md'), guide);
        symlinkSync('../../../guides/internal.md', path.join(local, 'guides/internal.md'));
        const plans = skillResources(root, directory, config);
        for (const { file, source } of plans) {
          unlinkSync(path.join(local, file));
          writeFileSync(path.join(local, file), readFileSync(path.join(root, source)));
        }
        await processResources(root, plans, 'v0.20.0', '0.20.0', true);
        const folder = path.join(local, 'portable');
        assert.deepEqual(readdirSync(folder).sort(), ['demo.md', 'more.md']);
        const prepared = skillResources(root, directory, config, true);
        await processResources(root, prepared, 'v0.20.0', '0.20.0');
        assert.match(
          readFileSync(path.join(folder, 'demo.md'), 'utf8'),
          /blob\/v0.20.0\/guides\/more.md/,
        );
        writeFileSync(path.join(folder, 'internal.md'), guide);
        await assert.rejects(
          () => processResources(root, prepared, 'v0.20.0', '0.20.0'),
          /unexpected portable/,
        );
      },
    );
  }

  it('should check every bundled guide even when publisher metadata is missing', () => {
    writeFileSync(path.join(local, 'SKILL.md'), skill.replace('org: tanaab', 'owner: tanaab'));
    writeFileSync(path.join(local, 'guides/unlinked.md'), '# Unlinked guide');
    for (const config of [undefined, canon]) {
      assert.throws(
        () => skillResources(root, directory, config),
        /unlinked.md: expected a symlink/,
      );
    }
  });

  it('should reject a missing skill entrypoint', () => {
    rmSync(path.join(local, 'SKILL.md'));
    assert.throws(() => skillResources(root, directory, canon), /missing SKILL.md/);
  });

  it('should reject invalid declarations and missing resources without copying them', () => {
    assert.ok(skillResources(root, directory).every((plan) => !plan.portable));
    for (const config of [
      { externalize: 'guides/demo.md' },
      { externalize: [null] },
      { externalize: [{}] },
      { externalize: ['guides/*.md', { 'guides/demo.md': 'copy.md' }] },
      { externalize: ['guides/demo.md', 'guides/demo.md'] },
      { externalize: ['guides/other.md'] },
      { externalize: ['../other.md'] },
    ])
      assert.throws(() => skillResources(root, directory, config), /externalize/);
    unlinkSync(path.join(local, 'guides/more.md'));
    assert.throws(() => skillResources(root, directory, canon), /mirror/);
    writeFileSync(path.join(local, 'guides/more.md'), '# Example');
    assert.throws(() => skillResources(root, directory, canon), /mirror/);
  });

  it('should reject conflicting guide paths after a correct adoption offer', () => {
    for (const [before, after, error] of [
      [
        '## Search criteria',
        'Load `contributing/other.md`.\n## Search criteria',
        /Expected contributing\/demo.md/,
      ],
      ['Compare.', 'Compare with `portable/other.md`.', /Expected portable\/demo.md/],
    ]) {
      assert.throws(() => advisorGuide(skill.replace(before, after), 'demo-advisor'), error);
    }
  });

  it('should allow optional CANON guides without bundling their dependencies', () => {
    const url = 'https://github.com/tanaabased/canon/blob/main/guides/more.md#example';
    const followup = '\n\n## Related material\n\n- To try it, see [More](' + url + ').';
    const source = path.join(root, 'guides/docs-demo.md');
    const standalone = guide.replace('[the example](./more.md#example)', 'the result');
    unlinkSync(path.join(local, 'guides/more.md'));
    writeFileSync(source, standalone + followup);
    assert.doesNotThrow(() => skillResources(root, directory, canon));
    for (const invalid of [
      followup.replace('[More]', '![More]'),
      followup.replace('guides/more.md', 'templates/example.mtpl.txt'),
      followup + '\n\n## Notes\n\n[More](' + url + ')',
    ]) {
      writeFileSync(source, standalone + invalid);
      assert.throws(() => checkSourceGuide(root, 'guides/docs-demo.md'), /relative Canon/);
    }
  });

  it('should reject malformed guides, stale CANON links and missing files before building', () => {
    for (const [from, to, pattern] of [
      ['## Examples', '## Wrong', /template order/],
      ['Share a result.', '{% fill why %}', /instructions/],
      ['Share a result.', '{% include why.md.mtpl.txt %}', /instructions/],
      ['Share a result.', '{% parent [title] Use the public name. %}', /instructions/],
      ['needs-review', 'draft', /front matter/],
      ['status: needs-review', 'status: needs-review\nversion: 1', /only portable/],
      ['status: needs-review', 'status: needs-review\nmanaged-by: tanaab/canon', /only portable/],
      ['status: needs-review', 'status: needs-review\nsource: guides/demo.md', /only portable/],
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
    for (const id of [
      'skill-advisor',
      'changelog-advisor',
      'github-action-advisor',
      'readme-advisor',
      'guide-advisor',
      'markdown-card-advisor',
      'milestone-author',
      'standard-advisor',
      'standards-review',
      'template-advisor',
    ]) {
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

  it('should check the same project from every copy of the guide authoring instructions', async () => {
    const file = path.join(root, 'guides/docs-demo.md');
    const check = (directory) =>
      spawnSync(process.execPath, ['../scripts/validate-guide.js', file], {
        cwd: path.resolve(import.meta.dir, '..', directory),
        encoding: 'utf8',
      });
    const checkout = path.resolve(import.meta.dir, '..');
    const source = path.join(checkout, 'guides/docs-guide-authoring.md');
    const directories = ['guides'];
    for (const guide of globSync('skills/*/guides/*.md', { cwd: checkout })) {
      if (realpathSync(path.join(checkout, guide)) !== source) continue;
      const directory = path.dirname(guide);
      const { default: config } = await import(
        '../' + path.dirname(directory) + '/build.config.js'
      );
      assert.ok(
        config.entrypoints?.some((pattern) =>
          path.matchesGlob('scripts/validate-guide.js', pattern),
        ),
        guide,
      );
      directories.push(directory);
    }
    for (const directory of directories) {
      const valid = check(directory);
      assert.equal(valid.status, 0, valid.stderr);
      assert.equal(valid.stdout.trim(), file + ' passed');
    }
    unlinkSync(path.join(root, 'guides/more.md'));
    for (const directory of directories) {
      const broken = check(directory);
      assert.equal(broken.status, 1);
      assert.match(broken.stderr, /missing or out-of-tree link/);
    }
  });

  it('should mirror authoring resources without adopting internal guides', () => {
    const checkout = realpathSync(path.join(import.meta.dir, '..'));
    for (const kind of ['guide', 'standard', 'template']) {
      const directory = 'skills/' + kind + '-advisor';
      const plans = skillResources(checkout, directory);
      const primary = plans.find((plan) => plan.file === 'guides/' + kind + '.md');
      assert.equal(primary?.source, 'guides/docs-' + kind + '-authoring.md');
      assert.ok(plans.every((plan) => !plan.portable));
      assert.deepEqual(
        plans.filter((plan) => plan.guide),
        [primary],
      );
    }
    for (const name of readdirSync(path.join(checkout, 'standards')).filter((f) =>
      f.endsWith('.md'),
    )) {
      assert.equal(
        realpathSync(path.join(checkout, 'skills/guide-advisor/standards', name)),
        path.join(checkout, 'standards', name),
      );
    }
  });

  it('should bundle each shared validator at the path its primary guides use', async () => {
    const checkout = realpathSync(path.join(import.meta.dir, '..'));
    for (const kind of ['guide', 'template', 'skill']) {
      const directory = 'skills/' + kind + '-advisor';
      const script = 'scripts/validate-' + kind + '.js';
      const mirror = path.join(checkout, directory, script);
      assert.ok(!path.isAbsolute(readlinkSync(mirror)));
      assert.equal(realpathSync(mirror), path.join(checkout, script));
      const { default: config } = await import('../' + directory + '/build.config.js');
      assert.ok(config.entrypoints.includes(script), directory);
      const { files } = advisorGuide(
        readFileSync(path.join(checkout, directory, 'SKILL.md'), 'utf8'),
        kind + '-advisor',
      );
      for (const { source, file } of skillResources(checkout, directory)) {
        if (!files.includes(file)) continue;
        const guide = readFileSync(path.join(checkout, source), 'utf8');
        const relative = '../' + script;
        const command = guide.split('\n').find((line) => line.startsWith('bun ' + relative + ' '));
        assert.ok(command?.includes('"$target"'), source);
        for (const location of [source, path.join(directory, file)]) {
          const entry = path.resolve(checkout, path.dirname(location), relative);
          assert.equal(realpathSync(entry), path.join(checkout, script));
        }
      }
    }
  });

  it('should keep the authoring guides and SKILL ADVISOR source links valid', () => {
    const checkout = realpathSync(path.join(import.meta.dir, '..'));
    for (const file of ['docs-guide-authoring', 'docs-template-authoring', 'skill-authoring'])
      checkSourceGuide(checkout, 'guides/' + file + '.md');
    const plans = skillResources(checkout, 'skills/skill-advisor');
    assert.deepEqual(
      plans
        .filter((plan) => plan.guide)
        .map((plan) => plan.file)
        .sort(),
      [
        'guides/code-tool-updates.md',
        'guides/docs-guide-authoring.md',
        'guides/docs-readme.md',
        'guides/skill-advisor-authoring.md',
        'guides/skill-authoring.md',
        'guides/skill-generic-authoring.md',
        'guides/skill-operation-authoring.md',
        'guides/skill-packaging.md',
        'guides/skill-review-authoring.md',
      ],
    );
    assert.ok(plans.every((plan) => !plan.portable));
    const selected = skillResources(checkout, 'skills/skill-advisor', {
      externalize: [{ 'guides/skill-packaging.md': 'portable/skill-packaging.md' }],
    });
    assert.deepEqual(
      selected.filter((plan) => plan.portable).map((plan) => plan.file),
      ['guides/skill-packaging.md'],
    );
  });
});
