import { defineCommand } from '@tanaab/clikit';
function slug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const command = defineCommand({
  description: 'turn a title into a URL slug.',
  options: {
    title: {
      type: 'string',
      positional: 'only',
      required: true,
      description: 'title with ASCII letters or digits',
    },
  },
  examples: [{ command: "slug 'First Flight'", outcome: 'print first-flight' }],
  run({ options }) {
    const result = slug(options.title);
    if (!result) throw new Error('provide one title with ASCII letters or digits');
    return result;
  },
});
