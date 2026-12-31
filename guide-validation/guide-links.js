import path from 'node:path';

import { GFM, parser } from '@lezer/markdown';

import { releaseTag } from '../packaging/guide-revision.js';

const markdown = parser.configure(GFM);
const repository = 'tanaabased/canon';

function label(text) {
  return text.slice(1, -1).trim().replace(/\s+/g, ' ').toLowerCase();
}

// keep offsets into the original file. rendering MARKDOWN back to text would
// also reformat examples, tables, whitespace and front matter.
export function guideLinks(text, { source = false } = {}) {
  const start = text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/)?.[0].length ?? 0;
  const links = [];
  const images = new Set();
  let related = false;
  markdown.parse(text.slice(start)).iterate({
    enter({ name, node, from, to }) {
      const slice = (part) => text.slice(start + part.from, start + part.to);
      if (name === 'ATXHeading2' && node.parent.name === 'Document')
        related = slice(node).trim() === '## Related material';
      if (name === 'Image' && !node.getChild('URL')) {
        const id = node.getChild('LinkLabel');
        const end = node.getChildren('LinkMark')[1];
        if (end) images.add((id && label(slice(id))) || label(slice(node).slice(1, end.to - from)));
      }
      if (name !== 'URL') return;
      const parent = node.parent;
      if (!['Link', 'Image', 'LinkReference'].includes(parent.name)) return;
      const wrapped = slice(node).startsWith('<');
      const first = start + from + Number(wrapped);
      const last = start + to - Number(wrapped);
      const href = text.slice(first, last);
      if (
        source &&
        /^https?:\/\/github\.com\/tanaabased\/canon\/(?:blob|tree)\/main\//i.test(href)
      ) {
        // optional follow-ups can point outside the bundle. keep required inputs local.
        if (
          related &&
          parent.name === 'Link' &&
          /^https:\/\/github\.com\/tanaabased\/canon\/blob\/main\/guides\/[a-z0-9-]+\.md(?:#.*)?$/.test(
            href,
          )
        )
          return;
        throw new Error('Use a relative Canon link instead of ' + href);
      }
      if (!href || /^(?:#|\/\/|[a-z][a-z0-9+.-]*:)/i.test(href)) return;
      const [, namePart, suffix] = /^([^?#]*)(.*)$/.exec(href);
      const file = decodeURIComponent(namePart.replace(/\\([\\()])/g, '$1'));
      if (!file || file.startsWith('/') || file.includes('\\') || file.includes('\0'))
        throw new Error('Expected a relative guide link: ' + href);
      const id = parent.getChild('LinkLabel');
      links.push({
        first,
        last,
        file,
        suffix,
        image: parent.name === 'Image',
        id: id && label(slice(id)),
      });
    },
  });
  for (const link of links) if (images.has(link.id)) link.image = true;
  return links;
}

export function guideTarget(guide, file) {
  const target = path.posix.join(path.posix.dirname(guide), file).replace(/\/$/, '');
  if (target === '..' || target.startsWith('../') || path.isAbsolute(target))
    throw new Error(guide + ': link escapes its root: ' + file);
  return target;
}

// resolve against the canonical guide path even when packaging renamed it.
export function portableGuide(text, guide, revision, isDirectory, include = () => true) {
  if (!releaseTag.test(revision) && !/^[0-9a-f]{40}$/.test(revision))
    throw new Error('Expected a release tag or full source SHA.');
  let result = '';
  let offset = 0;
  for (const link of guideLinks(text)) {
    const target = guideTarget(guide, link.file);
    if (!include(target)) continue;
    const directory = isDirectory(target);
    const route = directory ? 'tree' : 'blob';
    const base = link.image
      ? 'https://raw.githubusercontent.com/' + repository
      : 'https://github.com/' + repository + '/' + route;
    const encoded = target
      .split('/')
      .map((part) => encodeURIComponent(part).replaceAll('(', '%28').replaceAll(')', '%29'))
      .join('/');
    result += text.slice(offset, link.first) + base + '/' + revision + '/' + encoded + link.suffix;
    offset = link.last;
  }
  return result + text.slice(offset);
}
