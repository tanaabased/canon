import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  statSync,
  unlinkSync,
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
  const { file, adoption } = advisorGuide(markdown);
  if (adoption ? declared.length !== 1 || declared[0] !== file : declared.length !== 0)
    throw new Error(
      directory + ': match canon.portableGuides to the workflow guide and adoption sections.',
    );
  const local = path.join(skill, file);
  // All Canon guide sources live in guides/, so a renamed copy keeps its
  // directory when the extracted package is checked after link expansion.
  let source = file;
  if (!prepared) {
    source = path.relative(root, realpathSync(local));
    if (!lstatSync(local).isSymbolicLink() || !/^guides\/[a-z0-9-]+\.md$/.test(source))
      throw new Error(local + ': expected a symlink to a Canon guide.');
    checkSourceGuide(root, source, { root: skill, file });
    for (const other of bundledGuides(skill, file)) {
      const canonical = path.relative(root, realpathSync(path.join(skill, other)));
      if (!/^guides\/[a-z0-9-]+\.md$/.test(canonical))
        throw new Error(other + ': expected a symlink to a Canon guide.');
      checkSourceGuide(root, canonical, { root: skill, file: other });
    }
    if (existsSync(path.join(skill, 'portable')))
      throw new Error(directory + ': portable/ is generated.');
  }
  return [{ directory, source, file, adoption }];
}

function bundledGuides(skill, primary) {
  return readdirSync(path.join(skill, 'guides'))
    .filter((name) => name.endsWith('.md'))
    .map((name) => 'guides/' + name)
    .filter((file) => file !== primary);
}

// Codex Tools requires local links to name files. Only replace skill symlinks
// in the disposable build checkout, leaving the shared guides untouched.
export function pinGuideDirectories(root, plans, revision) {
  for (const { directory, file } of plans) {
    const skill = path.join(root, directory);
    for (const guide of [file, ...bundledGuides(skill, file)]) {
      const local = path.join(skill, guide);
      const source = path.relative(root, realpathSync(local));
      const text = readFileSync(local, 'utf8');
      const pinned = portableGuide(
        text,
        source,
        revision,
        (target) => statSync(path.join(root, target)).isDirectory(),
        { directoriesOnly: true },
      );
      if (pinned === text) continue;
      if (!lstatSync(local).isSymbolicLink())
        throw new Error(local + ': expected a guide symlink.');
      unlinkSync(local);
      writeFileSync(local, pinned, { flag: 'wx' });
    }
  }
}

export function processGuides(root, plans, revision, version, write = false) {
  for (const { directory, source, file, adoption } of plans) {
    const skill = path.join(root, directory);
    const local = path.join(skill, file);
    if (!lstatSync(local).isFile() || realpathSync(local) !== local)
      throw new Error(local + ': expected a regular bundled guide.');
    const text = readFileSync(local, 'utf8');
    const fields = checkGuideShape(text, local);
    checkGuideLinks(skill, file, text);
    for (const other of bundledGuides(skill, file)) {
      checkGuideLinks(skill, other, readFileSync(path.join(skill, other), 'utf8'));
    }
    if (fields.version !== null && fields.version !== version)
      throw new Error(local + ': expected Codex Tools to stamp version ' + version);
    const folder = path.join(skill, 'portable');
    if (!adoption) {
      if (existsSync(folder)) throw new Error(directory + ': unexpected portable guide.');
      continue;
    }
    const output = path.join(folder, path.basename(file));
    const expected = portableGuide(text, source, revision, (target) =>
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
