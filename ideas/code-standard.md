# Coding

## First principles

- **Start with the code someone will maintain.** Extend the language and layout of the owning package or component when they fit the change. A new feature should be possible to review without migrating its neighbors. [Repository structure](../old/guides/code-javascript-repo-structure.md)
- **Use the smallest implementation that fits the job.** A shell wrapper can hand work to an existing program. Parsing, validation, and decisions that need independent tests belong in functions with explicit inputs. [Modules and functions](../old/guides/code-javascript-guide.md#modules-and-functions)
- **Honor the consumer’s environment.** We can develop with Bun and ship to someone using Node, a browser, or a plugin host. Choose APIs and verify the shipped entrypoint against the environment we promise to support. [Testing consumer runtimes](../standards/testing.md#consumer-runtime)

## What we use

| When the change is to…                                      | What we use                                                                         |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Implement a function, library, or package                   | [ES modules in JavaScript or TypeScript, developed with Bun](#modules-and-packages) |
| Build a command with its own options, validation, or output | [A JavaScript or TypeScript CLI](#command-line-tools)                               |
| Wrap an existing command or automate a shell-native task    | [Bash, POSIX shell, or PowerShell](#command-line-tools)                             |
| Build a reusable interface or interaction                   | [Vue 3 components and SCSS](#components-and-sites)                                  |
| Build a documentation site, navigation, or local theme      | [VitePress and a local subtheme](#components-and-sites)                             |
| Ship an action that workflows call with `uses:`             | [A GitHub Action](#github-actions)                                                  |
| Add behavior inside Codex or OpenClaw                       | [The target host’s plugin interface](#host-plugins)                                 |

## Modules and packages

Use Bun for development where the tools support it. Keep the language of the scope you are editing. TypeScript fits a package that already uses it, an external interface that requires it, or an explicit project choice. For example, adding YAML validation to a JavaScript library can be an ordinary JavaScript change. Use ESLint for code quality, Prettier for formatting, and a separate type check for TypeScript. [JavaScript and TypeScript guide](../old/guides/code-javascript-guide.md)

## Command-line tools

A wrapper that forwards arguments and returns the underlying program’s exit status is a good shell command. A command that reads several config files, resolves option precedence, and reports validation errors has logic worth testing independently. Use JavaScript or TypeScript for that logic. Both implementations follow the same conventions for help, output, and errors. [CLI conventions](../old/guides/code-cli-style.md) · [Shell CLI guide](../old/guides/code-shell-cli-guide.md) · [JavaScript CLI guide](../old/guides/code-javascript-cli-guide.md)

## Components and sites

Vue owns reusable behavior. VitePress owns the page that presents it, its place in navigation, and the site theme. For a component playground, change the Vue component to add an interaction; change the VitePress page to put an existing playground beside its usage example. Keep component-specific styling with the component and site-wide styling in the subtheme. [Vue guide](../old/guides/code-vue-guide.md) · [VitePress guide](../old/guides/code-vitepress-guide.md)

## GitHub Actions

When another repository needs to invoke the same operation, a reusable action can expose inputs and outputs through `action.yml`. For a Bun-backed action, prefer a composite wrapper around a committed JavaScript build. When the change is which checks run on a pull request, or which job receives a credential, edit the calling workflow. [Action guide](../old/guides/code-github-action-guide.md) · [Workflow guide](../old/guides/ci-github-workflow-guide.md)

## Host plugins

Use the host plugin interface when the feature depends on something the host supplies, such as a Codex hook or an OpenClaw command registration. Keep parsing and other independently useful logic in ordinary modules. The host adapter owns registration and the verified identity and workspace for the call. [Codex plugin guide](../old/guides/code-codex-plugin-guide.md) · [OpenClaw plugin guide](../old/guides/code-openclaw-plugin-guide.md)
