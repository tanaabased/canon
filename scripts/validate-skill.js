#!/usr/bin/env bun

import { defineCommand, run } from '@tanaab/clikit';

import manifest from '../package.json' with { type: 'json' };
import {
  DEFAULT_SKILL_NAMESPACE,
  DEFAULT_SKILL_ORG,
  SKILL_ORG_IDS,
  formatSkillContainerIds,
} from '../skills/skill-advisor/validation/skill-identity.js';
import { validateSkillDir } from '../skills/skill-advisor/validation/skill-validator.js';
import formatSkillValidationReport from '../skills/skill-advisor/cli/format-skill-validation-report.js';

export const cli = {
  name: 'validate-skill.js',
  version: manifest.version,
  command: defineCommand({
    description: 'check a skill’s metadata, section order, artwork and linked resources.',
    options: {
      'skill-dir': {
        type: 'string',
        metavar: 'path',
        required: true,
        description: 'skill directory to validate',
      },
      type: { type: 'string', description: 'expected skill type' },
      org: {
        type: 'string',
        description: 'publisher: ' + SKILL_ORG_IDS.join(', '),
        default: DEFAULT_SKILL_ORG,
      },
      namespace: {
        type: 'string',
        description: 'public skill namespace',
        default: DEFAULT_SKILL_NAMESPACE,
      },
      container: {
        type: 'string',
        description: 'folder context: ' + formatSkillContainerIds() + '. auto-detect when omitted',
      },
    },
    async run({ options, setExitCode }) {
      const skillDir = options['skill-dir'].trim();
      if (!skillDir) throw new Error('Skill directory is required.');
      const result = await validateSkillDir(skillDir, {
        container: options.container,
        expectedType: options.type,
        namespace: options.namespace,
        org: options.org,
      });
      if (result.errors.length) setExitCode(1);
      return formatSkillValidationReport(result);
    },
  }),
};
if (import.meta.main) process.exitCode = await run(cli);
