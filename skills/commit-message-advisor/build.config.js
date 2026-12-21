// canon-template: build.config.js.mtpl.txt
// canon-partials: []

import render from '../../lib/skill-render.js';

export const canon = {
  externalize: ['standards/*.md', { 'guides/commit-message.md': 'portable/commit-message.md' }],
};

export default { copy: [], render };
