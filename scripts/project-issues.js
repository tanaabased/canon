import { runProjectIssues } from '../skills/project-author/schema/project-issues-command.js';

export { runProjectIssues };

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
previews never write. only managed owners using the CANON issue policy can apply changes.`;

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
