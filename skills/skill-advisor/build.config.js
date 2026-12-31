// model-template: build.config.js.mtpl.txt
// model-template-partials: []
// model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow

import render from '../../packaging/skill-render.js';

export const canon = { externalize: ['standards/*.md'] };

export default {
  entrypoints: ['scripts/validate-guide.js', 'scripts/validate-skill.js'],
  copy: [],
  render,
};
