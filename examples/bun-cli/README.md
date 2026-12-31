<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Pack a list without duplicates in Bun

Give the [Bun starter](../../templates/bun-cli.js) a comma-separated packing list in `TANAAB_ITEM`. Use repeated `--item` flags to replace it for one trip.

The [Example Tests](https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml) runner bundles the packaged starter with `ansis` and `debug` and puts `packing-list` on `PATH`. Try `packing-list -h` for quick usage or `packing-list --help` for examples.

## Testing

```bash
# should pack each item once by default
TANAAB_ITEM='boots,water bottle,boots' packing-list | grep 'items: boots,water bottle$'
```

Use `--force` to pack two pairs of socks. An explicit `--force=false` turns off repeats even when the environment allows them.

```bash
# should replace the list and keep both pairs
TANAAB_ITEM=boots packing-list --force --item socks --item socks | grep 'items: socks,socks$'

# should pack just one pair
TANAAB_FORCE=1 packing-list --force=false --item socks --item socks | grep 'collected 1$'
```
