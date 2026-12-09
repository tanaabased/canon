import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

import pathExists from '../../../utils/path-exists.js';
import {
  CANON_DESCRIPTION_PREFIX,
  CANON_SKILL_BRAND_COLOR,
  CANON_SKILL_LICENSE,
  CANON_SKILL_PREFIX,
  DEFAULT_SKILL_OWNER,
  SKILL_OWNER_IDS,
  formatSkillTypeIds,
  getSkillNamespacePrefix,
  getSkillType,
  isPluginSkillContainer,
  isKnownSkillType,
  stripSkillNamespace,
} from './skill-contract.js';
import extractRelativeMarkdownLinks from '../../../utils/extract-relative-markdown-links.js';
import hasOrderedSkillSections from '../utils/has-ordered-skill-sections.js';
import isKebabCaseId from '../utils/is-kebab-case-id.js';
import normalizeSkillNamespace from '../utils/normalize-skill-namespace.js';
import parseOpenAiSkillMetadata from '../utils/parse-openai-skill-metadata.js';
import parseSkillFrontmatter from '../../../utils/parse-skill-frontmatter.js';
import resolveSkillContainer from '../utils/resolve-skill-container.js';
import resolveSkillOwner from '../utils/resolve-skill-owner.js';
import validateOpenClawMetadata from '../utils/validate-openclaw-metadata.js';
const AUXILIARY_DOCS = [
  'README.md',
  'CHANGELOG.md',
  'INSTALLATION.md',
  'INSTALLATION_GUIDE.md',
  'QUICK_REFERENCE.md',
];
const OPTIONAL_RESOURCE_NAMES = [
  'assets',
  'bin',
  'lib',
  'references',
  'scripts',
  'templates',
  'test',
  'utils',
];
const KEBAB_CASE_HELPER_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*(\.[a-z0-9]+)?$/;
const HEX_COLOR_PATTERN = /^#[0-9a-f]{6}$/i;
const RELATIONSHIP_SECTION_HEADING = '## Relationship to Other Skills';

const REQUIRED_FRONTMATTER_FIELDS = [
  { key: 'name', message: "SKILL.md frontmatter must contain 'name'." },
  { key: 'description', message: "SKILL.md frontmatter must contain 'description'." },
  { key: 'license', message: "SKILL.md frontmatter must contain 'license'." },
  { key: 'metadata', message: "SKILL.md frontmatter must contain 'metadata'." },
];
const FORBIDDEN_TOP_LEVEL_FIELDS = [
  { key: 'type', message: 'Use SKILL.md frontmatter `metadata.type`, not top-level `type`.' },
  { key: 'owner', message: 'Use SKILL.md frontmatter `metadata.owner`, not top-level `owner`.' },
  { key: 'tags', message: 'Use SKILL.md frontmatter `metadata.tags`, not top-level `tags`.' },
];
const REQUIRED_METADATA_FIELDS = [
  { key: 'type', message: "SKILL.md frontmatter metadata must contain 'type'." },
  { key: 'owner', message: "SKILL.md frontmatter metadata must contain 'owner'." },
  { key: 'tags', message: "SKILL.md frontmatter metadata must contain 'tags'." },
  { key: 'openclaw', message: "SKILL.md frontmatter metadata must contain 'openclaw'." },
];
const REQUIRED_OPENAI_INTERFACE_KEYS = [
  'display_name',
  'short_description',
  'icon_small',
  'icon_large',
  'default_prompt',
  'brand_color',
];

function hasTanaabBasedPrefix(value) {
  return /^tanaab[- ]based\s+/i.test(String(value ?? '').trim());
}

function isRelativePath(value) {
  const trimmed = String(value ?? '').trim();
  return Boolean(trimmed) && !path.isAbsolute(trimmed) && !/^[a-z]+:\/\//i.test(trimmed);
}

function getSkillMetadata(frontmatter) {
  if (!frontmatter || typeof frontmatter !== 'object') {
    return null;
  }

  const metadata = frontmatter.metadata;
  if (!metadata || typeof metadata !== 'object' || Array.isArray(metadata)) {
    return null;
  }

  return metadata;
}

function pushMissingFieldErrors(source, fieldSpecs, errors) {
  for (const { key, message } of fieldSpecs) {
    if (!source?.[key]) {
      errors.push(message);
    }
  }
}

