import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { markdown } from 'bun';

import advisorGuide from '../../../utils/advisor-guide.js';
import { bundledGuides, hasManagementMetadata } from '../../../utils/skill-guides.js';
import pathExists from '../../../utils/path-exists.js';
import { skillTypes } from './skill-contract.js';
import {
  DEFAULT_SKILL_NAMESPACE,
  DEFAULT_SKILL_ORG,
  SKILL_ORG_IDS,
  getSkillNamespacePrefix,
  isPluginSkillContainer,
  stripSkillNamespace,
} from '../utils/skill-identity.js';
import resolveSkillOrg from '../utils/resolve-skill-org.js';
import extractTopLevelSkillHeadings from '../../../utils/extract-top-level-skill-headings.js';
import extractRelativeMarkdownLinks from '../../../utils/extract-relative-markdown-links.js';
import hasOrderedSkillSections from '../../../utils/has-ordered-skill-sections.js';
import isKebabCaseId from '../utils/is-kebab-case-id.js';
import normalizeSkillNamespace from '../utils/normalize-skill-namespace.js';
import parseOpenAiSkillMetadata from '../utils/parse-openai-skill-metadata.js';
import parseSkillFrontmatter from '../../../utils/parse-skill-frontmatter.js';
import resolveSkillContainer from '../utils/resolve-skill-container.js';
import validateOpenClawMetadata from '../utils/validate-openclaw-metadata.js';

const HEX_COLOR_PATTERN = /^#[0-9a-f]{6}$/i;
const REQUIRED_OPENAI_INTERFACE_KEYS = [
  'display_name',
  'short_description',
  'icon_small',
  'icon_large',
  'default_prompt',
  'brand_color',
];

function isRelativePath(value) {
  const trimmed = String(value ?? '').trim();
  return Boolean(trimmed) && !path.isAbsolute(trimmed) && !/^[a-z]+:\/\//i.test(trimmed);
}

const legacyTypes = new Set(['generic', 'advisor', 'workflow', 'integration', 'coding', 'meta']);
const statuses = new Set(['todo', 'in-progress', 'needs-review', 'complete']);

function isId(value) {
  return typeof value === 'string' && value === value.trim() && isKebabCaseId(value);
}

function isLocalResource(root, value) {
  const relative = path.relative(root, path.resolve(root, value));
  return isRelativePath(value) && relative !== '..' && !relative.startsWith('..' + path.sep);
}

