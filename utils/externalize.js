import path from 'node:path';

// expand only against the skill's inputs. generated files cannot feed another rule.
export default function externalize(canon, files) {
  const rules = canon?.externalize ?? [];
  const outputs = new Map();
  const destinations = new Set();
  const existing = new Set(files.map((file) => file.toLowerCase()));
  function fail(message) {
    throw new Error('canon.externalize: ' + message);
  }
  if (canon && Object.hasOwn(canon, 'portableGuides'))
    fail('replace portableGuides with explicit source and destination pairs');
  if (!Array.isArray(rules) || canon?.externalize === null) fail('expected an array');

  for (const rule of rules) {
    const inplace = typeof rule === 'string';
    if (
      !inplace &&
      (!rule || typeof rule !== 'object' || Array.isArray(rule) || !Object.keys(rule).length)
    )
      fail('expected a pattern or a source-to-destination mapping');
    for (const [pattern, destination] of inplace ? [[rule, rule]] : Object.entries(rule)) {
      if (
        !pattern ||
        pattern.startsWith('!') ||
        !relative(pattern) ||
        typeof destination !== 'string'
      )
        fail('invalid mapping for ' + pattern);
      const parts = pattern.split('/');
      const wildcard = parts.findIndex((part) => /[*?[{(]/.test(part));
      const depth = wildcard === -1 ? parts.length - 1 : wildcard;
      const matches = files.filter((file) => path.matchesGlob(file, pattern));
      if (!matches.length) fail('no files matched ' + pattern);
      for (const file of matches) {
        const output = inplace
          ? file
          : destination
              .replaceAll('{path}', file.split('/').slice(depth).join('/'))
              .replaceAll('{basename}', path.basename(file));
        if (
          !file.endsWith('.md') ||
          !relative(output) ||
          !output.endsWith('.md') ||
          /[*?{}[\]]/.test(output)
        )
          fail('expected Markdown paths: ' + file + ' -> ' + output);
        const key = output.toLowerCase();
        if (outputs.has(file)) fail('overlapping sources: ' + file);
        if (destinations.has(key) || (!inplace && existing.has(key)))
          fail('destination collision: ' + output);
        outputs.set(file, output);
        destinations.add(key);
      }
    }
  }
  return outputs;
}

function relative(file) {
  return (
    !/[\\:\0]/.test(file) && file.split('/').every((part) => part && part !== '.' && part !== '..')
  );
}
