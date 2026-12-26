import { DEFAULT_SKILL_ORG, SKILL_ORG_IDS } from './skill-identity.js';

/**
 * resolves explicit skill publisher independently of its public namespace.
 *
 * @param {unknown} value requested org; omission retains the default.
 * @returns {string} supported org id.
 */
export default function resolveSkillOrg(value = DEFAULT_SKILL_ORG) {
  if (typeof value !== 'string' || !SKILL_ORG_IDS.includes(value)) {
    throw new Error(`Skill org must be one of: ${SKILL_ORG_IDS.join(', ')}`);
  }
  return value;
}
