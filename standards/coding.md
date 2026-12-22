---
id: code
tags:
  - code
  - frontend
  - backend
  - javascript
  - typescript
  - functions
  - modules
  - vue
  - vitepress
  - themes
  - bun
  - cli
  - shell
  - powershell
  - plugins
  - codex
  - openclaw
  - tooling
status: complete
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Coding

## Scope

These are the tools and rules we use to build software at Tanaab.

- **System dependencies.** [Homebrew](#homebrew) installs the tools each [project](../definitions/project.md) needs.
- **Runtime and builds.** [Bun](#bun) runs our code, manages packages and builds applications.
- **Technology choices.** Find the approved [languages](#languages), [frameworks](#frameworks) and [styling options](#styling) for your project.
- **Code quality.** Use the [code checks](#code-checks) for linting, formatting and type checking.
- **Libraries.** Start with our [preferred packages](#libraries) for common tasks.
- **Design decisions.** Check the [rules](#rules) for reusing code and adopting tools, and the [exceptions](#exceptions) for existing projects and installers.

These decisions and exceptions govern guides and skills that declare `standard: code`, along with the templates and examples they use.

## Homebrew

<!-- canon-section: rules -->

Every software repository keeps a `Brewfile` at its root. Running `brew bundle` with the [Brewfile starter](../templates/Brewfile.mtpl.txt) automatically installs our core tools.

- [`curl`](https://formulae.brew.sh/formula/curl) for HTTP requests and downloads
- [`gh`](https://formulae.brew.sh/formula/gh) for GitHub
- [`git`](https://formulae.brew.sh/formula/git) for version control
- [`jq`](https://formulae.brew.sh/formula/jq) for working with JSON in shell scripts
- [`ssh`](https://formulae.brew.sh/formula/openssh) from OpenSSH for remote access

Runtime installation depends on the version files at the repository root.

- [`bun`](https://bun.com/docs) from the current Bun formula when `.bun-version` exists
- [`node`](https://nodejs.org/en) at the major version specified by `.node-version` when that file exists

Install Homebrew for [macOS](https://docs.brew.sh/Installation) or [Linux](https://docs.brew.sh/Homebrew-on-Linux) and follow the installer’s `brew shellenv` instructions to put `brew` on your `PATH`.

```sh
# should install missing tools when run from the repository root
brew bundle install --file=./Brewfile --no-upgrade
```

## Bun

<!-- canon-section: rules -->

[Bun](https://bun.com/docs) is our primary JavaScript and TypeScript runtime.

- Run TypeScript directly and [check types](#code-checks) separately.
- Manage dependencies in the [owning package](../guides/code-typescript-module.md).
- Run project scripts and test suites.
- Build and bundle applications for their target runtimes.

Use [Node.js](https://nodejs.org/en) when the host, compatibility tests or npm tooling require it. The root `.bun-version` and `.node-version` files are the source of truth for runtime versions in development and CI.

## Languages

<!-- canon-section: inventory -->

| Language                                                                                                                                                                              | Use                                                                                                                         | Skills                                                                                                                                                                                                                                                                                         | Guides                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [TypeScript](https://www.typescriptlang.org/docs/)                                                                                                                                    | Default for new packages, applications and tools. Use for complex, multi-command or cross-platform CLIs. Prefer ES modules. | <ul><li>[`$tanaab-typescript-function-advisor`](../skills/typescript-function-advisor/README.md)</li><li>[`$tanaab-typescript-module-advisor`](../skills/typescript-module-advisor/README.md)</li><li>[`$tanaab-javascript-cli-advisor`](../skills/javascript-cli-advisor/README.md)</li></ul> | <ul><li>[Write a TypeScript or JavaScript function](../guides/code-typescript-function.md)</li><li>[Design a TypeScript or JavaScript module](../guides/code-typescript-module.md)</li><li>[Build a JavaScript or TypeScript CLI](../guides/code-javascript-cli.md)</li></ul> |
| [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)                                                                                                                 | Existing projects, bootstrap scripts, configuration and helpers that would otherwise need a build just for types.           | <ul><li>[`$tanaab-typescript-function-advisor`](../skills/typescript-function-advisor/README.md)</li><li>[`$tanaab-typescript-module-advisor`](../skills/typescript-module-advisor/README.md)</li><li>[`$tanaab-javascript-cli-advisor`](../skills/javascript-cli-advisor/README.md)</li></ul> | <ul><li>[Write a TypeScript or JavaScript function](../guides/code-typescript-function.md)</li><li>[Design a TypeScript or JavaScript module](../guides/code-typescript-module.md)</li><li>[Build a JavaScript or TypeScript CLI](../guides/code-javascript-cli.md)</li></ul> |
| [Bash](https://www.gnu.org/software/bash/manual/), [zsh](https://zsh.sourceforge.io/Doc/Release/) and [sh](https://www.man7.org/linux/man-pages/man1/sh.1p%40%40posix-man-pages.html) | Simple, single-command scripts and wrappers for one operating system with a Unix shell.                                     | <ul><li>[`$tanaab-shell-cli-advisor`](../skills/shell-cli-advisor/README.md)</li></ul>                                                                                                                                                                                                         | <ul><li>[Build a shell CLI](../guides/code-shell-cli.md)</li></ul>                                                                                                                                                                                                            |
| [PowerShell](https://learn.microsoft.com/en-us/powershell/)                                                                                                                           | Simple, single-command scripts and wrappers for one operating system where the environment already uses PowerShell.         | <ul><li>[`$tanaab-shell-cli-advisor`](../skills/shell-cli-advisor/README.md)</li></ul>                                                                                                                                                                                                         | <ul><li>[Build a shell CLI](../guides/code-shell-cli.md)</li></ul>                                                                                                                                                                                                            |

## Frameworks

<!-- canon-section: inventory -->

| Framework                             | Use                                                                                                               | Skills                                                                                                                                                                                    | Guides                                                                                                                                       |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| [Vue 3](https://vuejs.org/)           | Build components.                                                                                                 | <ul><li>[`$tanaab-vue-advisor`](../skills/vue-advisor/README.md)</li></ul>                                                                                                                | <ul><li>[Build a Vue component](../guides/code-vue-component.md)</li></ul>                                                                   |
| [VitePress 1](https://vitepress.dev/) | Build documentation sites and themes.                                                                             | <ul><li>[`$tanaab-vitepress-docs-advisor`](../skills/vitepress-docs-advisor/README.md)</li><li>[`$tanaab-vitepress-theme-advisor`](../skills/vitepress-theme-advisor/README.md)</li></ul> | <ul><li>[Build a VitePress site](../guides/docs-vitepress.md)</li><li>[Build a VitePress theme](../guides/code-vitepress-theme.md)</li></ul> |
| [Drizzle](https://orm.drizzle.team/)  | Define typed schemas and apply SQLite migrations with `drizzle-orm`. Generate migration files with `drizzle-kit`. |                                                                                                                                                                                           |                                                                                                                                              |

## Styling

<!-- canon-section: inventory -->

| Language                                                 | Use                                                                    | Skills                                                                                                                                                              | Guides                                                                                                                                          |
| -------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| [SCSS](https://sass-lang.com/documentation/syntax/#scss) | Style components and themes. Use plain CSS when requested or required. | <ul><li>[`$tanaab-vue-advisor`](../skills/vue-advisor/README.md)</li><li>[`$tanaab-vitepress-theme-advisor`](../skills/vitepress-theme-advisor/README.md)</li></ul> | <ul><li>[Build a Vue component](../guides/code-vue-component.md)</li><li>[Build a VitePress theme](../guides/code-vitepress-theme.md)</li></ul> |

## Code checks

<!-- canon-section: inventory -->

| Tool                                                                                              | Use                                                                               |
| ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| [ESLint](https://eslint.org/)                                                                     | Lint JavaScript and TypeScript.                                                   |
| [Prettier](https://prettier.io/)                                                                  | Format source files independently of linting.                                     |
| [ShellCheck](https://www.shellcheck.net/)                                                         | Lint [Bash and sh scripts](../guides/code-shell-cli.md).                          |
| [TypeScript compiler](https://www.typescriptlang.org/docs/handbook/compiler-options.html) (`tsc`) | Check TypeScript and any JavaScript included in the project’s type configuration. |

## Libraries

<!-- canon-section: inventory -->

This list is non-exhaustive. Prefer the listed library when it fits the task and runtime. You can choose a better fit without adding it to Canon.

| Package                                                                              | Use                                                                           |
| ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| [`@tanaab/merge`](https://github.com/tanaabased/merge)                               | Merge nested objects when arrays need an explicit merge strategy.             |
| [`@tanaab/component-playground`](https://github.com/tanaabased/component-playground) | Show how a Vue component responds to changes in its props.                    |
| [`ansis`](https://www.npmjs.com/package/ansis)                                       | Style terminal output.                                                        |
| [`debug`](https://www.npmjs.com/package/debug)                                       | Enable diagnostics by namespace.                                              |
| [`json5`](https://www.npmjs.com/package/json5)                                       | Parse configuration written in JSON5, including comments and trailing commas. |
| [`jsonfile`](https://www.npmjs.com/package/jsonfile)                                 | Read and write JSON files with consistent indentation.                        |
| [`lodash-es`](https://www.npmjs.com/package/lodash-es)                               | Group, sort and transform collections with ES module imports.                 |
| [`nanoid`](https://www.npmjs.com/package/nanoid)                                     | Generate short, random identifiers for items such as build contexts and tags. |
| [`semver`](https://www.npmjs.com/package/semver)                                     | Compare versions and check whether a version satisfies a range.               |
| [`yaml`](https://www.npmjs.com/package/yaml)                                         | Read and write YAML documents.                                                |
| [`yargs-parser`](https://www.npmjs.com/package/yargs-parser)                         | Parse command-line arguments.                                                 |

## Rules

<!-- canon-section: rules -->

- **Keep it simple.** Choose the simplest solution that meets the requirements. When two solutions are equally clear, prefer the one with less code.
- **Don’t reinvent the wheel.** Check existing code, platform features and maintained libraries before building your own. Prefer maintained Tanaab tools when they fit.
- **Avoid overengineering.** Solve the problem at hand. Leave out options, dependencies and infrastructure that no current use case needs.
- **Abstract when it helps.** Introduce an abstraction when it simplifies existing code, isolates a real dependency or lets callers share a decision. Wait for a real consumer before adding an extension point.
- **Use the approved tools.** Choose new languages, frameworks, styling tools and code checks from their respective lists, even in existing projects. Libraries are recommendations. [Recommend a tool change](../guides/code-tool-updates.md) only when the benefit justifies the compatibility and migration costs.
- **Propose additions in Canon.** When no approved choice fits, propose a change to this standard in a Canon pull request. Explain the use case, why existing choices fall short and which guides or templates need to change. Approval takes effect when the pull request merges.
- **Build for the host.** Target the format and APIs of the host that runs the code. Keep development, builds and CI compatible with the supported runtimes.

## Exceptions

<!-- canon-section: exceptions -->

- **Respect existing projects.** Keep the language and tools of the nearest package or component, even when unlisted. Preserve intentional pins and release channels. Convert languages only on request. Weigh compatibility and migration cost before switching tools.
- **Use what’s already installed.** CI runners and provisioned machines can skip Homebrew setup when they already provide compatible tools. The repository still needs its root `Brewfile`.
- **Bootstrap with what’s available.** Use tools already present on the host to install missing dependencies. For example, a script that installs Bun must run without Bun.
