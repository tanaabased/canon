---
id: ci
tags: [ci]
status: complete
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# CI

## Scope

These are the tools and rules we use for continuous integration at Tanaab.

These decisions apply to workflows, integrations and repository rules that check a [change](../definitions/change.md), deploy a [release](../definitions/release.md) or automate repository work.

## GitHub Actions

<!-- canon-section: inventory -->

[GitHub Actions](https://github.com/features/actions) is our only CI platform. To adopt another platform, propose it in a pull request to this standard.

These are our most common uses. You can also use GitHub Actions for other tasks.

| Use        | Purpose                                                                         | Related standard          | Example filenames                                                                            |
| ---------- | ------------------------------------------------------------------------------- | ------------------------- | -------------------------------------------------------------------------------------------- |
| Testing    | Validate proposed changes before merging to keep the default branch releasable. | [Testing](./testing.md)   | <ul><li>`pr-linter.yml`</li><li>`pr-unit-tests.yml`</li><li>`pr-release-tests.yml`</li></ul> |
| Deployment | Build and distribute approved releases.                                         | [Releases](./releases.md) | <ul><li>`release.yml`</li></ul>                                                              |
| Automation | Automate repository maintenance and other recurring tasks.                      |                           | <ul><li>`gha-fixture-cleanup.yml`</li></ul>                                                  |

### Actions

Prefer our own actions when they support the required runner, inputs and host. Use upstream actions for other steps.

| Action                                                                  | Use                                                                           |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| [`tanaabased/actions`](https://github.com/tanaabased/actions)           | Set up runtimes, run `leia` scenarios, prepare releases and publish packages. |
| [`actions/cache`](https://github.com/actions/cache)                     | Reuse expensive build outputs between runs.                                   |
| [`actions/checkout`](https://github.com/actions/checkout)               | Check out the revision the job must test or publish.                          |
| [`actions/upload-artifact`](https://github.com/actions/upload-artifact) | Keep diagnostics from failed checks.                                          |

### Integrations

Connect deployment services to GitHub so reviewers can see results on the pull request.

- [Netlify](https://docs.netlify.com/deploy/deploy-types/deploy-previews/) deploys websites and documentation and provides a preview for each pull request.

## Runners

<!-- canon-section: rules -->

- **Start with Ubuntu.** Use Ubuntu x64 by default. Add macOS ARM64 or Windows x64 when behavior depends on the platform. Choose another [GitHub-hosted runner](https://docs.github.com/en/actions/reference/runners/github-hosted-runners) only when the job needs a capability these three lack.
- **Upgrade intentionally.** Pin the OS version directly in each workflow. Prefer the [versions behind `ubuntu-latest`, `macos-latest` and `windows-latest`](https://github.com/actions/runner-images#available-images). Review upgrades in a pull request.

## Rules

<!-- canon-section: rules -->

- **Keep the default branch releasable.** Before merging into the default branch, almost always `main`, verify that all applicable checks passed for the current revision. Include a release rehearsal for [projects](../definitions/project.md) that publish releases.
- **Keep workflows simple.** Use workflows to coordinate jobs, actions for reusable logic and tests for scenario behavior. Prefer a straight sequence of steps. Split jobs or workflows when their responsibilities diverge. Avoid redundant checks.
- **Use what the project uses.** Run the project’s scripts and read its configuration and runtime version files instead of maintaining separate copies in CI.
- **Test what changed.** Run the smallest set of tests that reliably covers the change and its dependencies. If you can’t determine that set, run the full suite. Always run required checks.
- **Test what ships.** Test the [production build or distribution package](./testing.md#design) when behavior depends on packaging, installation or the user’s runtime.
- **Don’t repeat yourself.** Reuse passing results while the relevant inputs stay the same. Release jobs verify [the artifacts they publish](../guides/ci-github-workflow.md#release-composition) without repeating source checks that already passed for the approved revision.
