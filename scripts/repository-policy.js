import { runCli } from '../skills/project-author/repository/repository-policy-command.js';

export { runCli };

if (import.meta.main) {
  process.exitCode = runCli(process.argv.slice(2));
}
