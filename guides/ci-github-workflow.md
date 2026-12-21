---
standard: ci
owner: ci
tags: [ci, github-actions, workflows, checks]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
canon-partials: []
-->

# Write a GitHub Actions workflow

**STANDARD:** [CI](../standards/ci.md)

## Why

A workflow decides when a check runs, which revision it tests and what it can change. A passing test on the wrong commit can give a reviewer false confidence. A release job that checks out a moving tag can publish a different build on retry.

## Before you start

Identify the event, the revision to check out and the result someone relies on. Find the project’s actual commands, supported runners, required check names and any callers of the workflow. For a release, identify each destination and the artifact it expects.

## Steps

1. Trace the existing path from the event through filters, conditions, jobs and dependencies to the final check or publication. Include the case where a job is skipped.
2. Choose a [workflow file](#workflow-files) for each independent result. Reuse a workflow for a shared sequence of jobs. Use an action to share a step. Keep product behavior in the command or action that implements it.
3. Set the trigger, permissions, runner and checkout for each job. Connect jobs with `needs` only where one result depends on another. Name the outputs or artifacts that cross that boundary.
4. Wire the project’s commands into the job and [verify the result](#verification). Compare the old and new check names before replacing an existing gate.

## Rules

### Workflow files

Use `.github/workflows/`. Give independent gates separate files when their commands, runners, matrices, failure owners or required checks differ. Combine checks that run and fail together under one owner and status. Preserve names bound to repository rules until those rules can change with them.

| Typical file             | Result                                                              |
| ------------------------ | ------------------------------------------------------------------- |
| `pr-linter.yml`          | Lint, formatting and applicable static checks                       |
| `pr-unit-tests.yml`      | Unit tests on the supported platforms                               |
| `pr-component-tests.yml` | Independently gated component behavior                              |
| `pr-examples-tests.yml`  | Leia scenarios against the installed product                        |
| `pr-build-checks.yml`    | A production build or an extracted package check                    |
| `release-tests.yml`      | A pull request rehearsal of release preparation and native dry runs |
| `release.yml`            | Publication from a published release                                |

Choose files for the results the project needs. An additional gate can have its own descriptive name. Keep existing filenames that callers or trusted publishers depend on.

### Events and permissions

- Use the normal event or a rerun when it serves the task. Reserve `workflow_dispatch` for a named operator task such as recovery. Validate its inputs and trusted ref. Decide whether overlapping runs should queue or cancel.
- Give each job only the permissions it needs. Expose credentials only to the steps that need them. Keep untrusted pull request code and artifacts out of privileged execution paths.
- For a reusable workflow, resolve the caller’s job-level `uses` to a file at the selected revision. Confirm it accepts `workflow_call`. Match the inputs, secrets and expected outputs to that contract. Check permissions at both ends.
- Check what happens when filters, an empty selection or a failed dependency prevent execution. A required gate needs a result that accurately reflects what ran. Never count a skipped test as passing.

### Runners and tools

- Select runners and matrix entries for the platforms the project supports. Add Windows only on request or under project policy. Use a supported versioned Windows runner label.
- Prefer the [Tanaab Actions catalog](https://github.com/tanaabased/actions#readme) when the selected release supports the runner, inputs and host. Use `tanaabased/actions/<action>@v1` unless the project requires an immutable pin. Keep an upstream action when the wrapper cannot meet the contract. When testing an action under development, call the checked-out copy so the test exercises the proposed changes.
- Compare the selected action and runtime versions with stable releases supported by the project. Verify the release notes and inputs before recommending a change. Respect deliberate pins and prerelease channels. Explain the benefit, compatibility cost and verification needed. Report unavailable evidence.
- For JavaScript and TypeScript, prefer `setup-bun` for development and `setup-node` for Node consumers. Use the project’s declared versions and package directory. Check what earlier steps provide first. A Bun harness launching an installed Node CLI needs both runtimes.
- Keep dependency installation, caching and project checks in the caller. For Bun projects use `bun install --frozen-lockfile --ignore-scripts`. Run the project’s type check for TypeScript. Share common setup across [Leia scenarios](../examples/ci-good-leia-pr-workflow.yml.md) and isolate each scenario’s credentials.
- When a job rewrites tracked files, format and validate the final result before committing, syncing or pushing it.

### Release composition

Use the [release policy](../standards/releases.md#destinations) to select destinations for each package. Put each publishing job in `.github/workflows/release.yml` on `release.published` and its rehearsal in `.github/workflows/release-tests.yml` on `pull_request`. Reuse equivalent workflows. Rehearse preparation and native dry runs without publication credentials.

Give each destination its own job and permissions. Use names such as `publish-npm` / `Publish npm`, `publish-clawhub` / `Publish ClawHub` and `publish-repo` / `Publish repo`. Check out the event SHA with full history in each job. Match publisher permissions to the chosen authentication method.

Use [publish-repo](https://github.com/tanaabased/actions/blob/main/publish-repo/README.md) for repository synchronization. Format and validate command-owned changes inside its preparation commands. The action stamps release files afterward and syncs internally. When preparing committed build artifacts, use `PREPARE_RELEASE_VERSION` for version inputs before building. For a moving major alias, set `sync-tags` to the approved alias and supply `sync-token` from the repository’s release secret. Rehearse with the native dry run. There is no separate validation hook between stamping and sync.

## Examples

### Pull request lint gate

A Bun project with a declared runtime, a lockfile and a `lint` script can run this as `.github/workflows/pr-linter.yml`. A failing lint command identifies the failing gate without waiting for the unit test matrix.

```yaml
name: Lint
on:
  pull_request:

permissions:
  contents: read

jobs:
  lint:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v7
      - uses: tanaabased/actions/setup-bun@v1
      - run: bun install --frozen-lockfile --ignore-scripts
      - run: bun run lint
```

### Action test matrix

An action catalog tests `setup-bun` on Ubuntu, macOS and Windows. The job checks out the branch and calls `uses: ./setup-bun` on each runner. The workflow chooses the platforms and reports failures separately. The action’s test steps supply a fixture and compare the installed version with its expected output.

### Homebrew dependencies

When a runner uses Homebrew, put it on `PATH` first. Unless the project pins or explicitly refreshes its own installation, disable implicit updates for the job and refresh immediately before the first install on each runner. Clear the override only for the refresh.

```yaml
env:
  HOMEBREW_NO_AUTO_UPDATE: '1'
steps:
  - name: Refresh Homebrew when needed
    shell: bash
    run: HOMEBREW_NO_AUTO_UPDATE= brew update-if-needed
  - name: Install dependencies
    shell: bash
    run: brew bundle --file "$GITHUB_WORKSPACE/Brewfile" --no-upgrade
```

## Violations

Checking out a release tag in a publication job can pick up a later commit if repository synchronization moves the tag. Fetching full history alone leaves that race in place.

```yaml
- uses: actions/checkout@v7
  with:
    ref: ${{ github.ref }}
    fetch-depth: 0
```

**Corrected:**

```yaml
- uses: actions/checkout@v7
  with:
    ref: ${{ github.sha }}
    fetch-depth: 0
```

## Verification

1. Parse each changed workflow and run the project’s workflow checks. Inspect the resulting jobs, permissions, output names and artifact paths. A text comparison alone can miss a changed condition.
2. Trace a matching event and one that should skip the work. Check each matrix result, failure path and cancellation rule against the intended gate. Compare required checks with the names the workflow produces.
3. For publication, confirm each job starts from the same revision and the rehearsal exercises the artifact that would ship. Verify the final generated files after the last rewrite.
4. Report local findings separately from observed runner results. If event delivery, hosted settings or runner behavior remain unverified, name the missing evidence. A dry run cannot establish successful publication.

## Related material

- [GitHub workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) describes events, job dependencies and reusable workflow inputs.
- [GitHub’s secure use reference](https://docs.github.com/en/actions/reference/security/secure-use) covers untrusted inputs and privileged workflows.
