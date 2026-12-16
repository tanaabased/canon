---
standard: skill
owner: skill
tags: [skill, discovery]
status: needs-review
---

# Write a generic skill

**STANDARD:** [Skills](../standards/skills.md)

## Why

Write a generic skill when an agent needs a repeatable behavior that falls outside artifact guidance, target operations and investigations. For example, a voice skill can keep a conversation consistent across many different tasks.

## Before you start

Name the behavior, when it starts and when it stops. For a voice skill, collect examples approved for the intended audience.

Check existing skills for the same trigger. Extend an existing skill when only the mode or output changes. Split jobs with different triggers, permissions or recovery steps.

## Steps

1. Create the skill directory. Copy the [generic template](../templates/skill-generic.md.txt) to `SKILL.md`, the [README template](../templates/skill-readme.md.txt) to `README.md` and the [Codex template](../templates/openai.yaml.txt) to `agents/openai.yaml`. For updates, compare complete copies with the existing files and preserve local choices.
2. Decide each `{% if condition %}` once across all three files. Keep matching blocks through their `{% endif %}`, discard the others and remove all conditional markers.
3. Read each remaining `{% fill instruction %}` in full and replace it once. Use the project settings and the caller's request. Ask the requester about missing or ambiguous values. Preserve fixed text and build placeholders.
4. Fill in **Modes** and **Workflow**. Include **Verification** when the result can be checked. Give the caller a way to recognize when the behavior ends.
5. Match the README and Codex prompt to a supported mode. Add artwork and resources. In Canon, add the [build configuration](#packaging). Update callers on a rename.
6. Check the finished Markdown and YAML and [verify the skill](#verification).

## Rules

- Give the behavior a specific trigger and a clear limit. A voice request can change how a reply sounds without changing facts, permissions or the task itself.
- Describe the effect of each mode and link it to its instructions. In **Workflow**, name the inputs, actions, limits and what the caller receives. If a mode supports `preview`, say what it shows without writing.
- Use a more specific type when the job has a target to act on, an artifact guide to apply or a review question to investigate. Keep unrelated behaviors separate.

### Identity and discovery

- Start the description with the action, target and distinguishing trigger. Check the collection for competing triggers, contradictory instructions, missing handoffs and obsolete callers.
- Keep always-on constraints in repository instructions. Use a template alone when someone only needs to fill in a file.
- Use lowercase words separated by hyphens. Keep the namespace in the public name, standalone folder and Codex prompt. Omit it from the folder inside a plugin.
- When migrating, move a legacy publisher from `owner` to `org`. Recheck the scope if several standards seem to govern the job. Check tag consumers before removing legacy tags.
- Choose the skill's [editorial status](./docs-guide-authoring.md#editorial-status) independently of its guides. Preserve project branding and custom host settings. Canon uses 🧩 `#748a81` for this type.
- Include a remote prompt only when the agent can work from source.

### Packaging

- In Canon, link `assets/composer-generic.svg` and `assets/icon-large.png` from the repository to `assets/icon-small.svg` and `assets/icon-large.png` inside the skill.
- Add directories only as needed. Put instructions in `guides/`, worked examples in `examples/`, lookup material in `references/` and files to copy in `templates/`. Name other skills by their public catalog name.
- Mirror relative links inside the skill, including links from supporting guides. Track both ends of each relative symlink. Keep guided template filenames intact. A directory link must resolve inside the skill. Link required files individually.
- Canon's `cloud.config.js` selects tracked `skills/*/SKILL.md` files. Put `build.config.js` beside each one. Use `copy: []` for local files and links. Use `copy` for additional repository files. Keep shared copy patterns until their readers migrate.
- Reserve scripts for repeatable computation or precise sequences of effects. Use `lib/` for orchestration, `utils/` for helpers and `test/` for tests. Keep private commands in the skill’s `scripts/`. For a command shared with a guide, mirror the script from Canon’s root `scripts/` with a relative symlink. List runnable scripts in `entrypoints` and keep the template's `<!-- packaged-execution -->` marker for those commands.
- Codex Tools bundles commands from their source paths before replacing symlinks and applying `render`. In Canon, add `import render from '../../lib/skill-render.js';` to `build.config.js` and include `render` in the default export. This stamps `metadata.version` in `SKILL.md` with the prepared package version.

## Examples

A conversational voice skill can change the wording of a status update. These sections show the limit of the request.

```markdown
## Modes

| Mode    | Effect                               | Instructions          |
| ------- | ------------------------------------ | --------------------- |
| `speak` | Use the team's voice for this reply. | [Workflow](#workflow) |

## Workflow

When asked to use the team's voice, lead with the outcome. Preserve names,
numbers and uncertainty. Use the caller's usual voice again on the next turn.

For “Execution of the build was successful. Deployment is pending,”
say “The build passed. Deployment is still pending.”
```

## Violations

> Use the team voice for everything from now on.

The instruction changes future replies beyond the requested one.

**Corrected:**

> Use the team voice for the requested reply only.

## Verification

- Compare `SKILL.md`, `README.md` and `agents/openai.yaml` with **Rules** and the three templates in **Steps**. Check the applicable conditions, fixed text and filled values. Confirm the README and Codex prompts use the public name and request a supported mode.
- In a test workspace, try the README request and confirm the host selects the right skill.
- Match the folder to the public name. Follow local links and confirm both images exist. For a packaged skill, compare files with their sources outside the checkout, allowing for declared build changes.
- Try a similar request outside the skill's scope. For the voice example, check that the requested reply preserves facts and that the next reply returns to the usual voice.
- Before changing a tool recommendation, check the upstream evidence and the cost of switching.

For an optional structural check with Bun, set `guide_root` to the directory containing this guide's `guides/` folder and `target` to the absolute path of the skill to check. Run this from the target project. For a different publisher or layout, pass the project settings explicitly, for example `--org pirog --namespace piro --container codex-plugin`.

```sh
# should validate the skill files and local links
bun "$guide_root/scripts/validate-skill.js" --skill-dir "$target"
```

Expect `status: ok`. Correct errors and rerun the check. Assess warnings separately. If the checker is unavailable, use the comparisons above and report the skipped check.

## Related material

- [Skill reader formats](../references/skill-reader-formats.md) lists the file types tested in Codex Cloud.
- [Codex Tools configuration](https://github.com/tanaabased/codex-tools/blob/main/CONFIG.md#buildconfigjs) describes build options and value functions.
