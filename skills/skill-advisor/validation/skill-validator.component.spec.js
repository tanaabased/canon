import assert from 'node:assert/strict';
import { globSync } from 'node:fs';
import { copyFile, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { skillTypes } from './skill-contract.js';
import { validateSkillDir } from './skill-validator.js';
import { readTemplate } from '../../../template-validation/check-template.js';
import parseSkillFrontmatter from '../../../skill-validation/parse-skill-frontmatter.js';
import { templateSelections } from '../../../template-validation/template-format.js';
import extractTopLevelSkillHeadings from '../../../skill-validation/extract-top-level-skill-headings.js';

const advisor = fileURLToPath(new URL('../', import.meta.url));
const read = (file) => readFile(path.join(advisor, file), 'utf8');

// inspect the fixed text of every branch, leaving conditions and fills intact.
function assembledTemplate(type) {
  const file = path.join(advisor, 'templates', 'skill-' + type + '.md.mtpl.txt');
  const text = readTemplate(file).replace(
    /^[ \t]*\{% include (\S+) %\}[ \t]*(?:\r?\n|$)/gm,
    (_, name) => readTemplate(path.join(path.dirname(file), name)),
  );
  assert.doesNotMatch(text, /\{% include /);
  assert.doesNotMatch(text, /--- (?:BEGIN|END) INSTRUCTIONS ---/);
  return text;
}

describe('skill advisor validation', () => {
  let root;
  let dir;
  let example;
  const companion = `interface:
  display_name: Issue Summary
  short_description: Summarize a GitHub issue and its blockers.
  icon_small: ./assets/icon-small.svg
  icon_large: ./assets/icon-large.png
  brand_color: '#db2777'
  default_prompt: Use $tanaab-issue-summary to summarize this GitHub issue.
`;

  beforeEach(async () => {
    root = await mkdtemp(path.join(os.tmpdir(), 'canon-skills-'));
    dir = path.join(root, 'issue-summary');
    const guide = await read('guides/skill-operation-authoring.md');
    example = guide.split('```markdown\n')[1].split('```')[0];
  });

  afterEach(async () => {
    await rm(root, { recursive: true, force: true });
  });

  async function writeSkill(content = example, host = companion) {
    await mkdir(path.join(dir, 'agents'), { recursive: true });
    await mkdir(path.join(dir, 'assets'), { recursive: true });
    await writeFile(path.join(dir, 'SKILL.md'), content);
    await writeFile(path.join(dir, 'README.md'), '# Issue Summary\n');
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

  it('should distinguish CANON source versions from distributed skills', async () => {
    await writeSkill();
    await writeFile(path.join(dir, 'build.config.js'), await read('build.config.js'));
    assert.deepEqual(await check(), []);
    const stamped = example.replace('{{ canon_version }}', '0.20.0');
    for (const content of [example.replace(/^ {2}version: .*\n/m, ''), stamped]) {
      await writeSkill(content);
      assert.match((await check()).join(), /source metadata.version/);
    }
    const inventory = path.join(dir, 'rendered-files.json');
    await writeFile(inventory, '[]');
    assert.match((await check()).join(), /Expected SKILL.md in rendered-files/);
    await writeFile(inventory, '[{"path":"SKILL.md"}]');
    assert.deepEqual(await check(), []);
    await writeSkill();
    assert.match((await check()).join(), /stamped metadata.version/);
  });

  it('should check links inside an operation guide without inheriting its metadata', async () => {
    await writeSkill(example + '\nRead [cards](./guides/cards.md).');
    await mkdir(path.join(dir, 'guides'));
    await writeFile(
      path.join(dir, 'guides/cards.md'),
      '---\nstandard: docs\ntags: [docs]\n---\n# Cards\n## Rules\nUse [the form](../templates/bug.yml.mtpl.txt).',
    );
    assert.match((await check()).join(), /Broken relative link in guides\/cards.md/);
    await mkdir(path.join(dir, 'templates'));
    await writeFile(path.join(dir, 'templates/bug.yml.mtpl.txt'), 'name: Bug');
    assert.deepEqual(await check(), []);
  });

  it('should allow independent setup and refresh sections and require operation outcomes', async () => {
    for (const sections of [
      ['Seed materials'],
      ['Update materials'],
      ['Seed materials', 'Update materials'],
    ]) {
      const optional = sections
        .map((title) => '## ' + title + '\n\nFollow the request.\n\n')
        .join('');
      await writeSkill(example.replace('## Verification', optional + '## Verification'));
      assert.deepEqual(await check(), []);
    }
    for (const title of ['Failure handling', 'Output']) {
      await writeSkill(example.replace('## ' + title, ''));
      assert.match((await check()).join(), /template order/);
    }
  });

  it('should require a filled-in readme for a skill', async () => {
    await writeSkill();
    const file = path.join(dir, 'README.md');
    assert.deepEqual((await validateSkillDir(advisor)).warnings, []);
    await writeFile(file, await read('templates/readme.md.mtpl.txt'));
    assert.match((await check()).join(), /Unresolved placeholders in README.md/);
    await writeFile(file, '# Demo\n\n{% include readme-skill.md.mtpl.txt %}\n');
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
      .replace("  version: '{{ canon_version }}'\n", '')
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

  it('should keep the agent namespace in the public name and omit it from the workspace folder', async () => {
    await mkdir(path.join(root, '.agent-system'));
    await writeFile(path.join(root, '.agent-system', 'agent.yaml'), 'agent: {id: emori}\n');
    const content = example.replaceAll('tanaab-issue-summary', 'emori-issue-summary');
    const host = companion.replace('tanaab-issue-summary', 'emori-issue-summary');
    const options = { namespace: 'emori' };
    dir = path.join(root, 'skills', 'issue-summary');
    await writeSkill(content, host);
    assert.deepEqual((await validateSkillDir(dir, options)).errors, []);
    await writeSkill(example);
    assert.match((await validateSkillDir(dir, options)).errors.join(), /starting with emori-/);
    dir = path.join(root, 'skills', 'emori-issue-summary');
    await writeSkill(content, host);
    assert.match((await validateSkillDir(dir, options)).errors.join(), /omit the public namespace/);
  });

  it('should preserve section order and one conditional execution marker after including partials', () => {
    for (const [type, contract] of skillTypes) {
      const template = assembledTemplate(type);
      assert.deepEqual(extractTopLevelSkillHeadings(template), contract.order, type);
      assert.equal(template.match(/<!-- packaged-execution -->/g)?.length, 1, type);
      assert.ok(
        template.includes(
          '{% if build.config.js declares command entrypoints %}\n<!-- packaged-execution -->\n{% endif %}',
        ),
        type,
      );
    }
  });

  it('should accept all four template shapes and reject omitted required sections', async () => {
    assert.deepEqual([...skillTypes.keys()].sort(), ['advisor', 'generic', 'operation', 'review']);
    for (const [type, contract] of skillTypes) {
      const name = type === 'advisor' ? 'issue-summary-advisor' : 'issue-summary';
      dir = path.join(root, name);
      const template = await read('templates/skill-' + type + '.md.mtpl.txt');
      assert.ok(template.includes('  type: ' + type + '\n'));
      assert.ok(template.includes("  version: '{{ canon_version }}'"));
      const required = {
        advisor: ['Modes', 'Workflow', 'Search criteria', 'Review', 'Normalize'],
        operation: [
          'Modes',
          'Target and inputs',
          'Workflow',
          'Verification',
          'Failure handling',
          'Output',
        ],
        review: ['Modes', 'Scope', 'Method', 'Review', 'Output'],
        generic: ['Modes', 'Workflow'],
      };
      const source =
        type === 'advisor' ? await read('SKILL.md') : await read('../project-review/SKILL.md');
      const body = required[type]
        .map((heading) => {
          const title = '## ' + heading + '\n';
          if (
            (type === 'advisor' && ['Modes', 'Review', 'Normalize'].includes(heading)) ||
            (type === 'review' && heading === 'Modes')
          )
            return title + source.split(title)[1].split('\n## ')[0].trimEnd();
          return title + '\nCheck the issue.';
        })
        .join('\n\n');
      const header = example
        .split('<!--')[0]
        .replace('tanaab-issue-summary', 'tanaab-' + name)
        .replace('type: operation', 'type: ' + type)
        .replace('🤖', contract.emoji);
      let skill = header + '# Issue Summary\n\n' + body;
      if (type === 'advisor') {
        skill = skill.replace(
          '# Issue Summary',
          source.match(/<!--\nmodel-template:[\s\S]*?-->/)[0] + '\n\n# Issue Summary',
        );
        skill = skill.replace(
          '## Workflow\n\nCheck the issue.',
          '## Workflow\n\nRead the [guide](./guides/issue-summary.md).',
        );
        await mkdir(path.join(dir, 'guides'), { recursive: true });
        await writeFile(
          path.join(dir, 'guides/issue-summary.md'),
          '---\nstandard: work\nowner: work\ntags: [work, issues]\n---\n# Summarize issues\n## Rules\nCite evidence.',
        );
      }
      const host = companion
        .replace('tanaab-issue-summary', 'tanaab-' + name)
        .replace('#db2777', contract.color);
      await writeSkill(skill, host);
      assert.deepEqual(await check(), [], type);
      if (type === 'generic') {
        await writeSkill(skill + '\n\n## Output\n\nReturn a Markdown card.', host);
        assert.deepEqual(await check(), [], type);
      }
      if (type === 'review' || type === 'operation') {
        await writeSkill(skill.split('\n\n## Output')[0], host);
        assert.match((await check()).join(), /template order/);
      }
      if (type === 'advisor') {
        await writeSkill(skill.replace('## Search criteria\n\nCheck the issue.\n\n', ''), host);
        assert.match((await check()).join(), /template order/);
      }
      await writeSkill(skill.replace(contract.order[1], '## Incorrect'), host);
      assert.match((await check()).join(), /template order/);
    }
  });

  it('should expose the same build starter directly in every skill authoring inventory', async () => {
    for (const file of [
      'skill-packaging',
      ...Array.from(skillTypes.keys(), (type) => 'skill-' + type + '-authoring'),
    ]) {
      const guide = await read('guides/' + file + '.md');
      const inventory = guide.split('\n## Inventory\n')[1]?.split('\n## ')[0];
      assert.ok(inventory, file);
      const row = inventory.split('\n').find((line) => line.startsWith('| `build.config.js`'));
      assert.ok(row?.includes('](../templates/build.config.js.mtpl.txt)'), file);
      assert.equal(row.split('|')[4].trim(), '`starter`', file);
    }
  });

  it('should route each type to its guide and template with the standard artwork', async () => {
    const standard = await read('../../standards/skills.md');
    const index = await read('guides/skill-authoring.md');
    const wrapper = await read('SKILL.md');
    assert.ok(!wrapper.includes('./guides/skill-authoring.md'));
    for (const [type, contract] of skillTypes) {
      const row = standard.split('\n').find((line) => line.startsWith('| `' + type + '`'));
      const color = row.match(/#[a-f0-9]{6}/)[0];
      assert.equal(contract.color, color);
      assert.ok(row.includes(contract.emoji));
      const route = index
        .split('\n')
        .find((line) => line.startsWith('| ' + contract.emoji + ' `' + type + '`'));
      const file = 'skill-' + type + '-authoring.md';
      const template = '../templates/skill-' + type + '.md.mtpl.txt';
      assert.ok(route?.includes('](./' + file + ')'), type);
      assert.ok(route.includes('](' + template + ')'), type);
      const selection = wrapper
        .split('## Types\n')[1]
        .split('## Workflow')[0]
        .split('\n')
        .find((line) => line.startsWith('| `' + type + '`'));
      assert.ok(selection?.includes('](./guides/' + file + ')'), type);
      const guide = await read('guides/' + file);
      for (const link of [
        template,
        '../templates/readme.md.mtpl.txt',
        '../templates/openai.yaml.mtpl.txt',
      ])
        assert.ok(guide.includes('](' + link + ')'), file + ': ' + link);
      assert.ok(guide.includes(contract.emoji + ' `' + color + '`'));
      const icon = await read('../../assets/composer-' + type + '.svg');
      assert.equal(
        icon,
        (await read('../../assets/composer-icon.svg')).replaceAll('currentColor', color),
      );
    }
  });

  it('should mirror the standards and validator used directly by the authoring guides', async () => {
    const root = path.resolve(advisor, '../..');
    for (const file of [
      'standards/skills.md',
      'standards/documentation.md',
      'scripts/validate-skill.js',
    ]) {
      assert.equal(await realpath(path.join(advisor, file)), path.join(root, file));
    }
  });

  it('should link both issue planners directly to dependency guidance', async () => {
    for (const skill of ['task-author', 'milestone-author']) {
      const instructions = await read('../' + skill + '/SKILL.md');
      assert.ok(instructions.includes('](./guides/work-issue-dependencies.md)'), skill);
    }
  });

  it('should report missing frontmatter and the missing CODEX companion together', async () => {
    await mkdir(dir);
    await writeFile(path.join(dir, 'SKILL.md'), '# Issue Summary\n');
    const errors = (await check()).join('\n');
    assert.match(errors, /frontmatter/);
    assert.match(errors, /agents\/openai\.yaml/);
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
      ['openclaw:', 'other:', /metadata\.openclaw must be a mapping/],
      ['type: operation', 'type: workflow', /metadata.type/],
      ['Read the issue', '{{ action }} the issue', /placeholders/],
      ['Read the issue', 'Read {{ canon_version }}', /placeholders/],
      ['Read the issue', '{% fill the action %} the issue', /placeholders/],
      ['Read the issue', '{% parent [title] Use the issue title. %}', /placeholders/],
      ['name: tanaab-issue-summary', 'name: [broken]', /kebab-case/],
    ]) {
      await writeSkill(example.replace(from, to));
      assert.match((await check()).join(), reason);
    }
  });

  async function advisorFixture() {
    const [skill] = (await read('SKILL.md')).split('## Related skills');
    return skill.replace(
      /## Types\n[\s\S]*?\n## Search criteria/,
      '## Workflow\n\nRead [the guide](./guides/skill.md).\n\n## Search criteria',
    );
  }

  it('should reject lost modes and procedures even when their markers disappear', async () => {
    dir = path.join(root, 'skill-advisor');
    const host = await read('agents/openai.yaml');
    const skill = await advisorFixture();
    await mkdir(path.join(dir, 'guides'), { recursive: true });
    await writeFile(
      path.join(dir, 'guides/skill.md'),
      '---\nstandard: skill\nowner: skill\ntags: [skill, discovery, adoption]\n---\n# Write a skill\n## Rules\nCheck it.',
    );
    await writeSkill(skill, host);
    assert.deepEqual(await check(), []);
    for (const mode of ['write', 'review', 'normalize']) {
      const row = skill.split('\n').find((line) => line.startsWith('| `' + mode + '`'));
      await writeSkill(skill.replace(row, '') + '\n```\n## Modes\n' + row + '\n```\n', host);
      assert.match((await check()).join(), new RegExp('Missing required mode in Modes: ' + mode));
    }
    for (const mode of ['review', 'normalize']) {
      const name = 'skill-' + mode + '-procedure.md.mtpl.txt';
      const block = (await read('templates/' + name)).trim();
      const missing = skill.replace(block, '');
      await writeSkill(missing, host);
      assert.match((await check()).join(), /Expected skill-.*-procedure/);
      await writeSkill(missing.replace('  - ' + name + '\n', ''), host);
      assert.match((await check()).join(), /Missing required model-template-partials entry/);
    }
  });

  it('should check every primary guide in Types and reject ambiguous selections', async () => {
    dir = path.join(root, 'skill-advisor');
    const host = await read('agents/openai.yaml');
    const table = [
      '## Types',
      '',
      '| Type | Choose for | Primary guide |',
      '| --- | --- | --- |',
      '| `first` | One case | [First](./guides/first.md) |',
      '| `second` | Another case | [Second](./guides/second.md) |',
      '',
      '## Workflow',
      '',
      'Read the matching guide from [Types](#types).',
    ].join('\n');
    const skill = (await advisorFixture()).replace(/## Workflow\n\nRead .*\./, table);
    await writeSkill(skill, host);
    await mkdir(path.join(dir, 'guides'));
    const first = path.join(dir, 'guides/first.md');
    const second = path.join(dir, 'guides/second.md');
    const guide =
      '---\nstandard: skill\nowner: skill\ntags: [skill, discovery]\n---\n# Write one\n## Rules\nCheck.';
    await writeFile(first, guide);
    assert.match((await check()).join(), /Broken relative link.*second.md/);
    await writeFile(second, guide.replace('discovery', 'adoption'));
    assert.deepEqual(await check(), []);
    for (const [invalid, reason] of [
      [skill.replace('](#types)', '](#modes)'), /direct readers/],
      [skill.replace('| Primary guide |', '| Something else |'), /Types table/],
      [skill.replace('`second`', '`first`'), /unique type ID/],
      [skill.replace('second.md', 'first.md'), /distinct primary guide/],
      [skill.replace(/\| `second`.*\n/, ''), /at least two/],
      [
        skill.replace('Read the matching', 'Use [First](./guides/first.md). Read the matching'),
        /Use Types/,
      ],
      [skill + '\n## Adopt the guide\nCopy.\n## Update the guide\nCompare.', /Use Types/],
    ]) {
      await writeSkill(invalid, host);
      assert.match((await check()).join(), reason);
    }
    await writeSkill(skill, host);
    await writeFile(second, guide);
    assert.match((await check()).join(), /Unexpected topics in metadata.tags: adoption/);
    await writeFile(second, guide.replace('discovery', 'extra'));
    assert.match((await check()).join(), /guide topics/);
    await writeFile(second, guide.replace('owner: skill', 'owner: docs'));
    assert.match((await check()).join(), /disagree on owner/);
    await writeFile(second, guide.replace('standard: skill', ''));
    assert.match((await check()).join(), /disagree on standard/);
  });

  it('should inherit only primary guide metadata even when standard and owner are absent', async () => {
    dir = path.join(root, 'skill-advisor');
    const host = await read('agents/openai.yaml');
    const skill = (await advisorFixture())
      .replace('  standard: skill\n  owner: skill\n', '')
      .replace('[skill, discovery, adoption]', '[discovery]');
    await writeSkill(skill, host);
    await mkdir(path.join(dir, 'guides'));
    await writeFile(
      path.join(dir, 'guides/skill.md'),
      '---\ntags: [discovery]\n---\n# Write one\n## Rules\nRead [more](./support.md).',
    );
    await writeFile(
      path.join(dir, 'guides/support.md'),
      '---\ntags: [docs]\n---\n# More\n## Rules\nCheck it.',
    );
    assert.deepEqual(await check(), []);
    await writeSkill(skill.replace('[discovery]', '[discovery, docs]'), host);
    assert.match((await check()).join(), /Unexpected topics in metadata.tags: docs/);
  });

  it('should report broken links, empty guides and missing guide topics', async () => {
    dir = path.join(root, 'skill-advisor');
    const content = await advisorFixture();
    await writeSkill(content, await read('agents/openai.yaml'));
    assert.match((await check()).join(), /Broken relative link/);
    await mkdir(path.join(dir, 'guides'));
    const file = path.join(dir, 'guides/skill.md');
    await writeSkill(
      content.replace('guides/skill.md', 'guides/other.md'),
      await read('agents/openai.yaml'),
    );
    assert.match((await check()).join(), /Workflow must link.*guides\/skill.md/);
    await writeSkill(content, await read('agents/openai.yaml'));
    await writeFile(file, '');
    assert.match((await check()).join(), /incomplete bundled guide/);
    const guide =
      (await read('guides/skill-authoring.md')).split('## Rules')[0] + '## Rules\nUse a guide.\n';
    await mkdir(path.join(dir, 'standards'));
    await copyFile(
      path.join(advisor, 'standards/skills.md'),
      path.join(dir, 'standards/skills.md'),
    );
    await writeFile(file, guide + '\n[Missing](./missing.md)');
    assert.match((await check()).join(), /Broken relative link in guides/);
    for (const field of ['managed-by: tanaab/canon', 'source: guides/example.md', 'version: 1']) {
      await writeFile(file, guide.replace('---\n', '---\n' + field + '\n'));
      assert.match((await check()).join(), /only portable/);
    }
    await writeFile(file, guide + '\nUnresolved: {{ canon_version }}');
    assert.match((await check()).join(), /Unresolved placeholders.*canon_version/);
    await writeFile(file, guide.replace('discovery, adoption', 'discovery, adoption, extra'));
    assert.match((await check()).join(), /guide topics/);
  });

  it('should validate every CANON source skill and its build starter', async () => {
    const marker = (await read('templates/build.config.js.mtpl.txt')).split('\n\n')[0];
    for (const file of globSync('*/SKILL.md', { cwd: path.dirname(advisor) })) {
      const directory = path.dirname(path.resolve(advisor, '..', file));
      const content = await read('../' + file);
      const { type, version } = parseSkillFrontmatter(content).metadata;
      assert.equal(templateSelections(content)?.parent, skillTypes.get(type).parent, file);
      assert.equal(version, '{{ canon_version }}', file);
      const { errors } = await validateSkillDir(directory);
      assert.deepEqual(errors, [], file + ': ' + errors.join(', '));
      const config = await readFile(path.join(directory, 'build.config.js'), 'utf8');
      assert.ok(config.startsWith(marker + '\n'), file);
      const build = await import(path.join(directory, 'build.config.js'));
      assert.deepEqual(build.default.copy, [], file);
    }
  });

  it('should keep the fixed advisor sections in sync with the advisor template', async () => {
    const template = assembledTemplate('advisor');
    const skill = await read('SKILL.md');
    const advisors = [];
    for (const file of globSync('*/SKILL.md', { cwd: path.dirname(advisor) })) {
      const content = await read('../' + file);
      if (parseSkillFrontmatter(content).metadata.type === 'advisor') advisors.push(content);
    }
    assert.ok(advisors.length);
    function section(text, heading) {
      return text
        .split('## ' + heading + '\n')[1]
        .split(/\n(?:## |\{%\s*(?:if|endif)\s)/)[0]
        .trim();
    }
    for (const heading of ['Modes', 'Review', 'Normalize']) {
      for (const advisor of advisors)
        assert.equal(section(advisor, heading), section(template, heading));
    }
    assert.ok(!skill.includes('contributing/'));
  });

  it('should let review skills define their own procedures without embedding advisor checks', async () => {
    const template = assembledTemplate('review');
    const projectReview = await read('../project-review/SKILL.md');
    for (const text of [template, projectReview])
      assert.doesNotMatch(text, /skill-(?:review|normalize)-procedure\.md\.mtpl\.txt/);
    for (const heading of ['Review', 'Normalize'])
      assert.match(template.split('## ' + heading + '\n')[1].trimStart(), /^\{% fill /);
  });

  it('should share the applicable setup, refresh and guide linking procedures', async () => {
    const procedures = [
      ['skill-seed-materials.md.mtpl.txt', '## Seed materials'],
      ['skill-update-materials.md.mtpl.txt', '## Update materials'],
      ['skill-guide-links.md.mtpl.txt', '## Link contributor guides'],
    ];
    const sources = new Map();
    for (const [name] of procedures) sources.set(name, await read('templates/' + name));
    for (const type of ['advisor', 'operation']) {
      const template = assembledTemplate(type);
      for (const [name, title] of procedures) {
        const section = template.split(title + '\n')[1]?.split('\n## ')[0];
        assert.ok(section?.includes(sources.get(name)), type + ' ' + title);
        assert.equal(template.split(sources.get(name)).length, 2, type + ' ' + name);
      }
    }
    for (const file of globSync('*/SKILL.md', { cwd: path.dirname(advisor) })) {
      const skill = await read('../' + file);
      const marker = skill.split('-->')[0];
      if (!marker.includes('model-template: skill-')) continue;
      const headings = extractTopLevelSkillHeadings(skill);
      const linksGuides = headings.includes('## Link contributor guides');
      if (headings.includes('## Adopt the guide')) {
        assert.ok(linksGuides, file);
        assert.ok(headings.includes('## Seed materials'), file);
        assert.ok(headings.includes('## Update materials'), file);
      }
      for (const [name, title] of procedures) {
        const applies = headings.includes(title);
        assert.equal(skill.includes(sources.get(name)), applies, file + ' ' + name);
        assert.equal(marker.includes(name), applies, file + ' marker for ' + name);
      }
      if (!linksGuides) continue;
      const name = path.dirname(file);
      for (const section of [
        'templates/agents-guides.md.mtpl.txt',
        'templates/contributing-guides.md.mtpl.txt',
      ]) {
        assert.ok(sources.get('skill-guide-links.md.mtpl.txt').includes('](./' + section + ')'));
        assert.equal(await read('../' + name + '/' + section), await read(section));
      }
    }
  });

  it('should allow an advisor to offer file setup without adopting a contributor guide', async () => {
    dir = path.join(root, 'skill-advisor');
    const skill = await advisorFixture();
    const headings = extractTopLevelSkillHeadings(skill);
    assert.ok(headings.includes('## Seed materials'));
    assert.ok(headings.includes('## Update materials'));
    assert.ok(!headings.includes('## Adopt the guide'));
    await writeSkill(skill, await read('agents/openai.yaml'));
    await mkdir(path.join(dir, 'guides'));
    const metadata = (await read('guides/skill-authoring.md')).split('---\n')[1];
    await writeFile(
      path.join(dir, 'guides/skill.md'),
      [
        '---',
        metadata.trim(),
        '---',
        '# Write a skill',
        '## Steps',
        'Use the [inventory](#inventory).',
        '## Inventory',
        '| Destination | Template | When needed | Ownership |',
        '| --- | --- | --- | --- |',
        '| `demo.json` | [Config](../templates/demo.json.mtpl.txt) | Optional for exports | `starter` |',
        '## Rules',
        'Use the local setup.',
      ].join('\n'),
    );
    assert.match((await check()).join(), /Broken relative link in guides\/skill.md/);
    await mkdir(path.join(dir, 'templates'));
    await writeFile(path.join(dir, 'templates/demo.json.mtpl.txt'), '{}');
    assert.deepEqual(await check(), []);
  });

  it('should support optional adoption only with a matching path and both sections', async () => {
    dir = path.join(root, 'skill-advisor');
    const skill = await advisorFixture();
    const host = await read('agents/openai.yaml');
    await writeSkill(skill, host);
    await mkdir(path.join(dir, 'guides'));
    const guide =
      (await read('guides/skill-authoring.md')).split('## Rules')[0] + '## Rules\nUse a guide.\n';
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
      'Prefer `contributing/skill.md`. Read [the guide]',
    );
    const adopted =
      local +
      '\n## Adopt the guide\n\nCopy `portable/skill.md`.\n\n## Update the guide\n\nCompare first.\n';
    for (const invalid of [
      local,
      adopted.split('## Update the guide')[0],
      adopted.replace('contributing/skill.md', 'contributing/other.md'),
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

  it('should match the CANON type color regardless of hex casing', async () => {
    await writeSkill(example, companion.replace('#db2777', '#DB2777'));
    assert.deepEqual(await check(), []);
    await writeSkill(example, companion.replace('#db2777', '#00c88a'));
    assert.match((await check()).join(), /brand_color.*#db2777/i);
  });

  it('should accept conventional filenames for skill resources', async () => {
    await writeSkill();
    await mkdir(path.join(dir, 'references'));
    await writeFile(path.join(dir, 'references', 'Dockerfile'), 'FROM scratch\n');
    const result = await validateSkillDir(dir, { container: 'codex-plugin' });
    assert.deepEqual(result.warnings, []);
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

  it('should reject retired skill types and publisher metadata without skipping README checks', async () => {
    const legacy = example.replace(
      / {2}type: operation[\s\S]*? {2}openclaw:/,
      '  type: integration\n  owner: tanaab\n  tags: [tanaab, integration, work]\n  openclaw:',
    );
    await writeSkill(legacy);
    await rm(path.join(dir, 'README.md'));
    const errors = (await check()).join();
    assert.match(errors, /metadata.org/);
    assert.match(errors, /metadata.type/);
    assert.match(errors, /metadata.status/);
    assert.match(errors, /README.md/);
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
