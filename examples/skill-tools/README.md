# Packaged Skill Tools

Run Canon's bundled commands from the extracted npm tarball on GitHub Actions. The Examples workflow supplies `CANON_TARBALL`, Bun, and Leia's isolated `TMPDIR`.

This scenario exercises the authoring advisors' verification commands, Project Author commands, shared issue dependency guidance, and Task Author's bundled issue forms. Native plugin loading belongs in [OpenClaw installation](../openclaw/README.md), and standalone starter behavior belongs in [CLI templates](../cli-templates/README.md).

## Setup

```bash
# should extract the candidate outside the checkout
mkdir -p "$TMPDIR/package"
tar -xzf "$CANON_TARBALL" -C "$TMPDIR/package" --strip-components=1
```

## Testing

Choose the target in its project, then run the verification command from the directory containing the advisor's guide. The same relative path finds the script in Canon and in the installed skill.

```bash
# should check a guide against the linked standard in another project
mkdir -p "$TMPDIR/project/guides" "$TMPDIR/project/standards" "$TMPDIR/project/templates"
cd "$TMPDIR/project"
cp "$TMPDIR/package/guides/docs-changelog.md" guides/
cp "$TMPDIR/package/standards/documentation.md" standards/
cp "$TMPDIR/package/templates/CHANGELOG.md.mtpl.txt" templates/
target="$PWD/guides/docs-changelog.md"
cd "$TMPDIR/package/skills/guide-advisor/guides"
bun --no-install ../scripts/validate-guide.js "$target" | grep -Fx "$target passed"
mv "$TMPDIR/project/standards/documentation.md" "$TMPDIR/project/standards/moved.md"
if bun --no-install ../scripts/validate-guide.js "$target" > "$TMPDIR/guide.log" 2>&1; then exit 1; fi
grep -F 'missing or out-of-tree link: ../standards/documentation.md' "$TMPDIR/guide.log"

# should check the requested template and report an unfinished condition
mkdir -p "$TMPDIR/project/templates"
cd "$TMPDIR/project"
target="$PWD/templates/example.md.mtpl.txt"
cp "$TMPDIR/package/templates/guide.md.mtpl.txt" "$target"
cd "$TMPDIR/package/skills/template-advisor/guides"
bun --no-install ../scripts/validate-template.js "$target" | grep -Fx "$target passed"
printf '%s\n' '{% if the project has a website %}' >> "$target"
if bun --no-install ../scripts/validate-template.js "$target" > "$TMPDIR/template.log" 2>&1; then exit 1; fi
grep -F 'Missing endif' "$TMPDIR/template.log"

# should validate the installed advisor and its bundled guide
cd "$TMPDIR/package"
skill=skills/skill-advisor
bun --no-install "$skill/scripts/validate-skill.js" --skill-dir "$skill" --container codex-plugin
test -s "$skill/README.md"
cmp "$skill/assets/icon-small.svg" assets/composer-advisor.svg
cmp "$skill/assets/icon-large.png" assets/icon-large.png

# should keep the bundled guides identical to their sources
cd "$TMPDIR/package"
for guide in guides/skill-authoring.md guides/skill-*-authoring.md guides/skill-packaging.md guides/docs-guide-authoring.md guides/docs-readme.md; do
  cmp "$guide" "skills/skill-advisor/$guide" || exit 1
done
cmp guides/docs-changelog.md skills/changelog-advisor/guides/changelog.md

# should identify the same release in task author, both advisors and the portable changelog guide
cd "$TMPDIR/package"
bun -e '
  import parse from "./utils/parse-skill-frontmatter.js";
  const version = require("./package.json").version;
  for (const file of ["task-author/SKILL.md", "skill-advisor/SKILL.md", "changelog-advisor/SKILL.md", "changelog-advisor/portable/changelog.md"]) {
    const text = await Bun.file("skills/" + file).text();
    const fields = parse(text);
    if ((fields.metadata ?? fields).version !== version) throw Error("Wrong version in " + file);
  }
'

# should ship the skill templates and the exact codex companion
cd "$TMPDIR/package"
for source in templates/guide.md.mtpl.txt templates/skill-*.md.mtpl.txt templates/openai.yaml.mtpl.txt; do
  file="skills/skill-advisor/$source"
  test -f "$file" && test ! -L "$file" && cmp "$source" "$file" || exit 1
done

# should ship the same readme template and partials in both advisors
cd "$TMPDIR/package"
for skill in readme-advisor skill-advisor; do
  for source in templates/readme*.md.mtpl.txt; do
    file="skills/$skill/$source"
    test -f "$file" && test ! -L "$file" && cmp "$source" "$file" || exit 1
  done
done

# should run both project commands from the installed guide without contacting GitHub
cd "$TMPDIR/package/skills/project-author/guides"
cmp "$TMPDIR/package/guides/work-project-authoring.md" work-project-authoring.md
bun --no-install ../scripts/repository-policy.js --help | grep -F 'inspect OWNER/REPO'
bun --no-install ../scripts/project-issues.js --help | grep -F 'inspect ORG|OWNER/REPO'
test ! -d "$TMPDIR/package/skills/github-issue-schema-author"

# should expose dependency checks directly from both operations in the installed package
cd "$TMPDIR/package"
for skill in task-author milestone-author; do
  file="skills/$skill/guides/work-issue-dependencies.md"
  test -f "$file" && test ! -L "$file" && cmp guides/work-issue-dependencies.md "$file" || exit 1
  grep -Fq '](./guides/work-issue-dependencies.md)' "skills/$skill/SKILL.md" || exit 1
done
cmp guides/work-task-decomposition.md skills/task-author/guides/work-task-decomposition.md

# should validate an independent publisher and namespace without changing the files
cd "$TMPDIR/package"
mkdir -p "$TMPDIR/custom/example/agents"
printf '# Example\n\nUse $piro-example to describe a topic.\n' > "$TMPDIR/custom/example/README.md"
cp -R skills/skill-advisor/assets "$TMPDIR/custom/example/"
sed -e 's/tanaab-skill-advisor/piro-example/g' -e 's/skill-advisor/example/g' -e 's/org: tanaab/org: pirog/' -e 's/type: advisor/type: generic/' -e '/^## Modes/,$d' skills/skill-advisor/SKILL.md > "$TMPDIR/custom/example/SKILL.md"
printf '## Modes\n\n| Mode | Effect | Instructions |\n| --- | --- | --- |\n| `describe` | Describe a topic. | [Workflow](#workflow) |\n\n## Workflow\n\nDescribe the selected topic.\n' >> "$TMPDIR/custom/example/SKILL.md"
sed -e 's/tanaab-skill-advisor/piro-example/g' -e 's/#00c88a/#db2777/g' skills/skill-advisor/agents/openai.yaml > "$TMPDIR/custom/example/agents/openai.yaml"
cp "$TMPDIR/custom/example/agents/openai.yaml" "$TMPDIR/original.yaml"
cd "$TMPDIR/custom"
target="$PWD/example"
cd "$TMPDIR/package/skills/skill-advisor/guides"
bun --no-install ../scripts/validate-skill.js --skill-dir "$target" --org pirog --namespace piro --container openclaw-plugin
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

# should ship three managed forms and a repository-owned chooser with task author
cd "$TMPDIR/package"
bun --no-install skills/skill-advisor/scripts/validate-skill.js --skill-dir skills/task-author --container codex-plugin
bun -e '
  import assert from "node:assert/strict";
  import { lstatSync, readFileSync } from "node:fs";
  const { version } = require("./package.json");
  for (const kind of ["bug", "feature", "task", "config"]) {
    const source = "templates/" + kind + ".yml.mtpl.txt";
    const bundled = "skills/task-author/" + source;
    assert.ok(lstatSync(bundled).isFile(), bundled);
    const text = readFileSync(bundled, "utf8");
    if (kind === "config") {
      assert.deepEqual(Bun.YAML.parse(text), { blank_issues_enabled: false });
      assert.doesNotMatch(text, /canon_management|managed-by:|source:|version:/);
      continue;
    }
    const header = "# managed-by: tanaab/canon\n# source: " + source + "\n# version: " + version;
    assert.equal(text, readFileSync(source, "utf8").replace("# {{ canon_management }}", header));
  }
'
```
