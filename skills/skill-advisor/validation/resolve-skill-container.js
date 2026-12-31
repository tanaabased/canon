import path from 'node:path';

import pathExists from './path-exists.js';
import { SKILL_CONTAINER_IDS, formatSkillContainerIds } from './skill-identity.js';

/**
 * resolves folder-policy context from an explicit override or the nearest plugin or workspace manifest.
 *
 * @param {string} startPath skill directory or parent directory to inspect.
 * @param {unknown} override explicit container id.
 * @returns {Promise<string>} resolved container id.
 * @throws {Error} when an explicit override is unsupported.
 */
export default async function resolveSkillContainer(startPath, override) {
  const requested = String(override ?? '')
    .trim()
    .toLowerCase();
  if (requested) {
    if (!SKILL_CONTAINER_IDS.includes(requested)) {
      throw new Error(`Skill container must be one of: ${formatSkillContainerIds()}`);
    }
    return requested;
  }

  let currentPath = path.resolve(startPath);
  let previousPath = null;
  while (currentPath && currentPath !== previousPath) {
    if (await pathExists(path.join(currentPath, '.codex-plugin', 'plugin.json'))) {
      return 'codex-plugin';
    }
    if (await pathExists(path.join(currentPath, 'openclaw.plugin.json'))) {
      return 'openclaw-plugin';
    }
    if (await pathExists(path.join(currentPath, '.agent-system', 'agent.yaml'))) {
      return 'agent-workspace';
    }
    previousPath = currentPath;
    currentPath = path.dirname(currentPath);
  }

  return 'standalone';
}
