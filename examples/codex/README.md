# Native Codex Discovery and Cache Upgrade

Install the candidate npm payload in a disposable Codex home and marketplace, damage representative owned cache files, and synchronize them. A fresh native `skills/list` must discover Repo Review and the npm release advisor after recovery. No model call or live installation is involved.

This scenario covers native discovery, retired-skill removal, required-resource restoration, and preservation of consumer-installed dependencies. Static payload validation remains in the package checks; executable authoring commands belong in [skill tools](../skill-tools/README.md). The Examples workflow supplies `CANON_TARBALL`, Bun, and Codex Tools. Codex Tools provisions its supported CLI; its pinned upstream helper owns the app-server protocol. Results cover hosted Ubuntu.

## Setup

```bash
# should extract the candidate and reuse the upstream native discovery helper
mkdir -p "$TMPDIR/package" "$TMPDIR/home" "$TMPDIR/marketplace"
tar -xzf "$CANON_TARBALL" -C "$TMPDIR/package" --strip-components=1
curl --fail --silent --show-error --location https://raw.githubusercontent.com/tanaabased/codex-tools/227b8682216599c382803d82c6bfb7e143e8d866/examples/native/fresh-skills.ts --output "$TMPDIR/fresh-skills.ts"

# should install the candidate into an isolated native marketplace
env HOME="$TMPDIR/home" CODEX_HOME="$TMPDIR/codex" XDG_CACHE_HOME="$TMPDIR/cache" bun run --cwd ../.. codex-tools install "$TMPDIR/package" --marketplace canon-test --marketplace-path "$TMPDIR/marketplace/.agents/plugins/marketplace.json" | grep -F 'status: installed'
```

## Testing

```bash
# should restore owned resources and retire stale skills while preserving consumer dependencies
version="$(bun -p 'require(process.argv[1]).version' "$TMPDIR/package/.codex-plugin/plugin.json")"
cached="$TMPDIR/codex/plugins/cache/canon-test/tanaab/$version"
retired=(javascript-repo-standardizer project-review architecture-review testing-review)
for skill in "${retired[@]}"; do
  mkdir -p "$cached/skills/$skill"
  cp "$cached/skills/repo-review/SKILL.md" "$cached/skills/$skill/SKILL.md"
done
mkdir -p "$cached/node_modules/local-sentinel"
printf '%s\n' 'consumer-owned' > "$cached/node_modules/local-sentinel/marker"
rm "$cached/old/standards/plugin-runtime-contracts.md" "$cached/skills/repo-review/examples/cards.md"
bun run --cwd ../.. codex-tools cache sync --repo-root "$TMPDIR/package" --codex-home "$TMPDIR/codex" --cache-path "$cached" --missing-target create
cmp "$TMPDIR/package/old/standards/plugin-runtime-contracts.md" "$cached/old/standards/plugin-runtime-contracts.md"
cmp "$TMPDIR/package/skills/repo-review/examples/cards.md" "$cached/skills/repo-review/examples/cards.md"
for skill in "${retired[@]}"; do
  test ! -e "$cached/skills/$skill" || exit 1
done
test "$(cat "$cached/node_modules/local-sentinel/marker")" = 'consumer-owned'

# should discover repo review and the npm release advisor in a fresh native session after upgrade
codex_bins=("$TMPDIR/cache/codex-tools/codex/"*/*/codex)
test "${#codex_bins[@]}" -eq 1
env HOME="$TMPDIR/home" CODEX_HOME="$TMPDIR/codex" XDG_CACHE_HOME="$TMPDIR/cache" CODEX_TOOLS_TEST_CODEX="${codex_bins[0]}" bun "$TMPDIR/fresh-skills.ts" "$TMPDIR/home" tanaab:tanaab-repo-review tanaab:tanaab-npm-release-advisor
```