function pushForbiddenFieldErrors(source, fieldSpecs, errors) {
  if (!source || typeof source !== 'object') {
    return;
  }

  for (const { key, message } of fieldSpecs) {
    if (Object.hasOwn(source, key)) {
      errors.push(message);
    }
  }
}

function normalizeLowercaseString(value) {
  if (typeof value !== 'string') {
    return null;
  }

  return value.trim().toLowerCase() || null;
}

function normalizeTagList(tags) {
  if (!Array.isArray(tags)) {
    return null;
  }

  return tags.map((tag) => String(tag).trim().toLowerCase()).filter(Boolean);
}

function validateNormalizedTags({ normalizedTags, actualOwner, actualType, errors, warnings }) {
  if (!normalizedTags) {
    return;
  }

  if (normalizedTags.length === 0) {
    errors.push('SKILL.md frontmatter metadata.tags must not be empty.');
  }
  if (new Set(normalizedTags).size !== normalizedTags.length) {
    errors.push('SKILL.md frontmatter metadata.tags must not contain duplicates.');
  }

  for (const tag of normalizedTags) {
    if (!isKebabCaseId(tag)) {
      errors.push(`Skill tag must use lowercase letters, digits, and hyphens only: ${tag}`);
    }
    if (SKILL_OWNER_IDS.includes(tag) && tag !== actualOwner) {
      errors.push(`Skill tags must not include a competing owner tag: ${tag}`);
    }
  }

  if (actualOwner && !normalizedTags.includes(actualOwner)) {
    errors.push(`Skill tags must include the selected owner tag: ${actualOwner}`);
  }
  if (actualType && !normalizedTags.includes(actualType)) {
    errors.push(`Skill tags must include the selected type tag: ${actualType}`);
  }

  const categoryTags = normalizedTags.filter(
    (tag) => !SKILL_OWNER_IDS.includes(tag) && tag !== actualOwner && tag !== actualType,
  );
  if (categoryTags.length === 0) {
    errors.push(
      'Skill tags must include at least one additional category tag beyond owner and type.',
    );
  }

  if (normalizedTags.length > 5) {
    warnings.push('Keep skill tags short. Prefer a minimal tag set instead of a keyword dump.');
  }
}

function validateFrontmatter({
  errors,
  frontmatter,
  namespace,
  requestedOwner,
  requestedType,
  warnings,
}) {
  pushMissingFieldErrors(frontmatter, REQUIRED_FRONTMATTER_FIELDS, errors);
  pushForbiddenFieldErrors(frontmatter, FORBIDDEN_TOP_LEVEL_FIELDS, errors);

  const metadata = getSkillMetadata(frontmatter);
  if (!metadata) {
    errors.push("SKILL.md frontmatter 'metadata' must be a mapping.");
  } else {
    pushMissingFieldErrors(metadata, REQUIRED_METADATA_FIELDS, errors);
    if (metadata.openclaw) {
      errors.push(...validateOpenClawMetadata(metadata.openclaw));
    }
  }

  const rawDeclaredType = metadata?.type;
  const rawDeclaredOwner = metadata?.owner;
  const declaredTags = metadata?.tags;
  const declaredType = normalizeLowercaseString(rawDeclaredType);
  const actualType = declaredType ?? requestedType ?? 'generic';
  let actualOwner = requestedOwner;
  try {
    actualOwner = resolveSkillOwner(rawDeclaredOwner);
  } catch (error) {
    errors.push(`SKILL.md metadata.owner: ${error.message}`);
  }
  const namespacePrefix = getSkillNamespacePrefix(namespace);

  if (rawDeclaredType && typeof rawDeclaredType !== 'string') {
    errors.push('SKILL.md frontmatter metadata.type must be a string.');
  }
  if (rawDeclaredOwner !== undefined && typeof rawDeclaredOwner !== 'string') {
    errors.push('SKILL.md frontmatter metadata.owner must be a string.');
  }

  if (requestedType && declaredType && declaredType !== requestedType) {
    errors.push(
      `SKILL.md metadata.type must match the requested type: expected \`${requestedType}\`.`,
    );
  }
  if (actualOwner !== requestedOwner) {
    errors.push(
      `SKILL.md metadata.owner must match the requested owner: expected \`${requestedOwner}\`.`,
    );
  }
  if (declaredType && !isKnownSkillType(declaredType)) {
    errors.push(`SKILL.md metadata.type must be one of: ${formatSkillTypeIds()}`);
  }
  if (
    namespace === CANON_SKILL_PREFIX &&
    frontmatter.description &&
    !hasTanaabBasedPrefix(frontmatter.description)
  ) {
    errors.push(`Frontmatter description must start with \`${CANON_DESCRIPTION_PREFIX.trim()}\`.`);
  }
  if (frontmatter.license && frontmatter.license !== CANON_SKILL_LICENSE) {
    errors.push(`Frontmatter license must equal \`${CANON_SKILL_LICENSE}\`.`);
  }
  if (frontmatter.name && !isKebabCaseId(frontmatter.name)) {
    errors.push('Frontmatter name must use lowercase letters, digits, and single hyphens only.');
  }
  if (frontmatter.name && !frontmatter.name.startsWith(namespacePrefix)) {
    errors.push(`Frontmatter name must start with \`${namespacePrefix}\`.`);
  }

  if (actualType === 'advisor' && !frontmatter.name?.endsWith('-advisor')) {
    errors.push('An advisor name must end in -advisor.');
  }
  if (declaredTags && !Array.isArray(declaredTags)) {
    errors.push('SKILL.md frontmatter metadata.tags must be a list of strings.');
  }

  validateNormalizedTags({
    actualOwner,
    actualType,
    errors,
    normalizedTags: normalizeTagList(declaredTags),
    warnings,
  });

  return { actualOwner, actualType };
}

