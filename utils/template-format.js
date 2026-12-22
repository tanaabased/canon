import { YAML } from 'bun';

export function partialBlocks(text, skip = () => false) {
  const blocks = [];
  let open;
  for (const line of text.matchAll(
    /^(?:<!-- |# |\/\/ )(?:model-template-partial: (\S+)|\/model-template-partial)(?: -->)?\r?$/gm,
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
  const marker = text.match(/^(?:---\r?\n[\s\S]*?\r?\n---\s*)?<!--\s*(model-template:[\s\S]*?)-->/);
  if (!marker) return;
  const data = YAML.parse(marker[1]);
  const names = data['model-template-partials'];
  if (!Array.isArray(names) || names.some((name) => typeof name !== 'string'))
    throw new Error('Expected an ordered model-template-partials list.');
  return { parent: data['model-template'], names };
}
