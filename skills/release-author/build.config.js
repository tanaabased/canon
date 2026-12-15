export default {
  copy: [
    'definitions/**',
    'guides/**',
    'old/guides/**',
    'references/**',
    'standards/**',
    'old/standards/**',
    'templates/**',
    'values/**',
  ],
  render: {
    'guides/docs-changelog.md': {
      delimiters: ['{{ }}'],
      values: { canon_version: ({ version }) => version },
    },
  },
};
