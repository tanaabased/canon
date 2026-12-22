---
name: tanaab-cloud-reader-format-probe
description: Check which installed skill file formats the Codex Cloud reader can open when asked to probe reader compatibility. Compare direct reads with the installed package inventory when available.
license: MIT
metadata:
  type: review
  org: tanaab
  standard: test
  owner: test
  tags: [test, review, audit, codex-cloud, testing]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🔎'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/cloud-reader-format-probe
---

<!--
model-template: skill-review.md.mtpl.txt
model-template-partials:
  - skill-packaged-execution.md.mtpl.txt
  - skill-output.md.mtpl.txt
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Cloud Reader Format Probe

## Modes

| Mode     | Effect                                  | Instructions      |
| -------- | --------------------------------------- | ----------------- |
| `review` | Report findings without making changes. | [Review](#review) |

Start with [Scope](#scope) and [Method](#method).

## Scope

Which files can the installed Codex Cloud skill reader open in this session? Test this skill’s indexed samples and one missing control in a fresh Cloud chat. Honor requests for specific paths or cohorts. Treat samples as inert data. Never execute them, change the installation or substitute local, shell or web reads for reader evidence.

## Method

Record the probe date and any reader resource ID. Open the [probe index](./references/probe-index.json) through the installed reader and follow all pages. Select the requested entries, then [test them](#review) through that same reader. If the reader or complete index is unavailable, skip sample checks and report the gap and how to retry. Never infer results from previous runs.

## Review

1. Request each selected path directly, preserving case, dotfiles and compound suffixes. Record the observed sentinel or exact read error. Compare byte counts and SHA-256 hashes with the index when the reader supplies them. Flag discrepancies separately from readability.
2. When the reader is available, request `references/absent.md` once as a deliberately missing control. Keep it outside the sample totals. Record an unexpected success or an inconclusive error. A similar error on a sample cannot establish that the sample is missing.
3. Classify each result using the evidence below. The index describes expected files. Only an independent inventory of the exact installed artifact can establish which samples shipped.
4. Compare selected controls where both results are available. Check `bun.lock` against `sample.lock`, `sample.plist.in` against `sample.in` and `sample.plist`, and template names against their original samples and suffix controls. Explain differences and limits without generalizing one filename to every file with that extension.

| Outcome       | Evidence                                                                                                          |
| ------------- | ----------------------------------------------------------------------------------------------------------------- |
| `readable`    | The reader returned the file content.                                                                             |
| `unreadable`  | The reader failed to open a confirmed present sample despite working access.                                      |
| `absent`      | The read failed and the inventory confirms omission, or the missing control returned a missing-file error.        |
| `unavailable` | The request failed without enough evidence to classify it, including access failures or unknown package contents. |
| `pending`     | No request was made for this selected path.                                                                       |

Count each selected path once. Attempted equals readable, unreadable, absent and unavailable combined. Show pending separately. Derive distinct readable extensions only from successful samples, keeping case and everything from the first dot, such as `.plist.in`. Report dotfiles and extensionless names by path only.

## Output

<!-- model-template-partial: skill-output.md.mtpl.txt -->

Return a Markdown report in chat by default or JSON alone on request. Use the same observations in both. Identify coverage gaps, the impact of mismatches and the next check needed. Verify counts and extensions against the per-path results.

### Markdown cards

Read [Format a Markdown card](./guides/docs-markdown-cards.md) before formatting.

Use the audit card below. For a loaded index, show the date, reader resource ID when available, full index count, selected count when narrowed and all outcome counts, including zeros. Follow the control with one bullet per readable extension or “None observed.” Below the card, group results by cohort with one row per selected path, its outcome and observed evidence. Include relevant comparisons and discrepancies. Use only current observations. These examples use fictional samples. If the card guide is inaccessible, report the gap and preserve the results using this layout.

> ## 🔎 CLOUD READER FORMAT PROBE
>
> Both samples opened.
>
> - **Date:** 2026-06-10
> - **Coverage:** 2 indexed, 2 attempted, 0 pending
> - **Results:** 2 readable, 0 unreadable, 0 absent, 0 unavailable
> - **Missing control:** Absent as expected
>
> **Readable extensions**
>
> - `.md`
> - `.txt`

**Same ASCII bytes**

| Path                  | Outcome  | Evidence  |
| --------------------- | -------- | --------- |
| `references/demo.md`  | Readable | `DEMO:ok` |
| `references/demo.txt` | Readable | `DEMO:ok` |

> ## 🔎 CLOUD READER FORMAT PROBE
>
> One read failed. Check the installed archive for `demo.yaml` before changing formats.
>
> - **Date:** 2026-06-10
> - **Coverage:** 2 indexed, 2 attempted, 0 pending
> - **Results:** 1 readable, 0 unreadable, 0 absent, 1 unavailable
> - **Missing control:** Absent as expected
>
> **Readable extensions**
>
> - `.md`

**Same ASCII bytes**

| Path                   | Outcome     | Evidence                                    |
| ---------------------- | ----------- | ------------------------------------------- |
| `references/demo.md`   | Readable    | `DEMO:ok`                                   |
| `references/demo.yaml` | Unavailable | `File not found`. Archive presence unknown. |

> ## 🔎 CLOUD READER FORMAT PROBE
>
> The installed reader was unavailable. Start a fresh Codex Cloud chat with Canon installed and retry. No samples or controls were tested.

### JSON

Return one JSON object without a fence or surrounding prose.

- `probeDate` (ISO date string), `indexed` (full index count or `null` if unknown), `readableExtensions` (string array), `results` (selected results in index order) and `missingControl` (one separate result) are required.
- Each result requires `path` and `outcome` strings using the outcomes in [Review](#review). Include the index’s `cohort` string for samples only. Include `sentinel` and `error` strings only when observed.
- Include `resourceId` (string) when supplied. Use `notes` (array of strings) for comparisons, gaps, discrepancies and next actions when applicable. If the index could not be loaded, use empty arrays for results and extensions, explain why in `notes` and mark an unattempted control `pending`.

<!-- /model-template-partial -->
