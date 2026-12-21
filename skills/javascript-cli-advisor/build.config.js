// canon-template: build.config.js.mtpl.txt
// canon-partials: []

import render from '../../lib/skill-render.js';

export const canon = {
  externalize: ['standards/*.md', { 'guides/javascript-cli.md': 'portable/javascript-cli.md' }],
};

export default { copy: [], render };
