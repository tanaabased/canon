# VitePress plugin authoring

Consider a dedicated `vitepress-plugin-advisor` under [Coding](../standards/coding.md) when we have a reusable extension with a public interface that we can test independently of its host theme.

## What to investigate

Start with the layout and URL plugins registered by [Default Plus](https://github.com/lando/vitepress-theme-default-plus). Distinguish a Vite plugin, a Markdown extension and a site configuration hook by how each is registered and tested.

- Record which inputs the extension consumes, what it changes and how it interacts with other extensions. Preserve unrelated pages and consumer options.
- Try the packaged extension in a separate site with the feature enabled and disabled. Compare development behavior and production output. Check malformed options and repeated registration.
- Keep [site configuration](../guides/docs-vitepress.md) and [theme exports](../guides/code-vitepress-theme.md) with their existing guides.
