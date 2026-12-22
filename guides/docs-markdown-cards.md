---
standard: docs
owner: docs
tags: [docs, markdown]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Format a Markdown card

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

A Markdown card is a short blockquote with a title that helps readers spot an instruction, decision or result while scanning a page. Use one to highlight a prerequisite in a README, help someone fill out a form or show what changed in a chat. Keep longer explanations and procedures in the surrounding text.

## Rules

### Format the card

- Use one outer blockquote. Start with an H2, one emoji and a short uppercase title, for example `> ## 🐛 REPORT A BUG`. Quote every line, including blank lines (`>`) and code fences. Leave one unquoted blank line between cards.
- Capitalize only the opening title in full. Keep labels and `###` subheadings in sentence case. Preserve the spelling and casing of names, commands and quoted material.
- Lead with the action or result. Use a sentence for a single instruction. For several facts, prefer an unordered list with bold labels, for example `> - **Started:** 2 reviews`. Use a table when readers need to compare the same facts across several items.
- Put links where readers need them. Use inline code for commands, paths and diagnostic codes. Keep the meaning clear without color or emoji.

### Choose the title and emoji

Name the action a reader should take or the outcome you can verify. Give recurring cards a consistent emoji for their purpose, such as 🐛 for bug reports or 📅 for calendar review.

| Kind        | Opening emoji                                  | What to show                                                                                  |
| ----------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Information | The card's purpose emoji, or ℹ️ if it has none | An instruction, prerequisite, preview or current state.                                       |
| Success     | ✅                                             | What finished and how you know. Use this when the card confirms completion.                   |
| Warning     | ⚠️                                             | What's incomplete, uncertain or blocked, what succeeded and the next safe action.             |
| Error       | ❌                                             | Which action failed, its effect and how to recover. Preserve any partial success.             |
| Debug       | 🔬                                             | Use the title `DEBUG`. Give the context, observed event, outcome and useful technical detail. |

### Documentation and GitHub issue forms

In a README or guide, write the blockquote directly in Markdown. Put it immediately before the step it helps the reader complete. Give a concrete example when the reader needs to supply a value.

For instructions that apply to a whole GitHub issue form, put the card in the first `type: markdown` block. Use `value: |` to preserve line breaks and indent every quote marker equally under it. Keep hints for individual questions in each field's description.

### Agent chat

In Codex, Codex Cloud and OpenClaw, group related items together and put the next action or overall status below them. Omit empty sections and zero counts unless the zero answers the reader's question. Mark missing evidence as unverified.

An expected wait or a request for clarification is routine information. If a write times out, warn that the outcome is unknown. If the service rejects the write, report the failure. Check the saved state before suggesting a retry.

Show unresolved warnings and errors even with debug off. When debug is enabled, put useful diagnostics in a separate private card. Group related attempts and report recovery only after verifying the outcome. Skip empty debug cards and keep credentials, private paths and raw logs out of chat.

Keep chat formatting separate from public content. When a card previews an issue or reply, publish only the intended text.

### Status reports and audits

Keep the report's purpose emoji in the title, even when individual checks have different outcomes. Give the reader an overall result first. Keep long evidence lists and detailed recommendations below the card or link to the full report.

- **Status report:** Use ℹ️ for a general report or an established icon such as 🩺 for Doctor. Group related checks under sentence-case H3 headings. When results differ, give each group a status icon and a short verdict. Use bullets for the evidence and any action needed.
- **Audit summary:** Use 🔎 unless the audit has its own icon. State what you checked, what you found and what you couldn't verify. Show the consequence of the most important finding and the next action. If you found no issues, say which checks passed and keep any gaps visible.

### Compact summaries

Use a compact card anywhere readers need a quick outcome and can find the details elsewhere. We designed this layout for Codex chat so a worker can report back to its main chat without repeating the full report. In a document, the same layout can introduce a longer report.

Separate each part with a quoted blank line.

1. Use a bold title such as `> **📅 CALENDAR REVIEW**` in place of the H2. Keep the purpose emoji even when the operation fails.
2. Summarize the outcome and any action the reader needs to take in one sentence.
3. If the details are elsewhere, put a verified link on its own line. Use **Go to chat →** for a worker chat or a descriptive label such as **Read the audit →** for a report.
4. End with one status line beginning with ✅, ⚠️ or ❌ and name the action that succeeded, remains incomplete or failed.

