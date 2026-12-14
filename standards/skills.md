---
id: skill
tags: [skill, discovery, adoption]
status: in-progress
---

# Skills

## Scope

Skills governs when to deliver guidance or an operation as a skill, what each skill owns, and how people and agents discover, invoke, or adopt it. It covers the contributor guide an advisor seeds and how that guide is refreshed.

## Notes to organize

### Choose a type

Choose the type by the job someone invokes the skill to do.

- An `advisor` helps contributors change one kind of artifact. Use the repository’s adopted guide when present. If it’s missing, use the complete bundled guide. During a write, offer to seed the guide and continue the requested work if the user declines. Refresh only on request and preserve local decisions.
- An `operation` delivers a specific result for a target. Use the target’s native conventions and inputs. Task Author, for example, reads the same issue form a person fills out. A separate guide is useful when people need different instructions. Offer setup separately when a reusable artifact would help future contributors.
- A `review` coordinates several areas of guidance or performs an investigation with its own method. An advisor or operation can review its own work without a separate reviewer.
- Use `generic` when none of these jobs fits.

### Name the requested action

| Mode        | What the skill does                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------- |
| `write`     | The request specifies what to create or change. Apply the relevant guidance to that work.                       |
| `review`    | Inspect existing work and recommend corrections. Leave the target unchanged.                                    |
| `normalize` | The guidance identifies what needs correcting. Apply authorized corrections within scope and verify the result. |

Use `preview` with any action that would write. Show the proposed result and its effects without making changes. For example, reviewing an issue identifies a missing field. Previewing normalization shows the proposed value and why it fits.

Advisors support all three modes. Operations support the modes that fit their target. Reviewers can coordinate normalization when the selected skills support it. Add a verb only for a distinct action, such as publishing a release.

### Keep skills discoverable and portable

- Lead the description with the action, target, and distinguishing trigger. Omit boilerplate such as “Tanaab-based”. Use the governing standard’s ID and relevant topic tags so reviewers can select the skill.
- Keep the skill self-contained. Include only the instructions and resources it needs. A contributor should be able to use an adopted guide without installing Canon.
- Use Markdown by default. Add a script when the result needs a repeatable computation or a precise sequence of effects, such as reconciling issue fields without losing existing values. Package each command with its dependencies so it runs outside the source checkout.
