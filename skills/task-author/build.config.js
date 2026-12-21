// canon-template: build.config.js.mtpl.txt
// canon-partials: []

import render from '../../lib/skill-render.js';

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
