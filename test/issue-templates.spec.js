import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { YAML } from 'bun';

import config from '../skills/task-author/build.config.js';
import render from '../lib/skill-render.js';
import { templateBody } from '../utils/template-format.js';

const questions = {
  bug: ['observed', 'expected', 'investigation'],
  feature: ['problem', 'outcome'],
  task: ['work', 'completion'],
};

describe('task author issue forms', () => {
  it('should route each inventory destination to the corresponding bundled form or chooser', () => {
    const skill = readFileSync(new URL('../skills/task-author/SKILL.md', import.meta.url), 'utf8');
    const inventory = skill.split('\n### Inventory\n')[1].split('\n## ')[0];
    assert.ok(inventory.includes('`.github/ISSUE_TEMPLATE/`'));
    const rows = inventory.split('\n').filter((line) => line.startsWith('| `'));
    const files = [...Object.keys(questions), 'config'].sort().map((kind) => kind + '.yml');
    assert.equal(rows.length, files.length);
    for (const [index, file] of files.entries()) {
      const [, destination, template, , ownership] = rows[index]
        .split('|')
        .map((cell) => cell.trim());
      const source = 'templates/' + file + '.mtpl.txt';
      assert.equal(destination, '`' + file + '`');
      assert.ok(template.includes('](./' + source + ')'));
      assert.equal(ownership, config.render[source] ? '`managed`' : '`starter`');
    }
  });

  it('should leave the chooser starter under repository control', () => {
    const file = 'templates/config.yml.mtpl.txt';
    const source = readFileSync(new URL('../skills/task-author/' + file, import.meta.url), 'utf8');
    assert.ok(source.startsWith('--- BEGIN INSTRUCTIONS ---'));
    const starter = templateBody(source);
    assert.equal(config.render[file], undefined);
    assert.ok(starter.startsWith('# canon-template: config.yml.mtpl.txt\n# canon-partials: []\n'));
    assert.doesNotMatch(starter, /canon_management|managed-by:|source:|version:/);
    assert.deepEqual(YAML.parse(starter), { blank_issues_enabled: false });
    assert.equal(config.render['SKILL.md'], render['SKILL.md']);
  });

  for (const [kind, required] of Object.entries(questions)) {
    it(`should stamp only the distributed ${kind} form without changing its fields`, () => {
      const file = `templates/${kind}.yml.mtpl.txt`;
      const source = readFileSync(new URL('../' + file, import.meta.url), 'utf8');
      const marker = `# canon-template: ${kind}.yml.mtpl.txt\n# canon-partials: []\n`;
      assert.ok(source.startsWith('--- BEGIN INSTRUCTIONS ---'));
      const body = templateBody(source);
      assert.ok(body.startsWith(marker + '# {{ canon_management }}\n'));
      const target = config.render[file];
      assert.deepEqual(target.delimiters, ['{{ }}']);
      for (const version of ['0.20.0-beta.1', '0.20.0-3-gabc1234']) {
        const header = target.values.canon_management({ version });
        const stamped = source.replace('{{ canon_management }}', header);
        const form = templateBody(stamped);
        assert.equal(form, body.replace('{{ canon_management }}', header));
        assert.doesNotMatch(form, /INSTRUCTIONS|canon_management/);
        assert.equal(templateBody(form), form);
        assert.ok(
          form.startsWith(
            marker + `# managed-by: tanaab/canon\n# source: ${file}\n# version: ${version}\n`,
          ),
        );
        assert.deepEqual(YAML.parse(form), YAML.parse(body));
      }
    });

    it(`should track the current template path in Canon's managed ${kind} form`, () => {
      const file = `templates/${kind}.yml.mtpl.txt`;
      const form = readFileSync(
        new URL(`../.github/ISSUE_TEMPLATE/${kind}.yml`, import.meta.url),
        'utf8',
      );
      const version = form.match(/^# version: (\S+)$/m)?.[1];
      assert.ok(version);
      const header = config.render[file].values.canon_management({ version });
      assert.ok(
        form.startsWith(
          `# canon-template: ${kind}.yml.mtpl.txt\n# canon-partials: []\n# ${header}\n`,
        ),
      );
    });

    it(`should collect ${kind} evidence and leave both estimates optional`, () => {
      const template = new URL(`../templates/${kind}.yml.mtpl.txt`, import.meta.url);
      const bundled = new URL(
        `../skills/task-author/templates/${kind}.yml.mtpl.txt`,
        import.meta.url,
      );
      const source = readFileSync(template, 'utf8');
      assert.equal(readFileSync(bundled, 'utf8'), source);
      const form = YAML.parse(templateBody(source));
      assert.equal(form.type, kind);
      assert.equal(form.labels, undefined);
      assert.equal(form.body[0].type, 'markdown');
      assert.ok(form.body[0].attributes.value.trim());

      const fields = form.body.filter(({ type }) => type !== 'markdown');
      assert.equal(new Set(fields.map((field) => field.id)).size, fields.length);
      assert.equal(new Set(fields.map((field) => field.attributes.label)).size, fields.length);
      const responses = fields.filter(({ type }) => type === 'textarea');
      assert.equal(responses.length, required.length + 1);
      assert.deepEqual(
        responses.filter((field) => field.validations.required).map((field) => field.id),
        required,
      );

      for (const [id, options] of [
        ['work-size', ['1', '2', '3', '5', '8', '13', '21']],
        ['complexity', ['Low', 'Medium', 'High']],
      ]) {
        const field = fields.find((field) => field.id === id);
        assert.equal(field.type, 'dropdown');
        assert.deepEqual(field.attributes.options, options);
        assert.equal(field.attributes.default, undefined);
        assert.equal(field.validations.required, false);
      }
    });
  }
});
