#!/usr/bin/env bun

import { bold, dim, renderCliHelp, writeLine } from '../cli/bun-cli-support.js';
import {
  DEFAULT_SKILL_NAMESPACE,
  DEFAULT_SKILL_ORG,
  SKILL_ORG_IDS,
  formatSkillContainerIds,
} from '../skills/skill-advisor/validation/skill-identity.js';
import { validateSkillDir } from '../skills/skill-advisor/validation/skill-validator.js';
import formatSkillValidationReport from '../skills/skill-advisor/cli/format-skill-validation-report.js';
import parseValidateSkillArgs from '../skills/skill-advisor/cli/parse-validate-skill-args.js';

function renderUsage(stream = process.stdout) {
  return renderCliHelp(
    {
      usage: `USAGE: ${bold('validate-skill.js', stream)} ${dim('--skill-dir <path> [options]', stream)}`,
      summary: 'check a skill’s metadata, section order, artwork and linked resources.',
      options: [
        '  --skill-dir <path>      skill directory to validate',
        '  --type <type>           expected type override',
        `  --org <id>              publisher: ${SKILL_ORG_IDS.join(', ')} ${dim(`[default: ${DEFAULT_SKILL_ORG}]`, stream)}`,
        `  --namespace <id>        public skill namespace ${dim(`[default: ${DEFAULT_SKILL_NAMESPACE}]`, stream)}`,
        `  --container <id>        folder context: ${dim(formatSkillContainerIds(), stream)}; auto-detected when omitted`,
        '  -h, --help              show this message',
      ],
    },
    stream,
  );
}

async function main() {
  const options = parseValidateSkillArgs(process.argv.slice(2));
  if (options.help) {
    writeLine(process.stdout, renderUsage());
    return true;
  }

  const skillDir = String(options.skillDir ?? '').trim();
  if (!skillDir) throw new Error('Skill directory is required.');

  const result = await validateSkillDir(skillDir, {
    container: options.container,
    expectedType: options.type,
    namespace: options.namespace,
    org: options.org,
  });
  writeLine(process.stdout, formatSkillValidationReport(result));
  return result.errors.length === 0;
}

try {
  const ok = await main();
  if (!ok) process.exitCode = 1;
} catch (error) {
  writeLine(process.stderr, error instanceof Error ? error.message : String(error));
  writeLine(process.stderr, renderUsage(process.stderr));
  process.exitCode = 1;
}
