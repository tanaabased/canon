import { spawnSync } from 'node:child_process';

const INHERITED_PROCESS_OPTIONS = ['cwd', 'env'];

export const GITHUB_API_VERSION_HEADER = 'X-GitHub-Api-Version: 2026-03-10';

export function githubCliResultStatus(result) {
  return result.returncode ?? result.status ?? 1;
}

export function githubCliResultDetail(result) {
  return String(result.stderr || result.error?.message || result.stdout || '').trim();
}

export function flattenGitHubPages(value) {
  if (!Array.isArray(value)) return value;
  return value.every(Array.isArray) ? value.flat() : value;
}

/**
 * run `gh` by name so the host controls routing.
 *
 * @param {string[]} args `gh` arguments.
 * @param {object} [options] spawn options other than `cwd` or `env`.
 * @param {{spawnSync?: typeof spawnSync}} [dependencies] injectable process boundary for tests.
 * @returns {ReturnType<typeof spawnSync>} unmodified process result.
 */
export default function runGitHubCli(args, options = {}, dependencies = {}) {
  for (const key of INHERITED_PROCESS_OPTIONS) {
    if (Object.hasOwn(options, key)) {
      throw new Error(`gh must inherit the active process ${key}.`);
    }
  }

  const spawn = dependencies.spawnSync ?? spawnSync;
  return spawn('gh', args, { encoding: 'utf8', ...options });
}
