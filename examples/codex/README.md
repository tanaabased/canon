# Native Codex Discovery and Cache Upgrade

Install the candidate npm payload in a disposable Codex home and marketplace, damage representative owned cache files, and synchronize them. A fresh native `skills/list` must discover Project Review and the npm release advisor after recovery. No model call or live installation is involved.

The Examples workflow supplies the candidate tarball, Bun and Codex Tools. `setup-codex` provides the isolated home and the CLI for the [native discovery helper](https://github.com/tanaabased/codex-tools/tree/main/examples/native). Run this scenario only in CI on Ubuntu. It deliberately changes the installed cache. For executable commands, see [skill tools](../skill-tools/README.md).

## Setup

```bash
# should extract the candidate and reuse the upstream native discovery helper
mkdir -p "$TMPDIR/package" "$TMPDIR/home" "$TMPDIR/marketplace"
tar -xzf "$CANON_TARBALL" -C "$TMPDIR/package" --strip-components=1
curl --fail --silent --show-error --location https://raw.githubusercontent.com/tanaabased/codex-tools/227b8682216599c382803d82c6bfb7e143e8d866/examples/native/fresh-skills.ts --output "$TMPDIR/fresh-skills.ts"

# should install the candidate into an isolated native marketplace
: "${SETUP_CODEX_STATE_DIR:?use the disposable setup-codex environment}"
env HOME="$TMPDIR/home" XDG_CACHE_HOME="$TMPDIR/cache" bun run --cwd ../.. codex-tools install "$TMPDIR/package" --marketplace canon-test --marketplace-path "$TMPDIR/marketplace/.agents/plugins/marketplace.json" | grep -F 'status: installed'
```

## Testing

```bash
# should restore owned resources and retire stale skills while preserving consumer dependencies
version="$(bun -p 'require(process.argv[1]).version' "$TMPDIR/package/.codex-plugin/plugin.json")"
cached="$CODEX_HOME/plugins/cache/canon-test/tanaab/$version"
retired=(javascript-repo-standardizer repo-review architecture-review testing-review)
for skill in "${retired[@]}"; do
  mkdir -p "$cached/skills/$skill"
  cp "$cached/skills/project-review/SKILL.md" "$cached/skills/$skill/SKILL.md"
done
mkdir -p "$cached/node_modules/local-sentinel"
printf '%s\n' 'consumer-owned' > "$cached/node_modules/local-sentinel/marker"
rm "$cached/standards/agents.md" "$cached/skills/project-review/examples/cards.md"
bun run --cwd ../.. codex-tools cache sync --repo-root "$TMPDIR/package" --cache-path "$cached" --missing-target create
cmp "$TMPDIR/package/standards/agents.md" "$cached/standards/agents.md"
cmp "$TMPDIR/package/skills/project-review/examples/cards.md" "$cached/skills/project-review/examples/cards.md"
for skill in "${retired[@]}"; do
  test ! -e "$cached/skills/$skill" || exit 1
done
test "$(cat "$cached/node_modules/local-sentinel/marker")" = 'consumer-owned'

# should discover project review and the NPM release advisor in a fresh native session after upgrade
env HOME="$TMPDIR/home" bun "$TMPDIR/fresh-skills.ts" "$TMPDIR/home" tanaab:tanaab-project-review tanaab:tanaab-npm-release-advisor
```
