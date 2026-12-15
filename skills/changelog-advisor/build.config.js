export const canon = { portableGuides: ['guides/changelog.md'] };

export default {
  copy: [],
  render: {
    'guides/changelog.md': {
      delimiters: ['{{ }}'],
      values: { canon_version: ({ version }) => version },
    },
  },
};
