import isKebabCaseId from './is-kebab-case-id.js';
import validateOpenClawMetadata from './validate-openclaw-metadata.js';
import { skillTypes } from './skill-contract.js';
import { getSkillNamespacePrefix } from './skill-identity.js';

const statuses = new Set(['todo', 'in-progress', 'needs-review', 'complete']);

function isId(value) {
  return typeof value === 'string' && value === value.trim() && isKebabCaseId(value);
}

export default function validateFrontmatter(
  frontmatter,
  { namespace, publisher, expectedType },
  errors,
) {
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
  if (expectedType && type !== expectedType) errors.push(`Expected skill type ${expectedType}.`);
  if (type === 'advisor' && !String(name).endsWith('-advisor'))
    errors.push('An advisor name must end in -advisor.');
  errors.push(...validateOpenClawMetadata(openclaw));
  if (!Array.isArray(tags) || !tags.every(isId) || new Set(tags).size !== tags.length) {
    errors.push('metadata.tags must be a list of unique kebab-case IDs.');
  }
  if (org !== publisher) errors.push(`Expected metadata.org to be ${publisher}.`);
  if (!skillTypes.has(type))
    errors.push(`Expected metadata.type to be one of ${[...skillTypes.keys()].join(', ')}.`);
  if (!statuses.has(status)) errors.push('Missing or invalid metadata.status.');
  if (standard !== undefined && (!isId(standard) || tags?.[0] !== standard))
    errors.push('metadata.standard must be a kebab-case ID and the first tag.');
  if (owner !== undefined && !isId(owner)) errors.push('metadata.owner must be a domain ID.');
}
