import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { YAML } from 'bun';

const questions = {
  bug: ['observed', 'expected', 'investigation'],
  feature: ['problem', 'outcome'],
  task: ['work', 'completion'],
};

describe('task author issue forms', () => {
  for (const [kind, required] of Object.entries(questions)) {
    it(`should collect ${kind} evidence and leave both estimates optional`, () => {
      const template = new URL(`../templates/${kind}.yml.txt`, import.meta.url);
      const bundled = new URL(`../skills/task-author/templates/${kind}.yml.txt`, import.meta.url);
      const source = readFileSync(template, 'utf8');
      assert.equal(readFileSync(bundled, 'utf8'), source);
      const form = YAML.parse(source);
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
