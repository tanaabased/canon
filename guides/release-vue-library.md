---
standard: release
owner: release
tags: [release, packaging]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Package a Vue component library

**STANDARD:** [Releases](../standards/releases.md)

## Why

A site can build against local source even when the published package omits a component or stylesheet. A separate consumer tests the files that will actually ship.

## Steps

1. Build the library separately from the documentation with [Vite library mode](https://vite.dev/guide/build#library-mode). Externalize `vue` and declare the supported range in `peerDependencies` so the app supplies one runtime.
2. Match the [package exports](#package-exports) to the built files.
3. Pack the candidate and [build a consumer](#consumer-build) outside the checkout using only public imports.

## Rules

Keep VitePress or other framework adapters under separate exports with optional framework peers. Do not import the adapter from the plain Vue entry. Add types or CommonJS exports only when the package supports and builds them.

## Examples

### Package exports

A package with one ESM entry and stylesheet can expose this small contract, adapted to its actual build output:

```json
{
  "type": "module",
  "files": ["dist/"],
  "exports": {
    ".": { "import": "./dist/components.js" },
    "./style.css": "./dist/style.css"
  }
}
```

### Consumer build

Keep one minimal Vite fixture under `examples/vue/fixture/` with its own package manifest, entry, and component using public imports:

```js
import { ExampleComponent } from '@tanaab/example-components';
import '@tanaab/example-components/style.css';
```

Have the existing Leia examples gate build the package once and pass the absolute candidate tarball path as `COMPONENT_PACKAGE`. Put the following block under `## Testing` in `examples/vue/README.md`. Leia runs it from that scenario directory, copying the sibling fixture outside the checkout and building it against the tarball:

```sh
# should build a consumer against the packed library
fixture_dir="$(mktemp -d)"
trap 'rm -rf "$fixture_dir"' EXIT
cp -R fixture/. "$fixture_dir/"
cd "$fixture_dir"
npm install --ignore-scripts --no-audit --no-fund --package-lock=false "${COMPONENT_PACKAGE:?set the candidate tarball path}"
npm run build
```

## Verification

Confirm the fixture installs the candidate tarball and owns its app and build dependencies. Exclude workspace links, checkout aliases and imports from `src/`. Check that both the public component and stylesheet resolve. Test a framework adapter in a consumer of that framework. Use a browser when mounted behavior matters. Reuse the examples gate rather than repeating the same build during release.

## Related material

- To set up automated publication of the tested tarball, see [Configure `npm` releases](https://github.com/tanaabased/canon/blob/main/guides/release-npm-package.md).
- To try a library in Vue and VitePress, see [Component Playground's consumer examples](https://github.com/tanaabased/component-playground/tree/main/examples).
