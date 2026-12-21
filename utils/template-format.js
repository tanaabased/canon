import { YAML } from 'bun';

export function instructionHeader(source) {
  const instructions = source.replaceAll('\r\n', '\n').trim();
  if (!instructions || /^--- (?:BEGIN|END) /m.test(instructions))
    throw new Error('Expected shared instructions without template boundaries.');
  if (instructions.split('\n').some((line) => line.length > 80))
    throw new Error('Wrap shared instructions at 80 characters.');
  return '--- BEGIN INSTRUCTIONS ---\n' + instructions + '\n--- END INSTRUCTIONS ---\n\n';
}

// Skip blank lines without stripping indentation or changing the first native line.
export function templateBody(text) {
  const boundaries = [...text.matchAll(/^--- (BEGIN|END) INSTRUCTIONS ---\r?$/gm)];
  if (!boundaries.length && !text.startsWith('--- BEGIN INSTRUCTIONS')) return text;
  const [start, end] = boundaries;
  if (boundaries.length !== 2 || start.index !== 0 || start[1] !== 'BEGIN' || end[1] !== 'END')
    throw new Error(
      'Invalid template boundaries. Preserve the original body and repair the header.',
    );
  return text.slice(end.index + end[0].length).replace(/^(?:[ \t]*\r?\n)+/, '');
}

export function partialBlocks(text, skip = () => false) {
  const blocks = [];
  let open;
  for (const line of text.matchAll(
    /^(?:<!-- |# |\/\/ )(?:canon-partial: (\S+)|\/canon-partial)(?: -->)?\r?$/gm,
  )) {
    if (skip(line.index)) continue;
    if (line[0].startsWith('<!--') !== line[0].trimEnd().endsWith('-->'))
      throw new Error('Malformed partial comment.');
    if (line[1]) {
      if (open) throw new Error('Nested partial boundary.');
      open = line;
    } else {
      if (!open) throw new Error('Unmatched closing partial boundary.');
      const end = line.index + line[0].trimEnd().length;
      blocks.push({ name: open[1], start: open.index, end, text: text.slice(open.index, end) });
      open = undefined;
    }
  }
  if (open) throw new Error('Missing closing partial boundary for ' + open[1]);
  return blocks;
}

export function templateSelections(text) {
  const marker = text.match(/^(?:---\r?\n[\s\S]*?\r?\n---\s*)?<!--\s*(canon-template:[\s\S]*?)-->/);
  if (!marker) return;
  const data = YAML.parse(marker[1]);
  const names = data['canon-partials'];
  if (!Array.isArray(names) || names.some((name) => typeof name !== 'string'))
    throw new Error('Expected an ordered canon-partials list.');
  return { parent: data['canon-template'], names };
}
