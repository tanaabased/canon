import { readFileSync, realpathSync, statSync } from 'node:fs';
import path from 'node:path';

import { partialBlocks } from './template-format.js';

export const templateGlobs = [
  'templates/**/{*,.*}.mtpl.txt',
  'skills/*/templates/**/{*,.*}.mtpl.txt',
];
const templateName = /^[^\s/\\]*[^.\s/\\]\.mtpl\.txt$/;

export function readTemplate(file) {
  const source = realpathSync(file);
  if (!statSync(source).isFile()) throw new Error('Expected a template file.');
  if (path.basename(file) !== path.basename(source))
    throw new Error('Keep the source filename ' + path.basename(source) + ' in the symlink.');
  return readFileSync(source, 'utf8');
}

export default function checkTemplate(
  file,
  text,
  { partial = false, parentTargets, readInclude = readTemplate } = {},
) {
  if (/^--- (?:BEGIN|END) INSTRUCTIONS ---\r?$/m.test(text))
    throw new Error('Remove the embedded instructions. Start with the template body.');
  if (!templateName.test(path.basename(file)))
    throw new Error(
      'Append .mtpl.txt to the destination filename, for example guide.md.mtpl.txt or LICENSE.mtpl.txt.',
    );

  function fail(offset, message) {
    const line = text.slice(0, offset).split('\n').length;
    throw new Error('line ' + line + ': ' + message);
  }

  let opening;
  let condition;
  let parentEnd = 0;
  const targets = new Set();
  const overrides = new Set();
  const includes = [];
  for (const { 0: token, index } of text.matchAll(/{%|%}/g)) {
    if (token === '{%') {
      if (opening !== undefined)
        fail(index, 'Close the previous directive before starting another.');
      opening = index;
      continue;
    }
    if (opening === undefined) fail(index, 'Unexpected closing delimiter %}.');
    const start = opening;
    opening = undefined;
    const body = text.slice(start + 2, index);
    const [verb, ...words] = body.trim().split(/\s+/);
    if (!['fill', 'if', 'endif', 'include', 'parent'].includes(verb))
      fail(start, 'Expected fill, if, endif, include or parent.');
    if (verb !== 'endif' && !words.length) fail(start, 'Missing instruction after ' + verb + '.');
    if (!/^ \S/.test(body) || !/\S $/.test(body))
      fail(start, 'Use one space inside each delimiter.');
    const named = (verb === 'fill' || verb === 'if') && words[0].startsWith('[');
    if (verb === 'parent' || named) {
      const id = words[0];
      if (!/^\[[a-z][a-z0-9]*(?:-[a-z0-9]+)*\]$/.test(id) || words.length < 2)
        fail(start, 'Use [target-name] followed by an instruction.');
      const names = verb === 'parent' ? overrides : targets;
      if (names.has(id)) fail(start, 'Duplicate target ' + id + '.');
      names.add(id);
      if (verb === 'parent' && parentTargets && !parentTargets.has(id))
        fail(start, 'Unknown parent target ' + id + '.');
    }
    if (verb === 'fill') continue;

    const before = text.slice(text.lastIndexOf('\n', start) + 1, start);
    const nextLine = text.indexOf('\n', index);
    const after = text.slice(index + 2, nextLine === -1 ? text.length : nextLine);
    if (before.trim() || after.trim()) fail(start, 'Put ' + verb + ' on its own line.');
    if (verb === 'parent') {
      if (text.slice(parentEnd, start).trim())
        fail(start, 'Put parent instructions at the start of the partial.');
      parentEnd = index + 2;
    } else if (verb === 'include') {
      if (partial) fail(start, 'A partial cannot include another template.');
      if (condition?.named) fail(start, 'A named condition cannot select an include.');
      const name = words[0];
      if (
        words.length !== 1 ||
        /[\r\n]/.test(body) ||
        !/^(?:\.\/)?(?:[\w.-]+\/)*[\w.-]+$/.test(name) ||
        name.split('/').includes('..') ||
        !templateName.test(path.basename(name))
      )
        fail(start, 'Include one relative template path ending in .mtpl.txt on this line.');

      includes.push({ name, start, required: !condition });
    } else if (verb === 'if') {
      if (condition !== undefined) fail(start, 'Do not nest conditions.');
      condition = { start, named };
    } else {
      if (words.length) fail(start, 'Remove the instruction after endif.');
      if (condition === undefined) fail(start, 'Unmatched endif.');
      condition = undefined;
    }
  }
  if (opening !== undefined) fail(opening, 'Missing closing delimiter %}.');
  if (condition) fail(condition.start, 'Missing endif for this condition.');

  const blocks = partialBlocks(text);
  if (file.endsWith('.json.mtpl.txt')) {
    if (blocks.length) throw new Error('Omit partial comments in strict JSON.');
  } else if (partial || blocks.length || overrides.size) {
    const block = blocks[0];
    if (
      includes.length ||
      blocks.length !== 1 ||
      block.name !== path.basename(file) ||
      text.slice(parentEnd).trim() !== block.text
    )
      throw new Error(
        'Wrap the partial body in one matching pair of model-template-partial comments after parent instructions.',
      );
  }

  // a partial can target a decision after its include, such as a footer.
  for (const { name, start } of includes) {
    if (overrides.size) fail(start, 'A partial cannot include another template.');
    const child = path.join(path.dirname(file), name);
    try {
      checkTemplate(child, readInclude(child), {
        partial: true,
        parentTargets: targets,
      });
    } catch (error) {
      fail(start, name + ': ' + error.message);
    }
  }
  return includes;
}
