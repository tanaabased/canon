// canon-template: build.config.js.mtpl.txt
// canon-partials: []

import render from '../../lib/skill-render.js';

export const canon = {
  externalize: ['standards/*.md', { 'guides/codex-plugin.md': 'portable/codex-plugin.md' }],
};

export default { copy: [], render };
