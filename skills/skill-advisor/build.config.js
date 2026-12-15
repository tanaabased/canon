export default {
  entrypoints: ['scripts/validate-skill.js'],
  copy: [],
  render: {
    'guides/skill-authoring.md': {
      delimiters: ['{{ }}'],
      values: { canon_version: ({ version }) => version },
    },
  },
};
