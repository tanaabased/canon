// canon-template: build.config.js.mtpl.txt
// canon-partials: []

import render from '../../lib/skill-render.js';

export const canon = {
  externalize: [
    'standards/*.md',
    { 'guides/typescript-component-test.md': 'portable/typescript-component-test.md' },
  ],
};

export default { copy: [], render };
