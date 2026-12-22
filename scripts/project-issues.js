import { inspectGitHubIssueSchema } from '../skills/project-author/lib/schema-inspector.js';
import {
  addMissingGitHubIssueFields,
  synchronizeGitHubIssueFieldColors,
  synchronizeGitHubIssueFieldVisibility,
} from '../skills/project-author/lib/schema-field-synchronizer.js';
import { planGitHubIssueFieldPinning } from '../skills/project-author/lib/schema-field-pinning-planner.js';
import { synchronizeGitHubLabelBatch } from '../skills/project-author/lib/schema-label-batch-synchronizer.js';
import {
  isOrganizationLogin,
  normalizeSchemaTarget,
} from '../skills/project-author/utils/normalize-schema-target.js';

const usage = `USAGE: bun project-issues.js <command> <target> [--apply]

  inspect ORG|OWNER/REPO     compare issue definitions without writing
  add-fields ORG             add missing managed estimation fields
  colors ORG                 update retained option colors
  visibility ORG             correct managed field visibility
  pins ORG                   show manual pin changes in GITHUB settings
  personal OWNER/REPO        add restricted fields for the signed-in owner
  labels ORG                 preview labels across active repositories
  labels OWNER/REPO ...      synchronize only the listed repositories

outputs JSON. changes require --apply. inspect, pins and organization label
previews never write. organization and personal field changes affect the owner.`;

const fields = new Map([
  ['add-fields', addMissingGitHubIssueFields],
  ['personal', addMissingGitHubIssueFields],
  ['colors', synchronizeGitHubIssueFieldColors],
  ['visibility', synchronizeGitHubIssueFieldVisibility],
  ['pins', planGitHubIssueFieldPinning],
]);

/** Recheck the selected changes immediately before writing. Never expand a label batch on apply. */
export function runProjectIssues(argv, dependencies = {}) {
  const [command, ...targets] = argv;
  const apply = targets.at(-1) === '--apply';
  if (apply) targets.pop();
  if (!targets.length || targets.some((value) => !value || value.startsWith('-'))) {
    throw new Error('Specify an explicit target and put --apply last.');
  }
  const [target] = targets;
  const organization = isOrganizationLogin(target);
  if (command === 'labels') {
    if (organization && (apply || targets.length !== 1)) {
      throw new Error('List each selected OWNER/REPO to apply labels.');
    }
    const selection = organization ? { organization: target } : { repositories: targets };
    const preview = synchronizeGitHubLabelBatch(selection, dependencies);
    if (!apply || preview.status !== 'approval_required') return preview;
    return synchronizeGitHubLabelBatch(
      { ...selection, mode: 'apply' },
      {
        ...dependencies,
        authorization: { expected: preview.plannedMutation },
      },
    );
  }
  if (targets.length !== 1) throw new Error('Specify one target.');
  if (apply && ['inspect', 'pins'].includes(command)) throw new Error('This command is read-only.');
  if (command === 'inspect') return inspectGitHubIssueSchema(target, dependencies);
  const execute = fields.get(command);
  if (!execute) throw new Error('Unknown project issue command.');
  const personal = command === 'personal';
  if (personal && organization) throw new Error('Personal fields require OWNER/REPO.');
  if (!personal && !organization)
    throw new Error('Specify the organization login for shared field changes.');
  const preview = execute(target, dependencies);
  if (personal && !preview.account)
    throw new Error('Personal fields require a personal repository.');
  if (!apply || preview.status !== 'approval_required') return preview;
  const expected = preview.plannedMutation;
  const owner = personal ? normalizeSchemaTarget(target).owner : target;
  const login = personal ? expected.account : expected.organization;
  if (login.toLowerCase() !== owner.toLowerCase()) throw new Error('The owner changed.');
  return execute(target, {
    ...dependencies,
    authorization: personal
      ? { approvedAccount: login, expected }
      : { approvedOrganization: login, expected },
  });
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) process.stdout.write(usage + '\n');
  else {
    try {
      const report = runProjectIssues(args);
      process.stdout.write(JSON.stringify(report, null, 2) + '\n');
      if (
        ['blocked', 'failed', 'partial', 'stale'].includes(report.status) ||
        (args.includes('--apply') && report.status === 'approval_required')
      )
        process.exitCode = 1;
    } catch (error) {
      process.stderr.write(error.message + '\n');
      process.exitCode = 1;
    }
  }
}
