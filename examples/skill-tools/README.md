# Packaged Skill Tools

Run Canon's bundled commands from the extracted npm tarball on GitHub Actions. The Examples workflow supplies `CANON_TARBALL`, Bun, and Leia's isolated `TMPDIR`.

This scenario exercises Skill Advisor validation, read-only task inspection against a fixture, and Task Author's bundled issue forms. Native plugin loading belongs in [OpenClaw installation](../openclaw/README.md), and standalone starter behavior belongs in [CLI templates](../cli-templates/README.md).

## Setup

```bash
# should extract the candidate outside the checkout
mkdir -p "$TMPDIR/package"
tar -xzf "$CANON_TARBALL" -C "$TMPDIR/package" --strip-components=1
```

## Testing

```bash
# should validate the installed advisor and its bundled guide
cd "$TMPDIR/package"
skill=skills/skill-advisor
bun --no-install "$skill/scripts/validate-skill.js" --skill-dir "$skill" --container codex-plugin
test -s "$skill/README.md"
cmp "$skill/assets/icon-small.svg" assets/composer-advisor.svg
cmp "$skill/assets/icon-large.png" assets/icon-large.png

# should change only the version in the bundled guide
cd "$TMPDIR/package"
version=$(bun -p 'require("./package.json").version')
sed "s/^version: '{{ canon_version }}'$/version: '$version'/" guides/skill-authoring.md | cmp - skills/skill-advisor/guides/skill-authoring.md

# should ship the skill templates and the exact codex companion
cd "$TMPDIR/package"
for name in guide.md.txt skill-advisor.md.txt skill-operation.md.txt skill-review.md.txt skill-generic.md.txt skill-readme.md.txt openai.yaml.txt; do
  file="skills/skill-advisor/templates/$name"
  test -f "$file" && test ! -L "$file" && cmp "templates/$name" "$file" || exit 1
done

# should inspect a fixture issue with Task Decomposer
mkdir -p "$TMPDIR/fixture-bin"
cp ./inspector-gh.sh "$TMPDIR/fixture-bin/gh"
chmod +x "$TMPDIR/fixture-bin/gh"
bun_path="$(command -v bun)"
cd "$TMPDIR"
PATH="$TMPDIR/fixture-bin" "$bun_path" --no-install "$TMPDIR/package/skills/task-decomposer/scripts/inspect-task-decomposition.js" acme/widgets#7 --json > evidence.json
jq -e '.status == "ready" and .mutatesGitHub == false and .target.slug == "acme/widgets" and .issue.number == 7 and .issue.title == "fixture parent" and .warnings == []' evidence.json

# should validate an independent publisher and namespace without changing the files
cd "$TMPDIR/package"
mkdir -p "$TMPDIR/custom/example/agents"
printf '# Example\n\nUse $piro-example to describe a topic.\n' > "$TMPDIR/custom/example/README.md"
cp -R skills/skill-advisor/assets "$TMPDIR/custom/example/"
sed -e 's/tanaab-skill-advisor/piro-example/g' -e 's/skill-advisor/example/g' -e 's/org: tanaab/org: pirog/' -e 's/type: advisor/type: generic/' -e '/^## Modes/,$d' skills/skill-advisor/SKILL.md > "$TMPDIR/custom/example/SKILL.md"
printf '## Modes\n\n| Mode | Effect | Instructions |\n| --- | --- | --- |\n| `describe` | Describe a topic. | [Workflow](#workflow) |\n\n## Workflow\n\nDescribe the selected topic.\n' >> "$TMPDIR/custom/example/SKILL.md"
sed -e 's/tanaab-skill-advisor/piro-example/g' -e 's/#00c88a/#db2777/g' skills/skill-advisor/agents/openai.yaml > "$TMPDIR/custom/example/agents/openai.yaml"
cp "$TMPDIR/custom/example/agents/openai.yaml" "$TMPDIR/original.yaml"
bun --no-install skills/skill-advisor/scripts/validate-skill.js --skill-dir "$TMPDIR/custom/example" --org pirog --namespace piro --container openclaw-plugin
cmp "$TMPDIR/custom/example/agents/openai.yaml" "$TMPDIR/original.yaml"

# should reject the same skill under the wrong publisher
cd "$TMPDIR/package"
status=0
bun --no-install skills/skill-advisor/scripts/validate-skill.js --skill-dir "$TMPDIR/custom/example" --namespace piro --container codex-plugin > "$TMPDIR/owner.log" 2>&1 || status=$?
test "$status" -eq 1
grep -F 'Expected metadata.org to be tanaab' "$TMPDIR/owner.log"

# should reject missing frontmatter and interface metadata
mkdir -p "$TMPDIR/malformed"
cp missing-frontmatter.md "$TMPDIR/malformed/SKILL.md"
status=0
bun --no-install "$TMPDIR/package/skills/skill-advisor/scripts/validate-skill.js" --skill-dir "$TMPDIR/malformed" > "$TMPDIR/malformed.log" 2>&1 || status=$?
cat "$TMPDIR/malformed.log"
test "$status" -eq 1
grep -F 'frontmatter' "$TMPDIR/malformed.log"
grep -F 'agents/openai.yaml' "$TMPDIR/malformed.log"

# should reject missing openclaw metadata
mkdir -p "$TMPDIR/tanaab-example/agents"
cp missing-openclaw.md "$TMPDIR/tanaab-example/SKILL.md"
cp empty-interface.yaml "$TMPDIR/tanaab-example/agents/openai.yaml"
status=0
bun --no-install "$TMPDIR/package/skills/skill-advisor/scripts/validate-skill.js" --skill-dir "$TMPDIR/tanaab-example" > "$TMPDIR/metadata.log" 2>&1 || status=$?
cat "$TMPDIR/metadata.log"
test "$status" -eq 1
grep -F "metadata.openclaw must be a mapping" "$TMPDIR/metadata.log"

# should ship each issue form as a regular file with task author
cd "$TMPDIR/package"
test ! -d skills/task-author/old || exit 1
test "$(find skills/task-author/templates -type f | wc -l)" -eq 3 || exit 1
for kind in bug feature task; do
  form="skills/task-author/templates/$kind.yml.txt"
  test -f "$form" && test ! -L "$form" && cmp "templates/$kind.yml.txt" "$form" || exit 1
done
```
