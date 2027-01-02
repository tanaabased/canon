<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Pack a list without duplicates in Bash

The [Bash starter](https://github.com/tanaabased/clikit/blob/v0.1.0/starters/items.sh) takes a comma-separated packing list from `TANAAB_ITEM`. Repeated `--item` flags replace the list for one trip.

Use the isolated [Example Tests](https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml) runner. It puts the `clikit` starter as `bash-cli.sh` on `PATH`. Run `bash-cli.sh -h` for quick usage or `bash-cli.sh --help` for examples.

## Testing

```bash
# should pack each item once by default
TANAAB_ITEM='boots,water bottle,boots' bash-cli.sh | grep -Fx 'collected 2'
```

Keep two pairs of socks this time. The inherited list stays out of the result.

```bash
# should replace the list and keep both pairs
TANAAB_ITEM=boots bash-cli.sh --force --item socks --item socks | grep -Fx 'collected 2'

# should turn off duplicates even when the environment allows them
TANAAB_FORCE=1 bash-cli.sh --force=false --item socks --item socks | grep -Fx 'collected 1'
```
