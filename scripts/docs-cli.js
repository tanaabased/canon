import { writeFile } from 'node:fs/promises';
import { renderMarkdown } from '@tanaab/clikit/docs';
import { cli } from '../examples/typescript-cli/merge.ts';

await writeFile(
  new URL('../examples/typescript-cli/reference.md', import.meta.url),
  renderMarkdown(cli),
);
