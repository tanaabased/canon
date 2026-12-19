---
standard: skill
owner: skill
tags: [skill, discovery]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
canon-partials: []
-->

# Write a generic skill

**STANDARD:** [Skills](../standards/skills.md)

## Why

Write a generic skill for a repeatable behavior such as adopting a voice or reporting what shipped with the plugin the agent is using. Both requests can come up during many different tasks.

## Before you start

Name the behavior, when it starts and when it stops. For a voice skill, collect examples approved for the intended audience.

Check existing skills for the same trigger. Extend an existing skill when only the mode or output changes. Split jobs with different triggers, permissions or recovery steps.

## Steps

1. Create the skill directory. Use the [generic template](../templates/skill-generic.md.mtpl.txt) for `SKILL.md`, the [README template](../templates/readme.md.mtpl.txt) for `README.md` and the [Codex template](../templates/openai.yaml.mtpl.txt) for `agents/openai.yaml`. Select only the `skill` README layout and follow the [README rules](./docs-readme.md#rules). Follow each template’s instructions using the project settings and the caller’s request.
2. Start with **Modes** and **Workflow**. Follow the template's conditions for additional sections. Keep a short behavior short.

### Finish the skill

1. Check that **Modes** and **Workflow** cover the same requests.
2. Match the README and Codex prompt to a supported mode. Add artwork and resources. For plugin distribution, check the [inventory](#inventory) and [package the resources](./skill-packaging.md). Update callers on a rename.
3. [Verify the skill](#verification) and both companion files.

## Inventory

Destinations are relative to the directory containing the target `SKILL.md`. Reuse an existing configuration that meets the plugin’s build requirements.

| Destination       | Template                                                 | When needed                                                                       | Ownership |
| ----------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------- | --------- |
| `build.config.js` | [build.config.js](../templates/build.config.js.mtpl.txt) | Required when distributing the skill in a plugin that uses Canon’s build process. | `starter` |

## Rules

- Give the behavior a specific trigger and a clear limit. A voice request can change how a reply sounds without changing facts, permissions or the task itself.
- Choose the type by what the caller needs. Reporting the loaded plugin's own version is generic. Looking up a caller-selected release is an operation. Checking that a release matches its promises is a review. Applying an authoring guide to a release artifact belongs to an advisor.
- Treat different presentations of the same result as output formats. A plugin can report the same inventory as a Markdown card or JSON with one `inspect` mode.

### Identity and discovery

- Start the description with the action, target and distinguishing trigger. Check the collection for competing triggers, contradictory instructions, missing handoffs and obsolete callers.
- Keep always-on constraints in repository instructions. Use a template alone when someone only needs to fill in a file.
- Use lowercase words separated by hyphens. Keep the namespace in the public name, standalone folder and Codex prompt. Omit it from the folder inside a plugin.
- When migrating, move a legacy publisher from `owner` to `org`. Leave `standard` and `owner` out when unassigned. A supporting guide for formatting results doesn't determine the skill's subject. Check tag consumers before removing legacy tags.
- Choose the skill's [editorial status](./docs-guide-authoring.md#editorial-status) independently of its guides. Preserve project branding and custom host settings. Canon uses 🧩 `#748a81` for this type.
- Include a remote prompt only when the agent can work from source.

In Canon, link `assets/composer-generic.svg` and `assets/icon-large.png` from the repository to `assets/icon-small.svg` and `assets/icon-large.png` inside the skill.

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

- Compare `SKILL.md`, `README.md` and `agents/openai.yaml` with **Rules** and the three templates in **Steps**. Check the applicable conditions, included content, fixed text and filled values. Confirm the README and Codex prompts use the public name and request a supported mode.
- In a test workspace, try the README request and confirm the host selects the right skill.
- Match the folder to the public name. Follow local links and confirm both images exist. For Canon plugin builds, confirm `build.config.js` resolves the renderer and any entrypoints, then [verify the packaged resources](./skill-packaging.md#verification).
- Try a similar request outside the skill's scope. For the voice example, check that the requested reply preserves facts and that the next reply returns to the usual voice.
- Before changing a tool recommendation, check the upstream evidence and the cost of switching.

For the optional structural check, set `target` from the project root, for example, `target="$PWD/skills/example"`. Then run the command from the directory containing this guide. For a different publisher or layout, pass the project settings explicitly, for example `--org pirog --namespace piro --container codex-plugin`.

```sh
# should validate the skill files and local links
bun ../scripts/validate-skill.js --skill-dir "$target"
```

Expect `status: ok`. Correct errors and rerun the check. Assess warnings separately. If the checker is unavailable, use the comparisons above and report the skipped check.

## Related material

- [Skill reader formats](../references/skill-reader-formats.md) lists the file types tested in Codex Cloud.
