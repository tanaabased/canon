import { readFileSync, realpathSync, statSync } from 'node:fs';
import path from 'node:path';

import { markdown } from 'bun';

import { templateBody } from '../utils/template-format.js';
import template from '../templates/guide.md.mtpl.txt' with { type: 'text' };
import { hasManagementMetadata } from '../utils/skill-guides.js';
import extractHeadings from '../utils/extract-top-level-skill-headings.js';
import hasOrderedSections from '../utils/has-ordered-skill-sections.js';
import { guideLinks, guideTarget } from '../utils/guide-links.js';
import parseFrontmatter from '../utils/parse-skill-frontmatter.js';

const skeleton = templateBody(template).replace(/\{%\s*fill\s+[\s\S]*?%\}/g, 'placeholder');
const order = extractHeadings(skeleton);
const required = extractHeadings(skeleton.replace(/\{%\s*if\s+[\s\S]*?\{%\s*endif\s*%\}/g, ''));
const optional = order.filter((heading) => !required.includes(heading));

export function checkGuideShape(text, file) {
  const fields = parseFrontmatter(text);
  if (
    !fields ||
    !['needs-review', 'complete'].includes(fields.status) ||
    !Array.isArray(fields.tags) ||
    !fields.tags.every((tag) => typeof tag === 'string')
  )
    throw new Error(file + ': check guide front matter, tags and status.');
  if (
    /\{%\s*(?:fill|if|endif|include|parent)\b/.test(
      markdown.render(text, { code: () => '', codespan: () => '' }),
    )
  )
    throw new Error(file + ': resolve guided template instructions outside code examples.');
  if (!hasOrderedSections(text, order, optional))
    throw new Error(file + ': expected the guide template order with ' + required.join(', '));
  if (hasManagementMetadata(fields))
    throw new Error(file + ': only portable guide copies carry managed-by, source or version.');
  return fields;
}

export function checkGuideLinks(root, file, text, skill) {
  for (const { file: link, image } of guideLinks(text, { source: true })) {
    const target = guideTarget(file, link);
    const absolute = path.resolve(root, target);
    const info = statSync(absolute, { throwIfNoEntry: false });
    if (!info || !realpathSync(absolute).startsWith(root + path.sep))
      throw new Error(file + ': missing or out-of-tree link: ' + link);
    if (image && info.isDirectory())
      throw new Error(file + ': link an image file instead of a directory: ' + link);
    if (!skill) continue;
    const local = path.resolve(skill.root, guideTarget(skill.file, link));
    const mirror = statSync(local, { throwIfNoEntry: false });
    if (info.isDirectory()) {
      if (!mirror?.isDirectory())
        throw new Error(skill.file + ': missing directory in the skill: ' + link);
    } else if (!mirror || realpathSync(local) !== realpathSync(absolute)) {
      throw new Error(skill.file + ': mirror the Canon target with a relative symlink: ' + link);
    }
  }
}

export function checkSourceGuide(root, file, skill) {
  const text = readFileSync(path.join(root, file), 'utf8');
  const fields = checkGuideShape(text, file);
  checkGuideLinks(root, file, text, skill);
  const credit = text
    .split(/^## Why$/m)[0]
    .match(/^\*\*STANDARD:\*\* \[.+?\]\((\.\.\/standards\/[a-z0-9-]+\.md)\)$/m);
  if (fields.standard || credit) {
    const target = credit && guideTarget(file, credit[1]);
    if (
      !target ||
      !path.basename(file).startsWith(fields.standard + '-') ||
      parseFrontmatter(readFileSync(path.join(root, target), 'utf8'))?.id !== fields.standard
    )
      throw new Error(file + ': match the filename and standard credit to ' + fields.standard);
  }
}
