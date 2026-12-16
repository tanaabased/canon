import path from 'node:path';

export default function checkTemplate(file, text) {
  if (!/^.+\.[^.\s]+\.txt$/.test(path.basename(file)))
    throw new Error('Use <base>.<native-extension>.txt, for example guide.md.txt.');

  function fail(offset, message) {
    const line = text.slice(0, offset).split('\n').length;
    throw new Error('line ' + line + ': ' + message);
  }

  let opening;
  let condition;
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
    if (!['fill', 'if', 'endif'].includes(verb)) fail(start, 'Expected fill, if or endif.');
    if (verb !== 'endif' && !words.length) fail(start, 'Missing instruction after ' + verb + '.');
    if (!/^ \S/.test(body) || !/\S $/.test(body))
      fail(start, 'Use one space inside each delimiter.');
    if (verb === 'fill') continue;

    const before = text.slice(text.lastIndexOf('\n', start) + 1, start);
    const nextLine = text.indexOf('\n', index);
    const after = text.slice(index + 2, nextLine === -1 ? text.length : nextLine);
    if (before.trim() || after.trim()) fail(start, 'Put ' + verb + ' on its own line.');
    if (verb === 'if') {
      if (condition !== undefined) fail(start, 'Do not nest conditions.');
      condition = start;
    } else {
      if (words.length) fail(start, 'Remove the instruction after endif.');
      if (condition === undefined) fail(start, 'Unmatched endif.');
      condition = undefined;
    }
  }
  if (opening !== undefined) fail(opening, 'Missing closing delimiter %}.');
  if (condition !== undefined) fail(condition, 'Missing endif for this condition.');
}