For a Codex Dot, keep the full result and diagnostics in the worker chat. Send the compact summary to the main chat.

## Examples

### README prerequisite

> ## ℹ️ BEFORE YOU UPGRADE
>
> Export your saved reports before installing `v2.0.0`. The installer replaces the local report database.

### GitHub issue form

Give people a sample title before they fill out a feature request.

```yaml
body:
  - type: markdown
    attributes:
      value: |
        > ## ✨ REQUEST A FEATURE
        >
        > Name the result you want in the title. For example, **Export selected rows as CSV**.
```

> ## ✨ REQUEST A FEATURE
>
> Name the result you want in the title. For example, **Export selected rows as CSV**.

### Chat update

> ## 📥 ISSUE ASSIGNMENTS CHECKED
>
> - **Started:** 2 issues
> - **Pending:** 1 issue
>
> The pending issue will start when a slot opens.

### Success

> ## ✅ SCHEDULE SAVED
>
> - **Schedule:** Calendar review
> - **State:** Enabled
> - **First run:** Pending

### Warning

> ## ⚠️ ISSUE CREATION UNCONFIRMED
>
> - **What happened:** GitHub timed out before returning an issue number.
> - **Next step:** Check the repository for the issue before submitting it again.

### Error

> ## ❌ ISSUE CREATION FAILED
>
> - **What happened:** GitHub rejected the request because issues are disabled.
> - **Next step:** Ask the maintainer where to file the report.

### Debug

After the timeout above, a lookup confirmed that GitHub saved the issue. With debug enabled, the private chat can show how the agent recovered.

> ## 🔬 DEBUG
>
> - **Context:** Issue creation
> - **What happened:** The create request timed out. A lookup found the submitted issue.
> - **Outcome:** Verified the saved title and body. No second submission was needed.
> - **Technical detail:** The original request returned `504 Gateway Timeout`.

### Status report

> ## ℹ️ STATUS REPORT
>
> **Overall:** The workspace is ready. One schedule needs attention.
>
> ### ✅ Workspace — verified
>
> - **Repository:** The checkout matches the configured branch.
> - **Skills:** All four advisors are available.
>
> ### ⚠️ Automations — one mismatch
>
> - **Nightly review:** The saved schedule runs weekly.
> - **Next step:** Sync the schedule and verify the saved interval.

### Audit summary

> ## 🔎 DOCUMENTATION LINK AUDIT
>
> **Result:** One link opens the upgrade guide at the top of the page instead of the installation steps.
>
> - **Coverage:** Checked local links and headings in all 12 guides.
> - **Finding:** `setup.md` links to `upgrade.md#install`, but the heading is now `Installation`.
> - **Unchecked:** External links.
> - **Next step:** Update the link to `upgrade.md#installation` and open it in the rendered guide.

### Compact summary

In this example the worker link is unavailable.

> **📅 CALENDAR REVIEW**
>
> Reconnect the calendar to check two proposed events for conflicts.
>
> ⚠️ Conflict checks remain incomplete.

## Verification

Preview the card where readers will see it. Check that each card renders as one quote, adjacent cards stay separate and the compact title stays bold. Read the text without the icons. Can you tell what to do or what happened?

- **Documentation:** Check that the reader sees the prerequisite before the affected step and that any links lead to the right instructions.
- **Issue forms:** Open the form and check that the instructions appear above the questions. If the lines run together, check the YAML indentation and `value: |`.
- **Reports and audits:** Match the overall result to the individual checks. Make sure readers can distinguish a passing check from one that never ran.
- **Chat:** Compare the links, counts and claims with the source report or saved result. With debug off, confirm that the reader still sees every unresolved problem.

## Exceptions

- If a tool already returns a formatted card, show it once as supplied. Preserve its title, spacing and workflow-specific icons. Avoid a second wrapper or a recap of the same facts.

## Related material

- [Agent System notification presentation](https://github.com/tanaabased/openclaw-agent-system/blob/main/channels/github/PRESENTATION.md) shows assignment, review and recovery cards.
- [TANAABOT's reporting style](https://github.com/tanaabased/tanaabot/blob/main/prompts/presentation-partial.md) pairs detailed worker results with compact Dot summaries.