function checkPlaceholders(content, file, errors) {
  const tokens = content.match(
    /(?<!\$){{\s*[a-z][a-z0-9_]*\s*}}|\{%\s*(?:fill|if|endif|include|parent)\b/g,
  );
  if (tokens) errors.push(`Unresolved placeholders in ${file}: ${[...new Set(tokens)].join(', ')}`);
}

function validateFrontmatter(frontmatter, { namespace, publisher, expectedType }, errors) {
  const { name, description, metadata, license } = frontmatter;
  if (!isId(name) || !name.startsWith(getSkillNamespacePrefix(namespace))) {
    errors.push(`Expected a lowercase kebab-case name starting with ${namespace}-.`);
  }
  if (typeof description !== 'string' || !description.trim())
    errors.push('Missing skill description.');
  if (license !== 'MIT') errors.push('Frontmatter license must equal MIT.');
  for (const key of ['type', 'org', 'version', 'standard', 'owner', 'status', 'tags', 'openclaw']) {
    if (Object.hasOwn(frontmatter, key)) errors.push(`Use metadata.${key} in SKILL.md.`);
  }
  if (!metadata || typeof metadata !== 'object' || Array.isArray(metadata)) {
    errors.push('SKILL.md metadata must be a mapping.');
    return;
  }
  const { type, org, standard, owner, tags, status, openclaw } = metadata;
  const legacy =
    !['org', 'standard', 'status'].some((key) => Object.hasOwn(metadata, key)) &&
    SKILL_ORG_IDS.includes(owner) &&
    legacyTypes.has(type);
  if (expectedType && type !== expectedType) errors.push(`Expected skill type ${expectedType}.`);
  if (type === 'advisor' && !String(name).endsWith('-advisor'))
    errors.push('An advisor name must end in -advisor.');
  errors.push(...validateOpenClawMetadata(openclaw));
  if (!Array.isArray(tags) || !tags.every(isId) || new Set(tags).size !== tags.length) {
    errors.push('metadata.tags must be a list of unique kebab-case IDs.');
  }
  if (legacy) {
    if (owner !== publisher) errors.push(`Expected legacy owner ${publisher}.`);
    if (
      Array.isArray(tags) &&
      (!tags.includes(owner) ||
        !tags.includes(type) ||
        tags.some((tag) => SKILL_ORG_IDS.includes(tag) && tag !== owner) ||
        !tags.some((tag) => tag !== owner && tag !== type))
    ) {
      errors.push('Legacy tags must include the selected publisher, type and a separate category.');
    }
    return 'legacy';
  }
  if (org !== publisher) errors.push(`Expected metadata.org to be ${publisher}.`);
  if (!skillTypes.has(type))
    errors.push(`Expected metadata.type to be one of ${[...skillTypes.keys()].join(', ')}.`);
  if (!statuses.has(status)) errors.push('Missing or invalid metadata.status.');
  if (standard !== undefined && (!isId(standard) || tags?.[0] !== standard))
    errors.push('metadata.standard must be a kebab-case ID and the first tag.');
  if (owner !== undefined && !isId(owner)) errors.push('metadata.owner must be a domain ID.');
  return 'current';
}

async function checkLinks(root, source, targets, errors) {
  for (const target of targets) {
    const file = target.split(/[?#]/)[0];
    const resolved = path.resolve(path.dirname(source), file);
    if (
      path.isAbsolute(file) ||
      !isLocalResource(root, path.relative(root, resolved)) ||
      !(await pathExists(resolved))
    ) {
      errors.push(`Broken relative link in ${path.relative(root, source)}: ${target}`);
    }
  }
}

async function checkGuide(root, guide, metadata, errors) {
  const file = path.join(root, guide);
  if (!(await pathExists(file))) {
    errors.push('Missing bundled guide: ' + guide);
    return;
  }
  const guideText = await readFile(file, 'utf8');
  const fields = parseSkillFrontmatter(guideText);
  const headings = extractTopLevelSkillHeadings(guideText);
  if (!fields || !headings.includes('## Rules')) {
    errors.push(`Empty or incomplete bundled guide: ${guide}. Include frontmatter and Rules.`);
  } else {
    for (const key of ['standard', 'owner']) {
      if (metadata && fields[key] !== metadata[key])
        errors.push(`${guide} and advisor disagree on ${key}.`);
    }
    if (!Array.isArray(fields.tags)) errors.push(`Missing or invalid tags in ${guide}.`);
  }
  if (fields && hasManagementMetadata(fields))
    errors.push(guide + ': only portable guide copies carry managed-by, source or version.');
  // Literal examples may teach guided templating or other placeholder syntax.
  checkPlaceholders(
    markdown.render(guideText, { code: () => '', codespan: () => '' }),
    guide,
    errors,
  );
  const targets = new Set(extractRelativeMarkdownLinks(guideText));
  await checkLinks(root, file, targets, errors);
  return fields?.tags;
}

async function validateSkillMarkdown(root, content, frontmatter, format, namespace, errors) {
  const type = frontmatter?.metadata?.type;
  const links = new Set(extractRelativeMarkdownLinks(content));
  await checkLinks(root, path.join(root, 'SKILL.md'), links, errors);
  if (format === 'legacy') {
    if (!extractTopLevelSkillHeadings(content).includes('## Workflow'))
      errors.push('Missing legacy Workflow section.');
    return;
  }
  const readme = path.join(root, 'README.md');
  const usage = (await pathExists(readme)) ? await readFile(readme, 'utf8') : '';
  if (!usage.trim()) errors.push('Missing or empty skill README.md.');
  checkPlaceholders(usage, 'README.md', errors);
  // Only the Canon build owns this placeholder, and only in metadata.version.
  const source =
    frontmatter.metadata?.org === DEFAULT_SKILL_ORG &&
    frontmatter.metadata.version === '{{ canon_version }}'
      ? content.replace(/^ {2}version: '{{ canon_version }}'$/m, '')
      : content;
  checkPlaceholders(source, 'SKILL.md', errors);
  const contract = skillTypes.get(type);
  if (!contract) return;
  if (!hasOrderedSkillSections(content, contract.order, contract.optional)) {
    errors.push(
      `Expected ${type} sections in template order: ${contract.order.slice(1).join(', ')}.`,
    );
  }
  let files = [];
  if (type === 'advisor') {
    const id = stripSkillNamespace(frontmatter.name, namespace);
    try {
      files = advisorGuide(content, id).files;
    } catch (error) {
      errors.push(error.message);
      return;
    }
  }
  const lists = [];
  for (const guide of bundledGuides(root)) {
    const primary = files.includes(guide);
    const topics = await checkGuide(
      root,
      guide,
      primary ? frontmatter.metadata : undefined,
      errors,
    );
    if (primary) lists.push(topics);
  }
  if (type === 'advisor') {
    const { tags } = frontmatter.metadata;
    if (!lists.every(Array.isArray) || !Array.isArray(tags)) return;
    const inherited = new Set(lists.flat());
    const missing = [...inherited].filter((tag) => !tags.includes(tag));
    const extra = tags.filter((tag) => !inherited.has(tag));
    if (missing.length)
      errors.push(`Missing primary guide topics in metadata.tags: ${missing.join(', ')}.`);
    if (extra.length) errors.push(`Unexpected topics in metadata.tags: ${extra.join(', ')}.`);
  }
}

function validateFolderName({ container, errors, folderName, frontmatterName, namespace }) {
  const namespacePrefix = getSkillNamespacePrefix(namespace);
  const pluginContained = isPluginSkillContainer(container);

  if (pluginContained) {
    if (folderName.startsWith(namespacePrefix)) {
      errors.push(
        `Plugin-contained skill folders must omit the public namespace prefix \`${namespacePrefix}\`: expected \`${stripSkillNamespace(frontmatterName || folderName, namespace)}\`.`,
      );
    }
  } else if (!folderName.startsWith(namespacePrefix)) {
    errors.push(
      `Standalone skill folders must use the public namespace prefix \`${namespacePrefix}\`.`,
    );
  }

  if (folderName.startsWith(`${namespacePrefix}${namespacePrefix}`)) {
    errors.push(`Skill folder repeats the public namespace prefix: ${folderName}`);
  }
  if (frontmatterName && frontmatterName.startsWith(`${namespacePrefix}${namespacePrefix}`)) {
    errors.push(`Frontmatter name repeats the public namespace prefix: ${frontmatterName}`);
  }

  if (frontmatterName) {
    const expectedFolderName = pluginContained
      ? stripSkillNamespace(frontmatterName, namespace)
      : frontmatterName;
    if (folderName !== expectedFolderName) {
      errors.push(
        `Skill folder name must match the expected folder id: expected \`${expectedFolderName}\`.`,
      );
    }
  }
}

async function validateOpenAiMetadata({
  expectedColor,
  errors,
  frontmatterName,
  openAiContent,
  skillPath,
}) {
  checkPlaceholders(openAiContent, 'agents/openai.yaml', errors);
  let parsed;
  try {
    parsed = parseOpenAiSkillMetadata(openAiContent);
  } catch (error) {
    errors.push(`Invalid agents/openai.yaml: ${error.message}`);
    return;
  }
  const { dependencyTools, hasDependencyToolsSection, interfaceValues } = parsed;

  for (const key of REQUIRED_OPENAI_INTERFACE_KEYS) {
    if (!interfaceValues[key]?.trim()) {
      errors.push(`agents/openai.yaml is missing interface.${key}.`);
    }
  }

  if (interfaceValues.default_prompt && frontmatterName) {
    if (!interfaceValues.default_prompt.match(/\$[a-z0-9-]+/g)?.includes(`$${frontmatterName}`)) {
      errors.push('interface.default_prompt must explicitly mention the skill by `$<machine-id>`.');
    }
  }

  const color = interfaceValues.brand_color?.toLowerCase();
  if (color && !HEX_COLOR_PATTERN.test(color)) {
    errors.push('interface.brand_color must be a six-digit hexadecimal color.');
  } else if (color && expectedColor && color !== expectedColor) {
    errors.push(`interface.brand_color must match the Canon type color ${expectedColor}.`);
  }

  for (const key of ['icon_small', 'icon_large']) {
    const iconPath = interfaceValues[key];
    if (!iconPath) {
      continue;
    }

    if (!isLocalResource(skillPath, iconPath)) {
      errors.push(`interface.${key} must be a relative skill path.`);
      continue;
    }

    const resolvedIconPath = path.resolve(skillPath, iconPath);
    if (!(await pathExists(resolvedIconPath))) {
      errors.push(`interface.${key} points to a missing file: ${iconPath}`);
    }
  }

  if (hasDependencyToolsSection) {
    if (dependencyTools.length === 0) {
      errors.push('dependencies.tools must contain at least one tool entry when present.');
    }

    for (const [index, tool] of dependencyTools.entries()) {
      if (!tool.type) {
        errors.push(`dependencies.tools[${index}] is missing type.`);
      }
      if (!tool.value) {
        errors.push(`dependencies.tools[${index}] is missing value.`);
      }
    }
  }
}

/**
 * Check an authored directory without generating or editing a skill.
 *
 * @param {string} skillDir Directory containing SKILL.md.
 * @param {object} options Expected org, namespace, container and optional expectedType.
 * @returns {Promise<object>} Structural errors, warnings and outstanding manual checks.
 */
export async function validateSkillDir(skillDir, options = {}) {
  const skillPath = path.resolve(skillDir);
  const errors = [];
  let branding;
  const publisher = resolveSkillOrg(options.org === undefined ? options.owner : options.org);
  const namespace = normalizeSkillNamespace(options.namespace);
  const container = await resolveSkillContainer(skillPath, options.container);
  const skillFile = path.join(skillPath, 'SKILL.md');
  const hostFile = path.join(skillPath, 'agents/openai.yaml');
  const skillContent = (await pathExists(skillFile)) ? await readFile(skillFile, 'utf8') : '';
  const frontmatter = parseSkillFrontmatter(skillContent);
  if (!frontmatter) {
    errors.push(
      skillContent ? 'SKILL.md frontmatter is missing or malformed.' : 'Missing SKILL.md.',
    );
  } else {
    const format = validateFrontmatter(
      frontmatter,
      { namespace, publisher, expectedType: options.expectedType },
      errors,
    );
    await validateSkillMarkdown(skillPath, skillContent, frontmatter, format, namespace, errors);
    if (
      format === 'current' &&
      frontmatter.metadata.org === DEFAULT_SKILL_ORG &&
      publisher === DEFAULT_SKILL_ORG &&
      namespace === DEFAULT_SKILL_NAMESPACE
    ) {
      branding = skillTypes.get(frontmatter.metadata.type);
      if (branding && branding.emoji !== frontmatter.metadata.openclaw?.emoji)
        errors.push(`Expected Canon type emoji ${branding.emoji}.`);
    }
  }
  const frontmatterName = typeof frontmatter?.name === 'string' ? frontmatter.name : '';
  validateFolderName({
    container,
    errors,
    folderName: path.basename(skillPath),
    frontmatterName,
    namespace,
  });
  if (await pathExists(hostFile)) {
    await validateOpenAiMetadata({
      expectedColor: branding?.color,
      errors,
      frontmatterName,
      openAiContent: await readFile(hostFile, 'utf8'),
      skillPath,
    });
  } else {
    errors.push('Missing agents/openai.yaml.');
  }
  return {
    errors,
    warnings: [],
    skillDir: skillPath,
    manualChecks: [
      'Try a matching request and a near miss. Verify the installed resources and behavior separately.',
    ],
  };
}
