# Plugin Distribution

Use the same release commit and version for each destination that ships a plugin. Preserve the name or ID the host uses to discover and configure it. The npm package name and registry listing may differ from that ID. Stamp any version declared in the plugin manifest from the package release version.

## Package contents

Build any generated runtime entries before packing. Ship the host manifest and runtime entries together with the modules, skills, templates, and assets the plugin needs. Keep credentials, local state, and development-only files out of the package.

Validate the prepared package in isolation from the source checkout. Resolve the declared entrypoints and their resources using the dependencies available to consumers. Exercise a representative entrypoint when inspecting filenames alone would miss a broken import or missing generated resource.

## Publication

Each destination may build and pack independently from the shared release commit. Check that its package delivers the expected manifest, runtime contents, and declared compatibility for that version. For each registry, run its publication dry run on the prepared tarball and publish the exact tarball validated in that release job. Report installation, discovery, or activation as verified only when the corresponding host behavior was exercised.

Consult [Release Destinations](../../references/release-destinations.md) to choose where to publish and [Release Composition](./release-composition.md) to wire its job. Use `tanaab-codex-plugin-advisor` or `tanaab-openclaw-plugin-advisor` for host-specific manifest, packaging, and installation checks.
