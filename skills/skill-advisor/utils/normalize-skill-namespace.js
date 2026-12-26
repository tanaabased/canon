import isKebabCaseId from './is-kebab-case-id.js';
import { DEFAULT_SKILL_NAMESPACE } from './skill-identity.js';

/**
 * normalizes a public skill namespace while preserving the TANAAB default.
 *
 * @param {unknown} value namespace override supplied by a project or caller.
 * @returns {string} validated kebab-case namespace.
 * @throws {Error} when the override is not a kebab-case id.
 */
export default function normalizeSkillNamespace(value) {
  const namespace = String(value ?? DEFAULT_SKILL_NAMESPACE)
    .trim()
    .toLowerCase();
  if (!isKebabCaseId(namespace)) {
    throw new Error(
      `Skill namespace must use lowercase letters, digits, and hyphens: ${namespace}`,
    );
  }
  return namespace;
}
