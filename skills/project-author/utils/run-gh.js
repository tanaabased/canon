import runGitHubCli from '../../../lib/run-github-cli.js';

/**
 * run `gh` without shell interpolation.
 *
 * @param {string[]} args `gh` arguments.
 * @param {{input?: string}} [options] optional standard input.
 * @param {{spawnSync?: Function}} [dependencies] injectable process boundary for tests.
 * @returns {{error: Error | null, status: number, stderr: string, stdout: string}} command result.
 */
export default function runGh(args, options = {}, dependencies = {}) {
  const result = runGitHubCli(
    args,
    {
      input: options.input,
      stdio: ['pipe', 'pipe', 'pipe'],
    },
    dependencies,
  );

  return {
    error: result.error ?? null,
    status: result.status ?? 1,
    stderr: result.stderr ?? '',
    stdout: result.stdout ?? '',
  };
}
