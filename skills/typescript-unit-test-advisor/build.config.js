// canon-template: build.config.js.mtpl.txt
// canon-partials: []

import render from '../../lib/skill-render.js';

export const canon = {
  externalize: [
    'standards/*.md',
    { 'guides/typescript-unit-test.md': 'portable/typescript-unit-test.md' },
  ],
};

export default { copy: [], render };
