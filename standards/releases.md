---
id: release
tags: [release, packaging, publishing, npm, clawhub, distribution]
status: todo
---

# Releases

## Scope

Releases governs what we package for consumers, where we deliver it, and what authorizes publication. It covers the source revision, version, release channels, and how to recover when only some destinations succeed.

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Approval and recovery.** Compare Release Composition with Release Author and workflow guidance. Which branch, revision and version does the caller approve? Distinguish a readiness check, a draft and publication. Recover an incomplete delivery per destination so a retry cannot republish a successful one. Allow different triggers where the repository documents them.
- **Consumer artifact.** Compare Plugin Distribution, the npm guide and Release Destinations. Can each destination prove the identity, compatibility and contents of what it ships from the approved revision? Registry names can differ from host IDs. Check the exact archive where applicable. Keep host commands and action tag movement with their respective guides.
