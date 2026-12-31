<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Ship a Bun command to Node users

Turn a title into a URL slug. Run the [TypeScript source](./bin/slug.ts) with Bun, then try the same input through the installed npm command on a Node-only path.

Run in [Example Tests](https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml) with Bun, Node and npm. The workflow gives you a disposable `TMPDIR`. Nothing is published.

## Testing

```bash
# should turn a page title into a slug during development
./bin/slug.ts 'First Flight' | grep -Fx first-flight

# should report the source revision from outside the checkout
revision=$(git describe --tags --match 'v[0-9]*' --always)
(cd "$TMPDIR" && "$OLDPWD/bin/slug.ts" --version) | grep -Fx "v${revision#v}"
```

The [build](./build.ts) stamps the [package version](./package.json) and replaces the Bun shebang in the output. Install the archive into a fresh prefix so npm creates the launcher a user gets.

```bash
# should install the built command outside the project
bun run build
npm install --global --prefix "$TMPDIR" "./$(npm pack --silent)"
```

Give the launcher only Node. Leaving Bun on `PATH` could hide an incorrect shebang.

```bash
# should produce the same slug without BUN
ln -s "$(command -v node)" "$TMPDIR/bin/node"
PATH="$TMPDIR/bin" slug 'First Flight' | grep -Fx first-flight

# should report the release version outside the checkout
cd "$TMPDIR"
PATH="$TMPDIR/bin" slug --version | grep -Fx v1.0.0
```
