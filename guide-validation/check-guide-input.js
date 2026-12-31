import { realpathSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { checkSourceGuide } from './guide-validation.js';
import { skillResources } from '../packaging/portable-guides.js';

export default async function checkGuideInput(root, input) {
  const target = path.relative(root, realpathSync(input));
  if (/^guides\/[a-z0-9-]+\.md$/.test(target)) checkSourceGuide(root, target);
  else if (/^skills\/[a-z0-9-]+$/.test(target)) {
    const config = path.join(root, target, 'build.config.js');
    if (realpathSync(config) !== config) throw new Error('Expected a regular Canon build config.');
    const { canon } = await import(pathToFileURL(config).href);
    if (!skillResources(root, target, canon).some((plan) => plan.guide))
      throw new Error('No current or declared guides to check.');
  } else throw new Error('Expected a Canon guide or skill directory.');
}
