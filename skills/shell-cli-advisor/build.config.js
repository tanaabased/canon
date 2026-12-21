// canon-template: build.config.js.mtpl.txt
// canon-partials: []

import render from '../../lib/skill-render.js';

export const canon = {
  externalize: ['standards/*.md', { 'guides/shell-cli.md': 'portable/shell-cli.md' }],
};

export default { copy: [], render };
