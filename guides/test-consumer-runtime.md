---
standard: test
owner: test
tags: [test]
status: needs-review
version: null
---

# Test a package under its consumer runtime

**STANDARD:** [Testing](https://github.com/tanaabased/canon/blob/main/standards/testing.md)

## Why

Consumers load the shipped artifact through its declared runtime. A test that only imports checkout source can miss a broken entrypoint.

## Rules

- Select [runtime setup actions](https://github.com/tanaabased/canon/blob/main/skills/github-workflow-advisor/SKILL.md#preferred-tools) by what each job executes: `setup-bun` for development checks; add `setup-node` for Node consumers or Node-only tooling. A Bun harness testing a Node CLI needs both, using project-declared versions.
- Before adding a runtime installer, inspect the selected actions' setup guarantees. Reuse a compatible runtime they already provide; an npm operation or Node-based action does not by itself require another caller-owned `setup-node` step.
- Make the tool runtime explicit in package scripts, for example `bun ./node_modules/mocha/bin/mocha.js`. `bun run` alone can honor a tool's Node shebang. [Bun's `--bun` override](https://bun.com/docs/runtime/bunfig#run-bun-auto-alias-node-to-bun) also redirects child `node` commands, so keep it and equivalent configuration out of Node compatibility checks.
- Exercise the prepared or packed artifact under its declared runtime: the installed CLI through its executable entrypoint, and public library exports through the promised `import`/`require` paths. A Bun-hosted check may launch real Node subprocesses; its own runtime does not prove the consumer's runtime.
- Keep compatibility checks focused on the package contract and supported runtime boundary. Do not repeat the full development suite across runtimes or add post-publish registry probes without a distinct gap to cover.

## Applies to

Use this guide when a package promises a CLI or public library export under a specific runtime.

## Examples

For a package developed with Bun that promises a Node ESM export, install the prepared tarball in a consumer project and import the package there. With an example package named `example-tool`, the import is:

```sh
node --input-type=module -e "import 'example-tool'"
```

## Verification

Check that the entrypoint the consumer uses resolves from the installed artifact and executes in the promised runtime. Exercise the executable, ESM import, or CommonJS require paths that the package actually exposes.
