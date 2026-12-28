import { readFileSync } from 'node:fs';

import {
  RepositoryPolicyClient,
  RepositoryPolicyError,
} from '../skills/project-author/lib/repository-policy-client.js';
import parseRepositoryPolicyArgs from '../skills/project-author/utils/parse-repository-policy-args.js';
import renderRepositoryPolicyReport from '../skills/project-author/utils/render-repository-policy-report.js';

function usage() {
  return `USAGE: bun repository-policy.js <command> OWNER/REPO [options]

COMMANDS:
  inspect OWNER/REPO          read managed settings and report canonical drift
  apply OWNER/REPO            apply managed settings, then verify canonical state
  create OWNER/REPO           create a public README-initialized repo, apply, and verify
  inspect-metadata OWNER/REPO read description/topics or preview a metadata plan
  apply-metadata OWNER/REPO   apply an approved description and complete topic set

Only managed owners can apply changes. Lando and unlisted owners are preview only.

OPTIONS:
  --json                      print machine-readable JSON
  --metadata <path>           JSON plan; required for create and apply-metadata
  --initialize                allow apply to initialize an existing empty repository
  --rename-default            allow apply to rename the current default branch to main
  -h, --help                  show this help
`;
}

function renderError(error) {
  const payload = {
    error: error.message,
  };
  if (error.step) {
    payload.step = error.step;
  }
  if (error.report) {
    payload.report = error.report;
  }
  return payload;
}

/**
 * runs the non-interactive repository-policy command.
 *
 * @param {string[]} argv command arguments without the executable path.
 * @param {object} [dependencies] injectable client and output streams for tests.
 * @returns {number} process-style exit status.
 */
export function runCli(argv, dependencies = {}) {
  const stdout = dependencies.stdout ?? process.stdout;
  const stderr = dependencies.stderr ?? process.stderr;
  let parsed;

  try {
    parsed = parseRepositoryPolicyArgs(argv);
  } catch (error) {
    stderr.write(`${error.message}\n\n${usage()}`);
    return 1;
  }

  if (parsed.help) {
    stdout.write(usage());
    return 0;
  }

  const { command, slug } = parsed;
  const client = dependencies.client ?? new RepositoryPolicyClient();

  try {
    const metadata = parsed.metadataPath
      ? JSON.parse((dependencies.readFile ?? readFileSync)(parsed.metadataPath, 'utf8'))
      : null;
    const report =
      command === 'inspect'
        ? client.inspect(slug)
        : command === 'create'
          ? client.create(slug, metadata)
          : command === 'inspect-metadata'
            ? client.inspectMetadata(slug, metadata)
            : command === 'apply-metadata'
              ? client.applyMetadata(slug, metadata)
              : client.apply(slug, {
                  initialize: parsed.initialize,
                  renameDefault: parsed.renameDefault,
                });
    stdout.write(
      parsed.json ? `${JSON.stringify(report, null, 2)}\n` : renderRepositoryPolicyReport(report),
    );
    return 0;
  } catch (error) {
    const knownError =
      error instanceof RepositoryPolicyError ? error : new RepositoryPolicyError(error.message);
    if (parsed.json) {
      stderr.write(`${JSON.stringify(renderError(knownError), null, 2)}\n`);
    } else {
      stderr.write(`error: ${knownError.message}\n`);
      if (knownError.step) {
        stderr.write(`step: ${knownError.step}\n`);
      }
      if (knownError.report) {
        stderr.write(renderRepositoryPolicyReport(knownError.report));
      }
    }
    return 1;
  }
}

if (import.meta.main) {
  process.exitCode = runCli(process.argv.slice(2));
}
