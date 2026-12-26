import assert from 'node:assert/strict';

import { portableGuide } from '../utils/guide-links.js';

describe('portable guide links', () => {
  const sha = 'b'.repeat(40);
  const render = (text, ref = sha) =>
    portableGuide(text, 'guides/docs-example.md', ref, (file) => file === 'standards');
  const url = 'https://github.com/tanaabased/canon/';

  it('should rewrite only actual MARKDOWN destinations without restamping the file', () => {
    const text = [
      '---',
      "version: '0.20.0-5-gabc1234'",
      "note: '[keep](./file.md)'",
      '---',
      '[guide](./topic.md?q=1#rule "See also") and [local](#rule)',
      '[site](https://example.com/a.md) [external](https://github.com/tanaabased/canon/blob/main/x.md)',
      '![photo](<../assets/a b.png>) [all](../standards/)',
      '`[example](./topic.md)`',
      '~~~markdown',
      '[guide](./topic.md?q=1#rule "See also")',
      '~~~',
      '',
      '[spec][ref] ![logo][]',
      '',
      '[ref]: ../references/a%20b.md#title',
      '[logo]: ../assets/logo.svg',
    ].join('\r\n');
    assert.equal(
      render(text),
      text
        .replace('./topic.md?q', url + 'blob/' + sha + '/guides/topic.md?q')
        .replace(
          '../assets/a b.png',
          'https://raw.githubusercontent.com/tanaabased/canon/' + sha + '/assets/a%20b.png',
        )
        .replace('../standards/', url + 'tree/' + sha + '/standards')
        .replace('../references/a%20b.md', url + 'blob/' + sha + '/references/a%20b.md')
        .replace(
          '../assets/logo.svg',
          'https://raw.githubusercontent.com/tanaabased/canon/' + sha + '/assets/logo.svg',
        ),
    );
  });

  it('should pin tagged links and preserve examples even when the guide has no version', () => {
    const text = '[docs](../docs/a(b).md#more)\n\n```md\n[docs](../docs/a(b).md#more)\n```';
    assert.equal(
      render(text, 'v1.2.3-beta.1'),
      text.replace('../docs/a(b).md', url + 'blob/v1.2.3-beta.1/docs/a%28b%29.md'),
    );
    assert.equal(render('[same](#anchor)'), '[same](#anchor)');
  });

  it('should reject escaping paths and descriptions that are not GIT refs', () => {
    for (const target of ['../../x.md', '%2e%2e/%2e%2e/x.md', '/tmp/x.md'])
      assert.throws(() => render('[bad](' + target + ')'), /relative|escapes/);
    assert.throws(() => render('[docs](./topic.md)', '1.0.0-3-gdeadbeef'), /release tag/);
  });
});
