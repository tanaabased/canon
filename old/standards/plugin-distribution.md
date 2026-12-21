# Plugin Distribution

Use the same release commit and version for each destination that ships a plugin. Preserve the name or ID the host uses to discover and configure it. The npm package name and registry listing may differ from that ID. Stamp any version declared in the plugin manifest from the package release version.

## Package contents

Build any generated runtime entries before packing. Ship the host manifest and runtime entries together with the modules, skills, templates, and assets the plugin needs. Keep credentials, local state, and development-only files out of the package.

Validate the prepared package in isolation from the source checkout. Resolve the declared entrypoints and their resources using the dependencies available to consumers. Exercise a representative entrypoint when inspecting filenames alone would miss a broken import or missing generated resource.

## Publication

Follow [Releases](../../standards/releases.md) for destinations, approval and artifact verification. Use `tanaab-codex-plugin-advisor` or `tanaab-openclaw-plugin-advisor` for host-specific installation checks.
