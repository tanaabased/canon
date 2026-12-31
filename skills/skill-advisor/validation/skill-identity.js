export const DEFAULT_SKILL_NAMESPACE = 'tanaab';
export const DEFAULT_SKILL_ORG = 'tanaab';
export const SKILL_ORG_IDS = ['tanaab', 'pirog'];
export const SKILL_CONTAINER_IDS = [
  'standalone',
  'codex-plugin',
  'openclaw-plugin',
  'agent-workspace',
];

export function formatSkillContainerIds() {
  return SKILL_CONTAINER_IDS.join(', ');
}

export function getSkillNamespacePrefix(namespace = DEFAULT_SKILL_NAMESPACE) {
  return `${String(namespace).trim().toLowerCase()}-`;
}

export function isPluginSkillContainer(container) {
  return container === 'codex-plugin' || container === 'openclaw-plugin';
}

export function stripSkillNamespace(value, namespace = DEFAULT_SKILL_NAMESPACE) {
  const normalized = String(value ?? '').trim();
  const prefix = getSkillNamespacePrefix(namespace);
  return normalized.startsWith(prefix) ? normalized.slice(prefix.length) : normalized;
}
