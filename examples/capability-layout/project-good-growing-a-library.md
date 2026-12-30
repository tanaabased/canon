# Grow a library by capability

Consider a library that merges configuration files. The first version has one public function, so the repository root is the capability.

```text
index.ts
merge.ts
merge.spec.ts
package.json
```

## Add a second capability

The library can now explain why a value won. Keep the public exports in `index.ts`. Put each implementation beside its tests. Both features resolve key paths, which now have a name and an owner.

```text
index.ts
package.json
explain/
  explain.ts
  explain.spec.ts
key-path/
  parse.ts
  parse.spec.ts
merge/
  merge.ts
  merge.spec.ts
  merge.component.spec.ts
```

If only `merge` parses paths, leave `parse.ts` and its spec there. A second caller earns the move. A top-level `utils/` directory would hide what the two features share.

## Publish a catalog

A separate package makes sense when people want to install the CLI without importing the library, or consume the library without installing the CLI. Keep each package independently usable.

```text
package.json
packages/
  cli/
    bin/config.ts
    config.component.spec.ts
    package.json
  merge/
    index.ts
    merge.ts
    merge.spec.ts
    package.json
```

Here the CLI delegates merging to the library. Keep the library’s growing folders inside its package if it still needs them. Check that existing public imports work after the move and both packages run their own tests.
