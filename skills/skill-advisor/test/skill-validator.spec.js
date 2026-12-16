import assert from 'node:assert/strict';
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { skillTypes } from '../lib/skill-contract.js';
import { validateSkillDir } from '../lib/skill-validator.js';
import extractTopLevelSkillHeadings from '../../../utils/extract-top-level-skill-headings.js';

const advisor = fileURLToPath(new URL('../', import.meta.url));
const read = (file) => readFile(path.join(advisor, file), 'utf8');

describe('skill advisor validation', () => {
  let root;
  let dir;
  let example;
  let companion;
  let readme;

  beforeEach(async () => {
    root = await mkdtemp(path.join(os.tmpdir(), 'canon-skills-'));
    dir = path.join(root, 'issue-summary');
    const guide = await read('guides/skill-authoring.md');
    example = guide.split('```markdown\n')[1].split('```')[0];
    readme = guide.split('```markdown\n')[2].split('```')[0];
    companion = guide.split('```yaml\n')[1].split('```')[0];
  });

  afterEach(async () => {
    await rm(root, { recursive: true, force: true });
  });

  async function writeSkill(content = example, host = companion) {
    await mkdir(path.join(dir, 'agents'), { recursive: true });
    await mkdir(path.join(dir, 'assets'), { recursive: true });
    await writeFile(path.join(dir, 'SKILL.md'), content);
    await writeFile(path.join(dir, 'README.md'), readme);
    await writeFile(path.join(dir, 'agents/openai.yaml'), host);
    for (const icon of ['icon-small.svg', 'icon-large.png']) {
      await copyFile(path.join(advisor, 'assets', icon), path.join(dir, 'assets', icon));
    }
  }

  async function check(options = {}) {
    return (await validateSkillDir(dir, { container: 'codex-plugin', ...options })).errors;
  }

  it('should accept the portable guide example without an installed generator', async () => {
    await writeSkill();
    assert.deepEqual(await check(), []);
    assert.deepEqual((await validateSkillDir(advisor)).errors, []);
  });

  it('should require a filled-in readme for a migrated skill', async () => {
    await writeSkill();
    const file = path.join(dir, 'README.md');
    assert.deepEqual((await validateSkillDir(advisor)).warnings, []);
    await writeFile(file, await read('templates/skill-readme.md.txt'));
    assert.match((await check()).join(), /Unresolved placeholders in README.md/);
    await writeFile(file, '  ');
    assert.match((await check()).join(), /Missing or empty skill README.md/);
    await rm(file);
    assert.match((await check()).join(), /Missing or empty skill README.md/);
  });

  it('should preserve a custom namespace, publisher and branding during validation', async () => {
    const content = example
      .replace('tanaab-issue-summary', 'custom-tools-issue-summary')
      .replace('org: tanaab', 'org: pirog')
      .replace('🤖', '🐙');
    const host = companion
      .replace('tanaab-issue-summary', 'custom-tools-issue-summary')
      .replace('#db2777', '#123456');
    await writeSkill(content, host);
    const options = { org: 'pirog', namespace: 'custom-tools', container: 'openclaw-plugin' };
    assert.deepEqual(await check(options), []);
    assert.match((await check({ namespace: 'custom-tools' })).join(), /metadata.org/);
    assert.equal(await readFile(path.join(dir, 'agents/openai.yaml'), 'utf8'), host);
    assert.equal(await readFile(path.join(dir, 'SKILL.md'), 'utf8'), content);
    dir = path.join(root, 'custom-tools-issue-summary');
    await writeSkill(content, host);
    assert.deepEqual(await check({ ...options, container: 'standalone' }), []);
    assert.match((await check(options)).join(), /omit the public namespace/);
  });

  it('should accept all four template shapes and reject omitted required sections', async () => {
    assert.deepEqual([...skillTypes.keys()].sort(), ['advisor', 'generic', 'operation', 'review']);
    for (const [type, contract] of skillTypes) {
      const name = type === 'advisor' ? 'issue-summary-advisor' : 'issue-summary';
      dir = path.join(root, name);
      assert.ok(
        (await read('templates/skill-' + type + '.md.txt')).includes('  type: ' + type + '\n'),
      );
      const required = {
        advisor: ['Modes', 'Workflow', 'Search criteria', 'Review', 'Normalize'],
        operation: ['Modes', 'Target and inputs', 'Workflow', 'Verification'],
        review: ['Modes', 'Scope', 'Method', 'Review'],
        generic: ['Modes', 'Workflow'],
      };
      const body = required[type]
        .map((heading) => '## ' + heading + '\n\nCheck the issue.')
        .join('\n\n');
      const header = example
        .split('# Issue Summary')[0]
        .replace('tanaab-issue-summary', 'tanaab-' + name)
        .replace('type: operation', 'type: ' + type)
        .replace('🤖', contract.emoji);
      let skill = header + '# Issue Summary\n\n' + body;
      if (type === 'advisor') {
        skill = skill.replace(
          '## Workflow\n\nCheck the issue.',
          '## Workflow\n\nRead the [guide](./guides/summary.md).',
        );
        await mkdir(path.join(dir, 'guides'), { recursive: true });
        await writeFile(
          path.join(dir, 'guides/summary.md'),
          '---\nstandard: work\nowner: work\ntags: [work, issues]\n---\n# Summarize issues\n## Rules\nCite evidence.',
        );
      }
      const host = companion.replace('tanaab-issue-summary', 'tanaab-' + name);
      await writeSkill(skill, host);
      assert.deepEqual(await check(), [], type);
      if (type === 'advisor') {
        await writeSkill(skill.replace('## Search criteria\n\nCheck the issue.\n\n', ''), host);
        assert.match((await check()).join(), /template order/);
      }
      await writeSkill(skill.replace(contract.order[1], '## Incorrect'), host);
      assert.match((await check()).join(), /template order/);
    }
  });

  it('should keep type artwork and emoji consistent with the standard', async () => {
    const standard = await read('../../standards/skills.md');
    const guide = await read('guides/skill-authoring.md');
    for (const [type, contract] of skillTypes) {
      const row = standard.split('\n').find((line) => line.startsWith('| `' + type + '`'));
      const color = row.match(/#[a-f0-9]{6}/)[0];
      assert.ok(row.includes(contract.emoji));
      assert.ok(guide.includes(contract.emoji + ' `' + color + '`'));
      const icon = await read('../../assets/composer-' + type + '.svg');
      assert.equal(
        icon,
        (await read('../../assets/composer-icon.svg')).replaceAll('currentColor', color),
      );
    }
  });

  it('should reject incomplete metadata, unresolved tokens and invalid topic tags', async () => {
    for (const [from, to, reason] of [
      ['org: tanaab', 'org: pirog', /metadata.org/],
      ['org: tanaab', '', /metadata.org/],
      ['owner: work', 'owner: Bad ID', /metadata.owner/],
      ['status: needs-review', 'status: ready', /metadata.status/],
      ['[work, issues]', '[issues, work]', /first tag/],
      ['[work, issues]', '[work, work]', /unique/],
      ['[work, issues]', '[work, 3]', /unique/],
      ['🤖', '🦉', /emoji/],
      ['type: operation', 'type: workflow', /metadata.type/],
      ['Read the issue', '{{ action }} the issue', /placeholders/],
      ['Read the issue', '{% fill the action %} the issue', /placeholders/],
      ['name: tanaab-issue-summary', 'name: [broken]', /kebab-case/],
    ]) {
      await writeSkill(example.replace(from, to));
      assert.match((await check()).join(), reason);
    }
  });

  async function advisorFixture() {
    const skill = await read('SKILL.md');
    return skill.replace(
      /## Workflow\n[\s\S]*?\n## Search criteria/,
      '## Workflow\n\nRead [the guide](./guides/skill.md).\n\n## Search criteria',
    );
  }

  it('should report broken links, empty guides and missing guide topics', async () => {
    dir = path.join(root, 'skill-advisor');
    const content = await advisorFixture();
    await writeSkill(content, await read('agents/openai.yaml'));
    assert.match((await check()).join(), /Broken relative link/);
    await mkdir(path.join(dir, 'guides'));
    const file = path.join(dir, 'guides/skill.md');
    await writeFile(file, '');
    assert.match((await check()).join(), /incomplete advisor guide/);
    const guide =
      (await read('guides/skill-authoring.md')).split('## Steps')[0] + '## Rules\nUse a guide.\n';
    await mkdir(path.join(dir, 'standards'));
    await copyFile(
      path.join(advisor, 'standards/skills.md'),
      path.join(dir, 'standards/skills.md'),
    );
    await writeFile(file, guide + '\n[Missing](./missing.md)');
    assert.match((await check()).join(), /Broken relative link in guides/);
    await writeFile(file, guide + '\nUnresolved: {{ canon_version }}');
    assert.match((await check()).join(), /Unresolved placeholders.*canon_version/);
    await writeFile(file, guide.replace('discovery, adoption', 'discovery, adoption, extra'));
    assert.match((await check()).join(), /guide topics/);
  });

  it('should keep the fixed advisor sections verbatim in skill advisor and reuse the review method', async () => {
    const template = await read('templates/skill-advisor.md.txt');
    const skill = await read('SKILL.md');
    const reviewer = await read('templates/skill-review.md.txt');
    function section(text, heading) {
      return text
        .split('## ' + heading + '\n')[1]
        .split(/\n(?:## |\{%\s*if\s)/)[0]
        .trim();
    }
    for (const heading of ['Modes', 'Review', 'Normalize']) {
      assert.equal(section(skill, heading), section(template, heading));
    }
    assert.equal(section(reviewer, 'Review'), section(template, 'Review'));
    assert.ok(!skill.includes('contributors/'));
  });

  it('should support optional adoption only with a matching path and both sections', async () => {
    dir = path.join(root, 'skill-advisor');
    const skill = await advisorFixture();
    const host = await read('agents/openai.yaml');
    await writeSkill(skill, host);
    await mkdir(path.join(dir, 'guides'));
    const guide =
      (await read('guides/skill-authoring.md')).split('## Steps')[0] + '## Rules\nUse a guide.\n';
    const file = path.join(dir, 'guides/skill.md');
    await mkdir(path.join(dir, 'standards'));
    await copyFile(
      path.join(advisor, 'standards/skills.md'),
      path.join(dir, 'standards/skills.md'),
    );
    await writeFile(file, guide);
    assert.deepEqual(await check(), []);
    const local = skill.replace(
      'Read [the guide]',
      'Prefer `contributors/skill.md`. Read [the guide]',
    );
    const adopted =
      local +
      '\n## Adopt the guide\n\nCopy `portable/skill.md`.\n\n## Update the guide\n\nCompare first.\n';
    for (const invalid of [
      local,
      adopted.split('## Update the guide')[0],
      adopted.replace('contributors/skill.md', 'contributors/other.md'),
    ]) {
      await writeSkill(invalid, host);
      assert.match((await check()).join(), /Keep Adopt the guide/);
    }
    await writeSkill(adopted, host);
    assert.deepEqual(await check(), []);
    await writeFile(file, guide + '\n[Skill](../SKILL.md)');
    assert.deepEqual(await check(), []);
    await writeSkill(adopted.replace('portable/skill.md', 'guides/skill.md'), host);
    assert.match((await check()).join(), /portable\/skill.md/);
    await writeSkill(skill, host);
    assert.deepEqual(await check(), []);
  });

  it('should check prompt identity, artwork paths and real host inputs', async () => {
    for (const [from, to, reason] of [
      ['$tanaab-issue-summary', '$tanaab-issue-summary-extra', /default_prompt/],
      ['icon-small.svg', 'no.svg', /missing file/],
      ['#db2777', '{{ brand_color }}', /placeholders/],
      ['#db2777', 'pink', /hexadecimal/],
    ]) {
      await writeSkill(example, companion.replace(from, to));
      assert.match((await check()).join(), reason);
    }
  });

  it('should keep legacy publisher tags separate from current editorial ownership', async () => {
    const legacy = example.replace(
      / {2}type: operation[\s\S]*? {2}openclaw:/,
      '  type: integration\n  owner: tanaab\n  tags: [tanaab, integration, work]\n  openclaw:',
    );
    await writeSkill(legacy);
    await rm(path.join(dir, 'README.md'));
    assert.deepEqual(await check(), []);
    await writeSkill(legacy.replace('integration, work', 'integration, pirog'));
    assert.match((await check()).join(), /Legacy tags/);
  });

  it('should ignore yaml notes, multiline author comments and fenced headings', () => {
    assert.deepEqual(
      extractTopLevelSkillHeadings(
        '---\n# comment\n---\n# Skill\n<!--\n## Ignore\n-->\n~~~\n## Ignore\n~~~\n## Workflow',
      ),
      ['# ', '## Workflow'],
    );
  });
});
