import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';

import { checkGuideLinks, checkGuideShape, checkSourceGuide } from './guide-validation.js';
import advisorGuide from '../utils/advisor-guide.js';
import extractRelativeMarkdownLinks from '../utils/extract-relative-markdown-links.js';
import { portableGuide } from '../utils/guide-links.js';
import parseFrontmatter from '../utils/parse-skill-frontmatter.js';

export function advisorGuides(root, directory, canon, prepared = false) {
  const skill = path.join(root, directory);
  const markdown = readFileSync(path.join(skill, 'SKILL.md'), 'utf8');
  const meta = parseFrontmatter(markdown)?.metadata;
  const declared = canon?.portableGuides === undefined ? [] : canon.portableGuides;
  if (
    !Array.isArray(declared) ||
    new Set(declared).size !== declared.length ||
    declared.some((file) => typeof file !== 'string' || !/^guides\/[a-z0-9-]+\.md$/.test(file))
  )
    throw new Error(
      directory + ': expected unique guides/<subject>.md paths in canon.portableGuides.',
    );
  // Legacy advisors keep their original adoption workflow until migrated.
  if (meta?.type !== 'advisor' || !meta.org) {
    if (declared.length)
      throw new Error(directory + ': portable guides require a current advisor.');
    return [];
  }
  const { files, adoption } = advisorGuide(markdown, path.basename(directory));
  if (adoption ? declared.length !== 1 || declared[0] !== files[0] : declared.length !== 0)
    throw new Error(
      directory + ': match canon.portableGuides to the workflow guide and adoption sections.',
    );
  if (!prepared && existsSync(path.join(skill, 'portable')))
    throw new Error(directory + ': portable/ is generated.');

  const plans = files.map((file) => {
    // A renamed guide still lives in guides/ in the extracted package.
    const source = prepared ? file : checkSourceLink(root, skill, file);
    return { directory, source, file, adoption };
  });
  if (!prepared) {
    for (const file of bundledGuides(skill)) {
      if (!files.includes(file)) checkSourceLink(root, skill, file);
    }
  }
  return plans;
}

function checkSourceLink(root, skill, file) {
  const local = path.join(skill, file);
  const source = path.relative(root, realpathSync(local));
  if (!lstatSync(local).isSymbolicLink() || !/^guides\/[a-z0-9-]+\.md$/.test(source))
    throw new Error(local + ': expected a symlink to a Canon guide.');
  checkSourceGuide(root, source, { root: skill, file });
  return source;
}

function bundledGuides(skill) {
  return readdirSync(path.join(skill, 'guides'))
    .filter((name) => name.endsWith('.md'))
    .map((name) => 'guides/' + name);
}

export function processGuides(root, plans, revision, version, write = false) {
  for (const directory of new Set(plans.map((plan) => plan.directory))) {
    const skill = path.join(root, directory);
    for (const file of bundledGuides(skill))
      checkGuideLinks(skill, file, readFileSync(path.join(skill, file), 'utf8'));
  }
  for (const { directory, source, file, adoption } of plans) {
    const skill = path.join(root, directory);
    const local = path.join(skill, file);
    if (!lstatSync(local).isFile() || realpathSync(local) !== local)
      throw new Error(local + ': expected a regular bundled guide.');
    const text = readFileSync(local, 'utf8');
    checkGuideShape(text, local);
    const folder = path.join(skill, 'portable');
    if (!adoption) {
      if (existsSync(folder)) throw new Error(directory + ': unexpected portable guide.');
      continue;
    }
    const output = path.join(folder, path.basename(file));
    if (typeof version !== 'string' || !version.trim())
      throw new Error(directory + ': missing package version for adoption.');
    // Insert one field without rewriting YAML, examples or literal placeholders.
    const stamped = text.replace(
      /\n---(?=\n|$)/,
      () => '\nversion: ' + JSON.stringify(version) + '\n---',
    );
    const expected = portableGuide(stamped, source, revision, (target) =>
      statSync(path.join(root, target)).isDirectory(),
    );
    if (extractRelativeMarkdownLinks(expected).length)
      throw new Error(output + ': unresolved relative Markdown link.');
    if (write) {
      mkdirSync(folder);
      writeFileSync(output, expected, { flag: 'wx' });
    }
    if (realpathSync(output) !== output || readFileSync(output, 'utf8') !== expected)
      throw new Error(output + ': portable guide differs from the versioned bundle.');
  }
}