async function validateSkillMarkdown({ actualType, errors, skillContent, skillPath, warnings }) {
  const typeDefinition = getSkillType(actualType);
  if (
    typeDefinition &&
    !hasOrderedSkillSections(
      skillContent,
      typeDefinition.sectionOrder,
      typeDefinition.optionalTopLevelHeadings,
    )
  ) {
    errors.push(
      `\`${actualType}\` skills must use the section order defined by the canonical ${actualType} template owned by tanaab-skill-author.`,
    );
  }

  for (const relativeTarget of extractRelativeMarkdownLinks(skillContent)) {
    const [targetPath] = relativeTarget.split('#', 1);
    const resolvedTarget = path.resolve(skillPath, targetPath);
    if (!(await pathExists(resolvedTarget))) {
      errors.push(`Broken relative link in SKILL.md: ${relativeTarget}`);
    }
  }

  if (skillContent.includes(RELATIONSHIP_SECTION_HEADING)) {
    warnings.push(
      'Avoid `## Relationship to Other Skills` unless the scope has already been challenged.',
    );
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
  actualOwner,
  errors,
  frontmatterName,
  namespace,
  openAiContent,
  skillPath,
  warnings,
}) {
  let parsed;
  try {
    parsed = parseOpenAiSkillMetadata(openAiContent);
  } catch {
    errors.push('agents/openai.yaml must contain valid YAML.');
    return;
  }
  const { dependencyTools, hasDependencyToolsSection, interfaceValues, policyValues } = parsed;

  for (const key of REQUIRED_OPENAI_INTERFACE_KEYS) {
    if (!interfaceValues[key]) {
      errors.push(`agents/openai.yaml is missing interface.${key}.`);
    }
  }

  if (interfaceValues.default_prompt && frontmatterName) {
    if (!interfaceValues.default_prompt.includes(`$${frontmatterName}`)) {
      errors.push('interface.default_prompt must explicitly mention the skill by `$<machine-id>`.');
    }
  }

  if (
    namespace === CANON_SKILL_PREFIX &&
    interfaceValues.brand_color &&
    interfaceValues.brand_color !== CANON_SKILL_BRAND_COLOR
  ) {
    errors.push(`interface.brand_color must equal \`${CANON_SKILL_BRAND_COLOR}\`.`);
  } else if (interfaceValues.brand_color && !HEX_COLOR_PATTERN.test(interfaceValues.brand_color)) {
    errors.push('interface.brand_color must be a six-digit hexadecimal color.');
  }

  for (const key of ['icon_small', 'icon_large']) {
    const iconPath = interfaceValues[key];
    if (!iconPath) {
      continue;
    }

    if (!isRelativePath(iconPath)) {
      errors.push(`interface.${key} must be a relative skill path.`);
      continue;
    }

    const resolvedIconPath = path.resolve(skillPath, iconPath);
    if (!(await pathExists(resolvedIconPath))) {
      errors.push(`interface.${key} points to a missing file: ${iconPath}`);
    }
  }

  if (actualOwner && interfaceValues.display_name) {
    const ownerLabel = `${actualOwner[0].toUpperCase()}${actualOwner.slice(1)} `;
    if (interfaceValues.display_name.startsWith(ownerLabel)) {
      warnings.push(
        'display_name is owner-prefixed. Keep display_name unprefixed unless explicitly requested.',
      );
    }
  }

  if (
    namespace === CANON_SKILL_PREFIX &&
    interfaceValues.short_description &&
    !hasTanaabBasedPrefix(interfaceValues.short_description)
  ) {
    errors.push(
      `interface.short_description must start with \`${CANON_DESCRIPTION_PREFIX.trim()}\`.`,
    );
  }

  if (
    policyValues.allow_implicit_invocation &&
    !['true', 'false'].includes(policyValues.allow_implicit_invocation)
  ) {
    errors.push('policy.allow_implicit_invocation must be `true` or `false` when present.');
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

async function validateOptionalResources(skillPath, warnings) {
  for (const docName of AUXILIARY_DOCS) {
    if (await pathExists(path.join(skillPath, docName))) {
      warnings.push(`Auxiliary repo-style doc present inside the skill: ${docName}`);
    }
  }

  for (const resourceName of OPTIONAL_RESOURCE_NAMES) {
    const resourcePath = path.join(skillPath, resourceName);
    if (!(await pathExists(resourcePath))) {
      continue;
    }

    const entries = await readdir(resourcePath);
    if (entries.length === 0) {
      warnings.push(`Empty optional resource directory: ${resourceName}/`);
    }

    for (const entry of entries) {
      if (!KEBAB_CASE_HELPER_PATTERN.test(entry) && !entry.includes('.')) {
        warnings.push(
          `Repo-authored helper name should prefer kebab-case: ${resourceName}/${entry}`,
        );
      }
    }
  }
}

function buildManualChecks({ expectedType }) {
  const checks = [
    'Check that the description clearly says what the skill does and when to use it.',
    'Check that the skill owns one narrow, concrete surface.',
    expectedType === 'advisor'
      ? 'Check that Workflow reads the repository guide first, falls back to the complete bundled guide when absent, and preserves local decisions on refresh.'
      : 'Check that governing policies appear in Required Reading with direct links and explicit Always or Before triggers, before the decisions they govern; omit the section only when there are no governing references.',
    'Check required-reading coverage, nested policy dependencies, point-of-use constraints, and conflicting or unnecessary reads; Bundled Resources alone does not establish coverage.',
    'For instruction-following changes, inspect representative traces and artifacts for timely reads and policy compliance, including applicable and inapplicable conditional cases; report unrun trials separately from structural validation.',
    'Check that bundled resources stay local unless they clearly pass the hoist test for repo-root canon.',
    'Check that any repo-root resources referenced by the skill still earn hoisted status through proven reuse, repo-wide contract status, or standalone human value.',
    'Check that skill code uses public bin, internal scripts, orchestration lib, unit-shaped utils, and scoped test roles consistently.',
    'Check that tests remain with their owning scope unless their implementation or coverage is intentionally shared.',
    'Check that bulk standardization preserved the skill purpose unless a behavioral rewrite was requested.',
    'Check whether the skill owns persistent alignment and therefore should retain and tailor `Review Criteria`, or should intentionally omit it as incident-specific, event-specific, or execution-only.',
    'Check that a retained `Review Criteria` facet applies the shared keep, reconcile, deduplicate, consolidate or merge, split, extract, move, tighten, and remove lenses where appropriate without manufacturing work.',
    'Check that Review Criteria supplies concrete read-only Inspect, Compare, and Recommend guidance; implementation and execution checks remain in their owning lifecycle sections.',
    'Check optional Architecture and Testing entry points for applicability, substantive owner-specific criteria or direct required reads, and missing coverage. Omit inapplicable entry points; empty headings and placeholders do not establish coverage.',
    'Check that reviewers follow the shared loading rule from observed contract to owner, applicable criteria, required sections and references, assessment, and cross-owner synthesis; missing criteria must not become an alignment claim.',
  ];

  if (expectedType) {
    checks.unshift(`Check that the selected type \`${expectedType}\` is still the smallest fit.`);
  }

  if (expectedType === 'coding') {
    checks.push(
      'Check that broad discovery language, if present, still funnels toward one dominant implementation pattern.',
      'Check that `Documentation` describes the canonical docs surface for the owned code path.',
      'Check that `Testing` describes one canonical direct-test mechanism with one minimal example.',
      'Check that a retained `Deployment` facet describes one canonical surface-local delivery mechanism and routes independent workflow topology to the workflow owner.',
      'Check that `GitHub Actions` maps the owned lifecycle sections to annotated workflow examples without duplicating doctrine or embedding complete workflow YAML.',
      'Check that every mapped automation path names its canonical `.github/workflows/*.yml` target.',
      'Check that GitHub Actions H3 headings appear only when two or more materially different workflow paths need mapping.',
      'Check whether multiple materially different documentation, testing, or deployment mechanisms mean the skill should split.',
    );
  }

  return checks;
}

/**
 * Validates a skill directory against the canonical frontmatter, section order,
 * OpenAI metadata, resource, and link contracts. The result is data-only so CLI
 * entrypoints can decide how to format and exit.
 *
 * @param {string} skillDir Skill directory to validate.
 * @param {object} [options]
 * @param {'standalone'|'codex-plugin'|'openclaw-plugin'} [options.container] Optional folder-policy context; containing plugin manifests are detected when omitted.
 * @param {string} [options.expectedType] Optional type requested by the caller.
 * @param {string} [options.namespace='tanaab'] Public machine-id namespace declared by the owning project.
 * @param {string} [options.owner='tanaab'] Expected skill owner, independent of namespace.
 * @returns {Promise<{errors: string[], manualChecks: string[], skillDir: string, warnings: string[]}>} Validation report.
 */
export async function validateSkillDir(skillDir, options = {}) {
  const requestedType = normalizeLowercaseString(options.expectedType);
  const skillPath = path.resolve(skillDir);
  const folderName = path.basename(skillPath);
  const errors = [];
  const warnings = [];
  let actualType = requestedType ?? 'generic';
  let requestedOwner = DEFAULT_SKILL_OWNER;
  let actualOwner = DEFAULT_SKILL_OWNER;
  let namespace = CANON_SKILL_PREFIX;

  try {
    requestedOwner = resolveSkillOwner(options.owner);
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
  }

  try {
    namespace = normalizeSkillNamespace(options.namespace);
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
  }

  let container;
  try {
    container = await resolveSkillContainer(skillPath, options.container);
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
    container = await resolveSkillContainer(skillPath);
  }

  if (requestedType && !isKnownSkillType(requestedType)) {
    errors.push(`Requested type must be one of: ${formatSkillTypeIds()}`);
  }

  const skillMdPath = path.join(skillPath, 'SKILL.md');
  const openAiYamlPath = path.join(skillPath, 'agents', 'openai.yaml');
  const [skillMdExists, openAiYamlExists] = await Promise.all([
    pathExists(skillMdPath),
    pathExists(openAiYamlPath),
  ]);

  if (!skillMdExists) {
    errors.push('Missing SKILL.md.');
  }
  if (!openAiYamlExists) {
    errors.push('Missing agents/openai.yaml.');
  }

  let frontmatter = null;
  if (skillMdExists) {
    const skillContent = await readFile(skillMdPath, 'utf8');
    if (!skillContent.startsWith('---\n')) {
      errors.push('SKILL.md must start with YAML frontmatter.');
    }

    frontmatter = parseSkillFrontmatter(skillContent);
    if (!frontmatter) {
      errors.push('SKILL.md frontmatter is missing or malformed.');
    } else {
      ({ actualOwner, actualType } = validateFrontmatter({
        errors,
        frontmatter,
        namespace,
        requestedOwner,
        requestedType,
        warnings,
      }));
    }

    await validateSkillMarkdown({
      actualType,
      errors,
      skillContent,
      skillPath,
      warnings,
    });
  }

  validateFolderName({
    container,
    errors,
    folderName,
    frontmatterName: frontmatter?.name,
    namespace,
  });

  if (openAiYamlExists) {
    const openAiContent = await readFile(openAiYamlPath, 'utf8');
    await validateOpenAiMetadata({
      actualOwner,
      errors,
      frontmatterName: frontmatter?.name,
      namespace,
      openAiContent,
      skillPath,
      warnings,
    });
  }

  await validateOptionalResources(skillPath, warnings);

  return {
    errors,
    manualChecks: buildManualChecks({ expectedType: actualType }),
    skillDir: skillPath,
    warnings,
  };
}
