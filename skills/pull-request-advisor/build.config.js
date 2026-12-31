// model-template: build.config.js.mtpl.txt
// model-template-partials: []
// model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow

import render from '../../packaging/skill-render.js';

export const canon = {
  externalize: ['standards/*.md', { 'guides/pull-request.md': 'portable/pull-request.md' }],
};

export default { copy: [], render };
