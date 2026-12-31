import assert from 'node:assert/strict';
import { globSync, readFileSync, realpathSync } from 'node:fs';
import path from 'node:path';

import { checkGuideLinks } from '../guide-validation/guide-validation.js';
import { skillResources, renderResource } from '../packaging/portable-guides.js';
import extractHeadings from '../skill-validation/extract-top-level-skill-headings.js';
import parseFrontmatter from '../skill-validation/parse-skill-frontmatter.js';
import { templateSelections } from '../template-validation/template-format.js';

const root = realpathSync(path.join(import.meta.dir, '..'));
const read = (file) => readFileSync(path.join(root, file), 'utf8');

describe('CANON standards', () => {
  it('should resolve declared domains and distinguish global standards from topic tags', () => {
    const ids = new Set();
    for (const file of globSync('standards/*.md', { cwd: root })) {
      const text = read(file);
      checkGuideLinks(root, file, text);
      const fields = parseFrontmatter(text);
      assert.match(fields.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, file);
      assert.ok(!ids.has(fields.id), file);
      ids.add(fields.id);
      assert.equal(fields.tags[0], fields.id, file);
      assert.equal(new Set(fields.tags).size, fields.tags.length, file);
      if (Object.hasOwn(fields, 'global')) assert.equal(fields.global, true, file);
      assert.equal(templateSelections(text)?.parent, 'standard.md.mtpl.txt', file);
      assert.deepEqual(extractHeadings(text).slice(0, 2), ['# ', '## Scope'], file);
    }
    for (const file of globSync(['guides/*.md', 'skills/*/SKILL.md'], { cwd: root })) {
      const fields = parseFrontmatter(read(file));
      const target = fields.metadata ?? fields;
      for (const key of ['standard', 'owner']) {
        if (target[key] !== undefined) assert.ok(ids.has(target[key]), file + ': ' + key);
      }
      assert.ok(!Object.hasOwn(target, 'global'), file);
    }
  });

  it('should keep each standard linked to its source and resolve local resources after rendering', async () => {
    for (const mirror of globSync('skills/*/standards/*.md', { cwd: root })) {
      const file = path.join('standards', path.basename(mirror));
      const skill = path.join(root, path.dirname(path.dirname(mirror)));
      assert.equal(realpathSync(path.join(root, mirror)), path.join(root, file), mirror);
      const { canon } = await import(path.join(skill, 'build.config.js'));
      const plan = skillResources(root, path.relative(root, skill), canon).find(
        (entry) => entry.file === file,
      );
      const rendered = renderResource(root, plan, 'a'.repeat(40));
      checkGuideLinks(root, file, rendered, { root: skill, file });
    }
  });
});
