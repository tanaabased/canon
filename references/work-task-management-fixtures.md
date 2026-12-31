# Project and issue pilots

Use these fictional cases to check [Project Author](../skills/project-author/SKILL.md), [Task Author](../skills/task-author/SKILL.md) and [Milestone Author](../skills/milestone-author/SKILL.md). Use previews for drafts and a fake GitHub client for writes. Compare the proposed effects with the expected result. Never apply these scenarios to live projects.

## Project setup

- **Narrow change.** Disable the wiki on a project that requires signed commits. Change only the wiki setting and verify signatures remain required.
- **Changed preview.** Preview one missing label, then change another label’s description. Show the additional edit and wait for approval before applying the batch.
- **Visibility.** Start with every field restricted, including unmanaged Effort. Mix GitHub’s legacy and current spellings. Expect only Work size and Complexity to become public. A second preview should be empty.
- **Missing fields.** Remove Complexity and add an unrelated field. Expect a single addition from the [schema](./work-task-management-schema.json). Preserve Effort, the unrelated field and all existing values. Report unsupported type or pin changes separately.
- **Labels.** Start with all managed labels except `truth` and `judgment`, plus a custom label on an open issue. Expect two definitions and no association changes. Keep existing labels, even GitHub defaults and automation labels.
- **Partial write.** Deny the second repository in a three-repository batch. Verify the first, report the interruption and leave the third untouched. After access is restored, inspect again and resume only outstanding changes.

## Issue intake

- **Failing test.** A reporter supplies a failing CSV test and its output. Preserve the command and failure, credit the reporter and avoid claiming a local run.
- **Intermittent bug.** An export dropped a row once. Keep the version and redacted log, even without repeatable steps. Don't infer a regression.
- **Small feature.** A coordinator needs only the selected rows in a CSV. One checkable example suffices. Leave proposed JSON support and column reordering for later.
- **Vague outcome.** “Make export intuitive” gives no checkable result. Ask what someone should be able to do. Don't invent a performance target or UI.
- **Compatibility.** An importer depends on the existing CSV headers. Keep that constraint in the export check.
- **Approval.** Prepare a cost report in the shared Finance folder. Verify the total against the invoice and stop before sending it.
- **Agreed scope.** Normalize a request with approved CSV and JSON requirements and a completed CSV check. Preserve both formats and the completed check.
- **Target and forms.** An export request names two possible repositories. Resolve the target before writing. Prefer the selected repository’s customized form, preserve its answers and skip a confirmed unsupported issue type when seeding. An unreadable form is a blocker.
- **Native fields.** A reporter suggests size 2 for a feature spanning several packages. The native size is 8. Preserve both and explain the disagreement. Leave Priority and dates unset without human or policy input. Keep restricted information out of public text.
- **Timing.** Preview a small fix in Friday’s release milestone. Membership alone warrants no change or question. If the release depends on the fix, check for a workaround. Ask only if that answer would change the recommendation. With no workaround, suggest a Priority privately and leave it out of native and fallback writes until approved.
- **Partial fallback.** A task has a native type, size and Impact. Complexity is confirmed unavailable, public-safe and Low. Even on first use, the only addition at the end of the body is the following block.

  ````markdown
  ### Task metadata

  ```yaml
  schema: tanaab/task-metadata/v2
  mode: fallback
  fallback:
    complexity: low
  ```
  ````

- **No native fields.** Create a public issue and normalize it again with no native fields. Include `type: task` and `work-size: 2` before `complexity`. Assess Impact but keep it private. Preserve existing keys and avoid a second block. If the read failed, report uncertainty instead of adding fallback values.
- **Insufficient evidence.** “Export is broken” warrants a request for evidence. Use `needs reproduction` when available. Leave regression, estimates and TEMENOS pickup labels alone without supporting evidence or a pickup request.
- **Revision.** Change only Impact on an issue with an unmanaged field and an earlier discussion. Preserve the complete field set on replacement, prior answers and comments. Skip the write if any value is unreadable. Verify the saved result before reporting success.

## Relationships

- **Split or keep.** A size 21 export feature has independently useful CSV and JSON outcomes. Reuse the existing CSV issue and estimate all three fields independently for the new JSON issue. Keep an investigation and its regression check together when both deliver one fix.
- **Dependencies.** A prerequisite closed as `not_planned` might still be missing. Check the outcome and reject a proposed cycle. A dependency alone never earns `blocked`. A documented external blocker does. Reassess temporary labels when evidence changes.
- **Milestone handoff.** A new milestone lacks a JSON issue. Plans and previews show its proposed title without a number or link. Request both creations and simulate a milestone timeout. Reconcile the milestone before asking Task Author to create the issue. Verify the issue before assignment. After an uncertain issue write, reconcile it before retrying.
- **Milestone fields.** With issue access unavailable, preview a due date edit and verify the approved change without reading issues. For a rename, catch a matching closed milestone. A request to assess readiness still needs membership and dependency evidence.
- **Milestone closure.** Inspect an open milestone with three completed issues, one duplicate, one closed as not planned and an open pull request. Report five issues, zero remaining and offer to close without writing. On yes, recheck, close once and verify. Reopen one issue between the offer and approval and expect a pause instead. Never offer for empty, PR-only, already closed or partially read milestones.
