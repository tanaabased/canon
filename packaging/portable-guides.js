import {
  existsSync,
  globSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';

import { format } from 'prettier';

import {
  checkGuideLinks,
  checkGuideShape,
  checkSourceGuide,
} from '../guide-validation/guide-validation.js';
import prettierConfig from '../prettier.config.js';
import externalize from './externalize.js';
import extractRelativeMarkdownLinks from '../skill-validation/extract-relative-markdown-links.js';
import { guideLinks, portableGuide } from '../guide-validation/guide-links.js';
import parseFrontmatter from '../skill-validation/parse-skill-frontmatter.js';

// use the same tracked inputs before packaging and when checking an extracted package.
export function skillResources(root, directory, canon, prepared = false, tracked) {
  const skill = path.join(root, directory);
  if (!existsSync(path.join(skill, 'SKILL.md'))) throw new Error(directory + ': missing SKILL.md.');
  if (!prepared && existsSync(path.join(skill, 'portable')))
    throw new Error(directory + ': portable/ is generated.');

  const files = tracked
    ? tracked
        .filter((file) => file.startsWith(directory + '/'))
        .map((file) => file.slice(directory.length + 1))
    : globSync('**/*.md', { cwd: skill }).filter((file) => !file.startsWith('portable/'));
  const selected = externalize(canon, files);
  const resources = files.filter(
    (file) => selected.has(file) || /^(guides|standards)\/[^/]+\.md$/.test(file),
  );
  return resources.sort().map((file) => {
    const output = selected.get(file);
    const local = path.join(skill, file);
    const guide = /^guides\/[^/]+\.md$/.test(file);
    const standard = /^standards\/[^/]+\.md$/.test(file);
    const portable = guide && !!output && file !== output;
    let source = path.relative(root, realpathSync(local));
    if (
      source.startsWith('../') ||
      !statSync(local).isFile() ||
      realpathSync(path.dirname(local)) !== path.dirname(local)
    )
      throw new Error(local + ': expected a file inside Canon with a regular parent.');
    if (!prepared) {
      if (output && output !== file && existsSync(path.join(skill, output)))
        throw new Error(output + ': externalize destination already exists.');
      if (guide) {
        if (!lstatSync(local).isSymbolicLink() || !/^guides\/[a-z0-9-]+\.md$/.test(source))
          throw new Error(local + ': expected a symlink to a Canon guide.');
        checkSourceGuide(root, source, output === file ? undefined : { root: skill, file });
      }
      if (standard && source !== file) throw new Error(local + ': expected a link to ' + file);
    } else if (portable) source = preparedSource(root, skill, file, output);
    else if (standard) source = file;
    return { directory, source, file, output, guide, standard, portable, files };
  });
}

// packaging replaces the symlink. check the recorded path against the original guide.
function preparedSource(root, skill, file, destination) {
  const output = path.join(skill, destination);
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

// keep definitions local and avoid pulling every related standard into each skill.
export function renderResource(
  root,
  plan,
  revision,
  text = readFileSync(path.join(root, plan.source), 'utf8'),
) {
  if (!plan.output) return text;
  // portable readers may have the template without the plugin. pin both to the same revision.
  if (plan.portable && guideLinks(text).some(({ file }) => file.endsWith('.mtpl.txt'))) {
    text = text.replace(
      /^## Steps$/m,
      '$&\n\nFollow the [rendering instructions](../skills/render-model-template/SKILL.md#workflow) for `.mtpl.txt` files.',
    );
  }
  const include =
    plan.standard && plan.file === plan.output
      ? (target) =>
          /^(guides|ideas|skills|templates)\//.test(target) ||
          (/^(standards|references)\/.*\.md$/.test(target) && !plan.files.includes(target))
      : undefined;
  return portableGuide(
    text,
    plan.source,
    revision,
    (target) => statSync(path.join(root, target)).isDirectory(),
    include,
  );
}

// replace the skill-local file before CODEX TOOLS checks links. never write through a symlink.
export function rewriteResources(root, plans, revision) {
  for (const plan of plans) {
    if (plan.output !== plan.file) continue;
    const local = path.join(root, plan.directory, plan.file);
    const expected = renderResource(root, plan, revision);
    if (expected === readFileSync(local, 'utf8')) continue;
    writeFileSync(local + '.tmp', expected, { flag: 'wx' });
    renameSync(local + '.tmp', local);
  }
}

function createParent(skill, output) {
  let parent = skill;
  for (const name of output.split('/').slice(0, -1)) {
    parent = path.join(parent, name);
    if (!existsSync(parent)) mkdirSync(parent);
    if (!lstatSync(parent).isDirectory())
      throw new Error(parent + ': expected a regular directory.');
  }
}

function stamp(text, source, version) {
  if (typeof version !== 'string' || !version.trim())
    throw new Error(source + ': missing package version for portable guide.');
  return text.replace(
    /\n---(?=\n|$)/,
    () =>
      '\nmanaged-by: tanaab/canon\nsource: ' +
      source +
      '\nversion: ' +
      JSON.stringify(version) +
      '\n---',
  );
}

export async function processResources(
  root,
  plans,
  revision,
  version,
  write = false,
  sourceRoot = root,
) {
  for (const directory of new Set(plans.map((plan) => plan.directory))) {
    const folder = path.join(root, directory, 'portable');
    const expected = new Set(
      plans
        .filter((plan) => plan.directory === directory && plan.output?.startsWith('portable/'))
        .map((plan) => plan.output.slice(9)),
    );
    if (
      existsSync(folder) &&
      (!expected.size ||
        realpathSync(folder) !== folder ||
        readdirSync(folder, { recursive: true, withFileTypes: true }).some(
          (entry) =>
            !entry.isDirectory() &&
            !expected.has(path.relative(folder, path.join(entry.parentPath, entry.name))),
        ))
    )
      throw new Error(directory + ': unexpected portable guide or directory.');
  }

  for (const plan of plans) {
    const { directory, file, source, output, portable, guide, standard } = plan;
    const skill = path.join(root, directory);
    const local = path.join(skill, file);
    if (!lstatSync(local).isFile() || realpathSync(local) !== local)
      throw new Error(local + ': expected a regular bundled resource.');
    const text = readFileSync(local, 'utf8');
    if (guide) checkGuideShape(text, local);
    if (standard || (!write && sourceRoot !== root && output)) {
      const expected =
        standard && output === file
          ? renderResource(sourceRoot, plan, revision)
          : readFileSync(path.join(sourceRoot, source), 'utf8');
      if (text !== expected)
        throw new Error(local + ': resource differs from the versioned bundle.');
    }
    if (guide || standard || file === output) checkGuideLinks(skill, file, text);
    if (!output || file === output) continue;
    const target = path.join(skill, output);
    // once a generic symlink is materialized, the prepared checkout owns its rendered copy.
    const rendered =
      !write && sourceRoot !== root && !portable
        ? readFileSync(path.join(sourceRoot, directory, output), 'utf8')
        : renderResource(
            sourceRoot,
            plan,
            revision,
            portable ? stamp(text, source, version) : text,
          );
    const expected = portable
      ? await format(rendered, { ...prettierConfig, parser: 'markdown' })
      : rendered;
    if (extractRelativeMarkdownLinks(expected).length)
      throw new Error(target + ': unresolved relative Markdown link.');
    if (write) {
      createParent(skill, output);
      writeFileSync(target, expected, { flag: 'wx' });
    }
    if (realpathSync(target) !== target || readFileSync(target, 'utf8') !== expected)
      throw new Error(target + ': externalized copy differs from the versioned bundle.');
  }
}
