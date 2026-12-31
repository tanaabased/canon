<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Pack a list without duplicates in Bash

The [Bash starter](../../templates/bash-cli.sh) takes a comma-separated packing list from `TANAAB_ITEM`. Repeated `--item` flags replace the list for one trip.

Use the isolated [Example Tests](https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml) runner. It puts the packaged `bash-cli.sh` on `PATH`. Run `bash-cli.sh -h` for quick usage or `bash-cli.sh --help` for examples.

## Testing

```bash
# should pack each item once by default
TANAAB_ITEM='boots,water bottle,boots' bash-cli.sh | grep -Fx 'note: received repeatable items: boots,water bottle'
```

Keep two pairs of socks this time. The inherited list stays out of the result.

```bash
# should replace the list and keep both pairs
TANAAB_ITEM=boots bash-cli.sh --force --item socks --item socks | grep -Fx 'note: received repeatable items: socks,socks'

# should turn off duplicates even when the environment allows them
TANAAB_FORCE=1 bash-cli.sh --force=false --item socks --item socks | grep -Fx 'done: collected 1'
```
