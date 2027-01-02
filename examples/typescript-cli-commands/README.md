<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Look up a preview site

Use one [command](./bin/sites.ts) to list preview deployments and look up the right address. Both subcommands accept `--file`. Only `list` accepts `--prefix`.

Run from this directory with Bun. Try `./bin/sites.ts` to see the available commands. The default inventory is [sites.json](./sites.json).

## Testing

```bash
# should show the filter in quick help for list
help=$(./bin/sites.ts list -h)
grep -F 'sites list [options]' <<< "$help"
grep -F -- '--prefix' <<< "$help"

# should include an example in the full reference for url
./bin/sites.ts url --help | grep -F 'sites url docs'
```

Switch to the [preview inventory](./preview.json) before choosing a command. Filter by name, then look up the exact match.

```bash
# should find only the docs preview
test "$(./bin/sites.ts --file preview.json list --prefix doc)" = docs-preview

# should resolve the preview address instead of the production address
./bin/sites.ts --file preview.json url docs-preview | grep -Fx 'https://preview.example.org/docs'
```

Use `--` before a site name that looks like an option.

```bash
# should look up the site named --help
./bin/sites.ts --file preview.json url -- --help | grep -Fx 'https://preview.example.org/help'
```
