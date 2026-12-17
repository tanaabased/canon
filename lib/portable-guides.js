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
import { bundledGuides } from '../utils/skill-guides.js';
import extractRelativeMarkdownLinks from '../utils/extract-relative-markdown-links.js';
import { portableGuide } from '../utils/guide-links.js';
import parseFrontmatter from '../utils/parse-skill-frontmatter.js';

export function skillGuides(root, directory, canon, prepared = false) {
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
  // Older skills may copy the entire guide library. Only inspect their explicit exports.
  const files = meta?.org ? bundledGuides(skill) : declared;
  for (const file of declared) {
    if (!files.includes(file) || !existsSync(path.join(skill, file)))
      throw new Error(directory + ': missing canon.portableGuides entry: ' + file);
  }
  if (!prepared && existsSync(path.join(skill, 'portable')))
    throw new Error(directory + ': portable/ is generated.');

  return files.map((file) => {
    const portable = declared.includes(file);
    let source = file;
    if (!prepared) source = checkSourceLink(root, skill, file);
    else if (portable) source = preparedSource(root, skill, file);
    return { directory, source, file, portable };
  });
}

// Packaging replaces the symlink. Check the recorded path against the original guide.
function preparedSource(root, skill, file) {
  const output = path.join(skill, 'portable', path.basename(file));
  const source = parseFrontmatter(readFileSync(output, 'utf8'))?.source;
  if (typeof source !== 'string' || !/^guides\/[a-z0-9-]+\.md$/.test(source))
    throw new Error(output + ': invalid Canon guide source.');
  const original = path.join(root, source);
  if (
    realpathSync(original) !== original ||
    !readFileSync(original).equals(readFileSync(path.join(skill, file)))
  )
    throw new Error(output + ': source does not match the bundled guide.');
  return source;
}

function checkSourceLink(root, skill, file) {
  const local = path.join(skill, file);
  const source = path.relative(root, realpathSync(local));
  if (!lstatSync(local).isSymbolicLink() || !/^guides\/[a-z0-9-]+\.md$/.test(source))
    throw new Error(local + ': expected a symlink to a Canon guide.');
  checkSourceGuide(root, source, { root: skill, file });
  return source;
}

export function processGuides(root, plans, revision, version, write = false) {
  for (const directory of new Set(plans.map((plan) => plan.directory))) {
    const folder = path.join(root, directory, 'portable');
    const expected = plans
      .filter((plan) => plan.directory === directory && plan.portable)
      .map((plan) => path.basename(plan.file));
    if (write && expected.length) mkdirSync(folder);
    else if (
      existsSync(folder) &&
      (!expected.length ||
        realpathSync(folder) !== folder ||
        readdirSync(folder).some((name) => !expected.includes(name)))
    )
      throw new Error(directory + ': unexpected portable guide or directory.');
  }
  for (const { directory, source, file, portable } of plans) {
    const skill = path.join(root, directory);
    const local = path.join(skill, file);
    if (!lstatSync(local).isFile() || realpathSync(local) !== local)
      throw new Error(local + ': expected a regular bundled guide.');
    const text = readFileSync(local, 'utf8');
    checkGuideShape(text, local);
    checkGuideLinks(skill, file, text);
    if (!portable) continue;
    const output = path.join(skill, 'portable', path.basename(file));
    if (typeof version !== 'string' || !version.trim())
      throw new Error(directory + ': missing package version for portable guide.');
    // Preserve the existing YAML, examples and literal placeholders.
    const stamped = text.replace(
      /\n---(?=\n|$)/,
      () =>
        '\nmanaged-by: tanaab/canon\nsource: ' +
        source +
        '\nversion: ' +
        JSON.stringify(version) +
        '\n---',
    );
    const expected = portableGuide(stamped, source, revision, (target) =>
      statSync(path.join(root, target)).isDirectory(),
    );
    if (extractRelativeMarkdownLinks(expected).length)
      throw new Error(output + ': unresolved relative Markdown link.');
    if (write) writeFileSync(output, expected, { flag: 'wx' });
    if (realpathSync(output) !== output || readFileSync(output, 'utf8') !== expected)
      throw new Error(output + ': portable guide differs from the versioned bundle.');
  }
}
