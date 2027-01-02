<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Merge settings for one run

Start with the [shared settings](./base.json) and apply [local overrides](./local.json). The [command](./bin/merge.ts) merges top-level keys from left to right. Later values win.

Run from this directory with Bun and `jq`. Use `./bin/merge.ts -h` for a quick reminder or `--help` for the [full reference](./reference.md). Regenerate it from the command definition with `bun run docs:cli` at the repository root.

## Testing

```bash
# should change the port and keep the shared host
./bin/merge.ts base.json local.json | jq -e '. == {"host":"localhost","port":8080}'
```

Set `MERGE_INPUT` for a combination you use often. Repeating `--input` replaces the entire list, so you can reverse the order for a single run.

```bash
# should use the inherited files in order
MERGE_INPUT=base.json,local.json ./bin/merge.ts | jq -e '.port == 8080'

# should let the shared settings win for this invocation
MERGE_INPUT=base.json,local.json ./bin/merge.ts --input local.json --input base.json | jq -e '.port == 3000'

# should explain how to override the environment
./bin/merge.ts --help | grep -F 'MERGE_INPUT'
```
