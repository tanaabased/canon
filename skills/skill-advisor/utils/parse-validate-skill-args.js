/**
 * Parses the internal skill validator command arguments.
 *
 * @param {string[]} argv Raw argument tokens.
 * @returns {object} Parsed options.
 */
export default function parseValidateSkillArgs(argv) {
  const parsed = {};

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '-h' || arg === '--help') {
      parsed.help = true;
      continue;
    }
    if (
      arg.startsWith('--') &&
      !['--skill-dir', '--type', '--org', '--owner', '--namespace', '--container'].includes(arg)
    ) {
      throw new Error(`Unknown option: ${arg}`);
    }
    if (!arg.startsWith('--')) {
      throw new Error(`Positional arguments are not supported: ${arg}`);
    }

    const value = argv[index + 1];
    if (!value || value.startsWith('--')) throw new Error(`Missing value for ${arg}`);
    const key = arg.slice(2).replace(/-([a-z])/g, (_, char) => char.toUpperCase());
    parsed[key] = value;
    index += 1;
  }

  if (parsed.owner && parsed.org && parsed.owner !== parsed.org) {
    throw new Error('--owner is a legacy alias for --org. Supply one publisher.');
  }
  return parsed;
}
