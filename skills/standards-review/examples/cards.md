# Standards Review cards

These reports use fictional checkouts. Each blockquote is a separate card.

## Full review

> ## 🔎 STANDARDS REVIEW
>
> **Canon · Release channels** · Changes needed. A prerelease can move the stable npm tag.
>
> - **Scope** · `guides/release-package.md` and `templates/publish.yml.mtpl.txt` · both checked in full
> - **Standards** · Releases, CI and Documentation · global Brand, Naming, Projects and Security
> - **Findings** · 1 critical, 1 improvement, 0 minor fixes
> - **Collective review** · Compared the guide with the publishing workflow.

> ## 🔎 INDIVIDUAL REVIEWS
>
> | Standard      | Targets | Result         | Findings |
> | ------------- | ------: | -------------- | -------: |
> | Releases      |       2 | ❌ Critical    |        1 |
> | CI            |       1 | ✅ Passed      |        0 |
> | Documentation |       1 | ⚠️ Improvement |        1 |
> | Naming        |       2 | ✅ Passed      |        0 |
> | Projects      |       2 | ✅ Passed      |        0 |
> | Brand         |       2 | ✅ Passed      |        0 |
> | Security      |       2 | ✅ Passed      |        0 |

> ## 🔎 RELEASES
>
> ### ❌ R1 · Prereleases can move latest
>
> - **Decision** · Releases → Channels reserves `latest` for a regular Latest release.
> - **Evidence** · `templates/publish.yml.mtpl.txt:36` selects `latest` whenever the version has no suffix.
> - **Impact** · A GitHub prerelease tagged `v2.0.0` reaches stable users.
> - **Correction** · The release template owner should select the channel from the published GitHub status.

> ## 🔎 DOCUMENTATION
>
> ### ⚠️ D1 · The recovery link is broken
>
> - **Decision** · Documentation → Compatibility and links requires reachable instructions.
> - **Evidence** · `guides/release-package.md:41` links to a missing `#rollback` heading.
> - **Impact** · A publisher cannot follow the recovery instructions after a failed publish.
> - **Correction** · The guide owner should point to the existing `#recovery` section.

> ## 🔎 COLLECTIVE REVIEW
>
> **Guide → workflow** · The guide promises edge-only publication for GitHub prereleases. The template breaks that promise in R1. The guide's channel rule can stay.

> ## 📋 RECOMMENDATIONS
>
> 1. **R1** · Fix the template first. Check that the same version updates only `edge` as a prerelease and updates `latest` when published as regular Latest.
> 2. **D1** · Correct the independent recovery link and follow it from the rendered guide.

## Scope finding

This individual card illustrates a finding in a standard itself.

> ## 🔎 CODING
>
> ### ⚠️ C1 · Installation commands belong in the guide
>
> - **Scope** · Coding owns the choice of lint tools. Setup belongs to each implementation guide.
> - **Evidence** · `standards/coding.md:60` repeats the TypeScript installation command already in `guides/code-typescript-function.md:44`.
> - **Impact** · The two dependency lists can drift. Consumers should still follow the shared ESLint decision.
> - **Correction** · Keep the tool choice in Coding and remove the repeated command after verifying the guide covers the same project setup.

## Clean review

> ## 🔎 STANDARDS REVIEW
>
> 👍 All applicable checks passed.
>
> - **Scope** · `guides/work-completion.md` · full guide
> - **Checks** · Work, Documentation and global Brand, Naming, Projects and Security
> - **Collective review** · The completion rule and the example both require a merged change and a closed issue.
> - **Findings** · None

## Partial review

> ## 🔎 STANDARDS REVIEW INCOMPLETE
>
> **Task Author** · Checked the skill entrypoint against Skills and global Brand, Naming, Projects and Security. Those checks passed. Issue handling remains unverified.

> ## ⚠️ COVERAGE GAPS
>
> - **Work** · Two standards declare `id: work`. Identify the authoritative entry before assessing issue handling in `skills/task-author/SKILL.md`.

> ## 🔎 INDIVIDUAL REVIEWS
>
> | Standard | Targets | Result     | Findings |
> | -------- | ------: | ---------- | -------: |
> | Work     |       1 | Unverified |        — |
> | Skills   |       1 | ✅ Passed  |        0 |
> | Naming   |       1 | ✅ Passed  |        0 |
> | Projects |       1 | ✅ Passed  |        0 |
> | Brand    |       1 | ✅ Passed  |        0 |
> | Security |       1 | ✅ Passed  |        0 |

> ## 🔎 COLLECTIVE REVIEW
>
> **Skill identity** · The public name, directory and host-required `SKILL.md` spelling agree. The Work gap remains open.

## No applicable targets

> ## 🔎 STANDARDS REVIEW
>
> No guides under `guides/` matched both the `docs` owner and the `milestones` tag. The selected standards stayed within scope. No downstream checks ran.

## Inaccessible checkout

> ## ❌ STANDARDS REVIEW FAILED
>
> I couldn't read the requested Canon checkout. Open the checkout at the requested revision or provide a readable copy with its `standards/` directory.
