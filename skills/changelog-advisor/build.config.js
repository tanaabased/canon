// canon-template: build.config.js.mtpl.txt
// canon-partials: []

import render from '../../lib/skill-render.js';

export const canon = {
  externalize: ['standards/*.md', { 'guides/changelog.md': 'portable/changelog.md' }],
};

export default { copy: [], render };
