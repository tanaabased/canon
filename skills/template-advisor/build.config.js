// canon-template: build.config.js.mtpl.txt
// canon-partials: []

import render from '../../lib/skill-render.js';

export const canon = { externalize: ['standards/*.md'] };

export default {
  entrypoints: ['scripts/validate-template.js'],
  copy: [],
  render,
};
