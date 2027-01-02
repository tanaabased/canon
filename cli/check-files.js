import { run } from '@tanaab/clikit';

import manifest from '../package.json' with { type: 'json' };

/** check every requested path, even when an earlier check failed. */
export default function checkFiles(name, description, check, discover) {
  return run({
    name,
    version: manifest.version,
    command: {
      description,
      options: {
        files: {
          type: 'list',
          positional: 'only',
          metavar: 'path',
          default: [],
          minItems: discover ? 0 : 1,
          description: 'paths to check',
        },
      },
      async run({ options, write, error, setExitCode }) {
        const files = options.files.length ? options.files : discover();
        for (const file of files) {
          try {
            await check(file);
          } catch (problem) {
            error(file + ': ' + problem.message);
            setExitCode(1);
            continue;
          }
          await write(file + ' passed\n');
        }
      },
    },
  });
}
