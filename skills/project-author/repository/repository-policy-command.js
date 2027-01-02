import { readFileSync } from 'node:fs';
import { run } from '@tanaab/clikit';

import version from '../../../cli/command-version.js';
import { RepositoryPolicyClient, RepositoryPolicyError } from './repository-policy-client.js';
import renderRepositoryPolicyReport from './render-repository-policy-report.js';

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

const metadata = {
  type: 'string',
  metavar: 'path',
  description: 'reviewed JSON plan for the repository description and topics',
};
const plan = { ...metadata, required: true };

// Let clikit validate output switches. Keep write controls and plan paths exact.
function isSupportedFlag(arg) {
  return (
    ['--initialize', '--rename-default', '--metadata', '--json', '--no-json'].includes(arg) ||
    arg?.startsWith('--json=')
  );
}

export function runCli(argv, dependencies = {}) {
  const stdout = dependencies.stdout ?? process.stdout;
  const stderr = dependencies.stderr ?? process.stderr;
  const args = [...argv];
  let jsonStream;
  function route(description, options, execute) {
    return {
      description,
      options: {
        slug: {
          type: 'string',
          positional: 'only',
          metavar: 'OWNER/REPO',
          required: true,
          description: 'repository to inspect or change',
        },
        ...options,
      },
      run({ options, json, setExitCode }) {
        if (argv.some((t) => t.startsWith('-') && !isSupportedFlag(t)))
          throw new Error('Use the documented flags exactly as shown.');
        if (
          argv.filter((t) => t === '--metadata').length > 1 ||
          argv.some((t, i) => t === '--metadata' && (!argv[i + 1] || argv[i + 1].startsWith('-')))
        )
          throw new Error('--metadata requires one JSON file path and cannot be repeated.');
        try {
          const data = options.metadata
            ? JSON.parse((dependencies.readFile ?? readFileSync)(options.metadata, 'utf8'))
            : null;
          const client = dependencies.client ?? new RepositoryPolicyClient();
          const report = execute(client, options.slug, data, options);
          if (json) jsonStream = stdout;
          return json ? report : renderRepositoryPolicyReport(report);
        } catch (error) {
          const knownError =
            error instanceof RepositoryPolicyError
              ? error
              : new RepositoryPolicyError(error.message);
          setExitCode(1);
          if (json) {
            jsonStream = stderr;
            return renderError(knownError);
          } else {
            stderr.write('error: ' + knownError.message + '\n');
            if (knownError.step) stderr.write('step: ' + knownError.step + '\n');
            if (knownError.report) stderr.write(renderRepositoryPolicyReport(knownError.report));
          }
        }
      },
    };
  }
  const cli = {
    name: 'repository-policy',
    envPrefix: 'REPOSITORY_POLICY_JS',
    version,
    debug: false,
    json: true,
    description: 'inspect or update repository settings. only managed owners can apply changes.',
    examples: [
      {
        command: 'bun repository-policy.js inspect tanaabased/canon --json',
        outcome: 'report drift without writing',
      },
    ],
    commands: {
      inspect: route('report managed settings and drift.', {}, (client, slug) =>
        client.inspect(slug),
      ),
      apply: route(
        'apply and verify managed settings.',
        {
          initialize: {
            type: 'boolean',
            default: false,
            description: 'allow initialization of an existing empty repository',
          },
          'rename-default': {
            type: 'boolean',
            default: false,
            description: 'allow renaming the default branch to main',
          },
        },
        (client, slug, _, options) =>
          client.apply(slug, {
            initialize: options.initialize,
            renameDefault: options['rename-default'],
          }),
      ),
      create: route(
        'create a public repository with a README, apply settings and verify.',
        { metadata: plan },
        (client, slug, data) => client.create(slug, data),
      ),
      'inspect-metadata': route(
        'inspect description and topics or preview a plan.',
        { metadata },
        (client, slug, data) => client.inspectMetadata(slug, data),
      ),
      'apply-metadata': route(
        'apply an approved description and complete topic set.',
        { metadata: plan },
        (client, slug, data) => client.applyMetadata(slug, data),
      ),
    },
  };
  // Older callers may put command options before the command.
  let first = 0;
  while (isSupportedFlag(args[first])) first += args[first] === '--metadata' ? 2 : 1;
  if (first && args[first]) args.unshift(...args.splice(first, 1));
  return run(cli, {
    argv: args,
    env: dependencies.env,
    stdout(text) {
      // Preserve the repository policy protocol, including pretty JSON errors on stderr.
      if (jsonStream) jsonStream.write(JSON.stringify(JSON.parse(text), null, 2) + '\n');
      else stdout.write(text);
    },
    stderr: (text) => stderr.write(text),
  });
}
