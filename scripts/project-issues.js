import { run } from '@tanaab/clikit';

import manifest from '../package.json' with { type: 'json' };
import { runProjectIssues } from '../skills/project-author/schema/project-issues-command.js';

export { runProjectIssues };

export function runIssueCli(argv, dependencies = {}, streams = {}) {
  function route(description, metavar, writable = false, multiple = false) {
    const target = {
      positional: 'only',
      metavar,
      description: 'explicit organization or repository target',
    };
    return {
      description,
      options: {
        target: multiple
          ? { ...target, type: 'list', minItems: 1, default: [] }
          : { ...target, type: 'string', required: true },
        ...(writable
          ? {
              apply: {
                type: 'boolean',
                default: false,
                description: 'apply reviewed changes. put this flag last.',
              },
            }
          : {}),
      },
      run({ options, setExitCode }) {
        // The policy checks the original arguments, including exact spelling and final position of --apply.
        const report = runProjectIssues(argv, dependencies);
        if (
          ['blocked', 'failed', 'partial', 'stale'].includes(report.status) ||
          (options.apply && report.status === 'approval_required')
        )
          setExitCode(1);
        return JSON.stringify(report, null, 2);
      },
    };
  }
  return run(
    {
      name: 'project-issues',
      version: manifest.version,
      debug: false,
      description:
        'preview issue settings as JSON. writes require a managed owner and a final --apply.',
      examples: [
        {
          command: 'bun project-issues.js inspect tanaabased/canon',
          outcome: 'compare issue definitions without writing',
        },
      ],
      commands: {
        inspect: route('compare issue definitions without writing.', 'ORG|OWNER/REPO'),
        'add-fields': route('add missing managed estimation fields.', 'ORG', true),
        colors: route('update retained option colors.', 'ORG', true),
        visibility: route('correct field visibility.', 'ORG', true),
        pins: route('show manual pin changes in GitHub settings.', 'ORG'),
        personal: route('add restricted fields for the signed-in owner.', 'OWNER/REPO', true),
        labels: route(
          'preview an organization or synchronize listed repositories.',
          'ORG|OWNER/REPO',
          true,
          true,
        ),
      },
    },
    { argv, ...streams },
  );
}
if (import.meta.main) process.exitCode = await runIssueCli(process.argv.slice(2));
