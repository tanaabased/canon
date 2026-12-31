// model-template: build.config.js.mtpl.txt
// model-template-partials: []
// model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow

import render from '../../packaging/skill-render.js';

const targets = { ...render };
for (const kind of ['bug', 'feature', 'task']) {
  const file = `templates/${kind}.yml.mtpl.txt`;
  targets[file] = {
    delimiters: ['{{ }}'],
    values: {
      canon_management: ({ version }) =>
        `managed-by: tanaab/canon\n# source: ${file}\n# version: ${version}`,
    },
  };
}

export const canon = { externalize: ['standards/*.md'] };

export default { copy: [], render: targets };
