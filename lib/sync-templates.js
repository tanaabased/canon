import { globSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import { YAML } from 'bun';
import { parser } from '@lezer/markdown';

import checkTemplate from '../utils/check-template.js';
import { instructionHeader, partialBlocks, templateBody } from '../utils/template-format.js';

function sources(patterns) {
  return globSync(patterns, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(process.cwd(), path.join(entry.parentPath, entry.name)))
    .sort();
}

function selections(text) {
  const marker = text.match(/^(?:---\r?\n[\s\S]*?\r?\n---\s*)?<!--\s*(canon-template:[\s\S]*?)-->/);
  if (!marker) return;
  const data = YAML.parse(marker[1]);
  const names = data['canon-partials'];
  if (!Array.isArray(names) || names.some((name) => typeof name !== 'string'))
    throw new Error('Expected an ordered canon-partials list.');
  return { parent: data['canon-template'], names };
}

// A selected partial can emit nothing when all its content is conditional.
function canBeEmpty(source) {
  return !source
    .replace(/^\{% parent [\s\S]*? %\}$/gm, '')
    .replace(/^<!-- (?:canon-partial: \S+|\/canon-partial) -->$/gm, '')
    .replace(/\{% if [\s\S]*?\{% endif %\}/g, '')
    .trim();
}

// Only fixed blocks can be replaced without interpreting the template or its parent.
export function reconcile(text, names, parts, baseline) {
  const examples = [];
  parser.parse(text).iterate({
    enter({ name, from, to }) {
      if (name === 'FencedCode' || name === 'CodeBlock') examples.push([from, to]);
    },
  });
  const inExample = (index) => examples.some(([from, to]) => index >= from && index < to);
  for (const match of text.matchAll(/^--- (?:BEGIN|END) INSTRUCTIONS ---\r?$/gm)) {
    if (inExample(match.index)) continue;
    const line = text.slice(0, match.index).split('\n').length;
    throw new Error(
      'line ' + line + ': Leaked template instructions. Keep only the rendered body.',
    );
  }
  const blocks = partialBlocks(text, inExample);
  let next = 0;
  let result = '';
  let offset = 0;
  for (const name of names) {
    const source = parts.get(name);
    if (!source) throw new Error('Unknown partial ' + name);
    const block = blocks[next];
    if (block?.name !== path.basename(name)) {
      if (canBeEmpty(source)) continue;
      throw new Error('Missing or misplaced partial ' + name);
    }
    next++;
    if (source.includes('{%') || block.text === source) continue;
    if (!baseline) throw new Error('Stale ' + name + '. Run bun run sync:templates.');
    if (block.text !== baseline(name))
      throw new Error(
        'Review ' + name + ' manually. Local edits or an unavailable baseline prevent replacement.',
      );
    result += text.slice(offset, block.start) + source;
    offset = block.end;
  }
  if (next !== blocks.length) throw new Error('Unexpected partial ' + blocks[next].name);
  return result + text.slice(offset);
}

export function syncTemplates({ write, previous, report }) {
  const header = instructionHeader(readFileSync('templates/template-instructions.md', 'utf8'));
  const files = sources(['templates/**/*.txt', 'skills/*/templates/**/*.txt']);
  const templates = new Map();
  const sourcesByName = new Map();
  const pending = new Map();

  // Validate parents against the proposed partials before writing any files.
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    const body = templateBody(text).replace(/^(?:[ \t]*\r?\n)+/, '');
    const updated = header.replaceAll('\n', text.includes('\r\n') ? '\r\n' : '\n') + body;
    templates.set(file, updated);
    if (updated !== text) pending.set(file, updated);
  }
  function readInclude(file) {
    if (!templates.has(file)) throw new Error('Unknown source ' + file);
    return templates.get(file);
  }
  for (const [file, updated] of templates) {
    let names;
    try {
      names = checkTemplate(file, updated, { instructions: header, readInclude });
    } catch (error) {
      throw new Error(file + ': ' + error.message, { cause: error });
    }
    if (!names.length) continue;
    const id = path.basename(file);
    if (sourcesByName.has(id)) throw new Error('Ambiguous template name ' + id);
    const parts = new Map();
    for (const name of names) {
      const child = path.join(path.dirname(file), name);
      parts.set(name, child);
    }
    sourcesByName.set(id, parts);
  }

  // Compare bodies only. A checklist edit must never rewrite a rendered section.
  function previousBody(file) {
    const source = previous(file);
    return source == null ? null : templateBody(source).trim();
  }
  for (const file of sources(['*.md', 'docs/**/*.md', 'guides/*.md', 'skills/*/*.md'])) {
    const text = readFileSync(file, 'utf8');
    // A leaked header can push the template marker out of its opening position.
    const { parent, names = [] } = selections(text) ?? {};
    const paths = sourcesByName.get(parent) ?? new Map();
    const parts = new Map(
      [...paths].map(([name, child]) => [name, templateBody(templates.get(child)).trim()]),
    );
    try {
      const updated = reconcile(
        text,
        names,
        parts,
        write ? (name) => previousBody(paths.get(name)) : undefined,
      );
      if (updated !== text) pending.set(file, updated);
      if (write)
        for (const name of names) {
          if (parts.get(name).includes('{%') && previousBody(paths.get(name)) !== parts.get(name))
            report('Review ' + file + ' against ' + name + ' and its parent targets.');
        }
    } catch (error) {
      throw new Error(file + ': ' + error.message, { cause: error });
    }
  }
  for (const [file, text] of pending) {
    if (write) writeFileSync(file, text);
    report((write ? 'Updated ' : 'Stale ') + file);
  }
  return pending.size;
}
