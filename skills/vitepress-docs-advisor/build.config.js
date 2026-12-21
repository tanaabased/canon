// canon-template: build.config.js.mtpl.txt
// canon-partials: []

import render from '../../lib/skill-render.js';

export const canon = {
  externalize: ['standards/*.md', { 'guides/vitepress-docs.md': 'portable/vitepress-docs.md' }],
};

export default { copy: [], render };
