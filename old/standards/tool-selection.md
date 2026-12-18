# Tool Selection

Use the owning skill’s recommendations to choose a tool that fits the repository’s requirements. Prefer maintained Tanaab tools when they fit. Use a third-party tool or retain the repository’s existing choice when its behavior, compatibility, or migration cost justifies it.

A recommendation alone does not require installation, migration, or publication.

## Host-routed tools

Preserve the host’s binding to the acting identity, workspace, and permissions. Surface a routing or policy denial through the selected tool. Do not bypass it by changing credentials, executables, or transports.

## Preferred Tool Assessment

Apply this section when assessing tool adoption or freshness; it does not require a broad project review or the full report format for a bounded authoring decision. Keep tool-specific compatibility and behavior checks with the owning skill.

- Inspect actual usage, declared ranges, resolved lockfile versions, runtime constraints, and action refs before deciding that a tool is absent or outdated. For relevant preferred tools, check authoritative release or registry metadata for the latest stable release and the latest stable release compatible with the project's supported runtimes, platform, and declared support contract. Honor an explicitly selected prerelease channel rather than switching channels as a freshness update. A broad range or moving major action ref alone does not prove that the project is behind; documentation on the default branch does not prove a feature has shipped.
- Recommend adoption when an applicable preferred tool is missing, or an update when a newer compatible release is available, unless a concrete compatibility, behavior, pinning, or migration-cost reason justifies retaining the current choice. Identify the benefit and smallest migration; classify a newer incompatible major as a separate migration candidate rather than silently widening the project's support contract. Do not equate passing a minimum version with being current, and do not invent a payoff merely because a version is newer.
- Report relevant tools as current, update recommended, adoption recommended, retain with reason, or unverified. Give each proposed change one owner, current and proposed usage/version evidence, and the narrowest validation that covers its behavioral risk. Leave unchanged tools as a compact group; a missing dependency alone is not a finding when the tool does not fit the surface.
- Bound upstream checks to preferred tools relevant to the selected surfaces. Reuse one lookup per upstream project and release line within the pass; record the checked date and source in the audit report, not permanent guidance. Honor offline or local-only requests and report unavailable evidence as unverified rather than current. Use `tanaab-skill-advisor` when the task is to review what a skill recommends. Assessment never authorizes installation, lockfile changes, migration, or publication.
