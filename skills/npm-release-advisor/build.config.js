// canon-template: build.config.js.mtpl.txt
// canon-partials: []

import render from '../../lib/skill-render.js';

export const canon = {
  externalize: ['standards/*.md', { 'guides/npm-release.md': 'portable/npm-release.md' }],
};

export default { copy: [], render };
