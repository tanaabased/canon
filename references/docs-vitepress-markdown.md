# VitePress Markdown and components

Use ordinary Markdown for prose, steps, tables, images and links. Choose an enhancement when it helps readers make a decision or see a result. Confirm that the installed site supports it first.

## Markdown extensions

| When the reader needs to…                        | Try                                                        | Provided by          |
| ------------------------------------------------ | ---------------------------------------------------------- | -------------------- |
| See a warning before acting                      | `::: warning` or `::: danger` for a serious consequence    | VitePress            |
| Notice a shortcut or qualification               | `::: tip` or `::: info`                                    | VitePress            |
| Read the same alert on GitHub and the site       | `> [!WARNING]` followed by quoted text                     | VitePress and GitHub |
| Inspect optional output                          | `::: details` with a descriptive title                     | VitePress            |
| Choose between equivalent commands               | `::: code-group` with labeled fences                       | VitePress            |
| Find the relevant line in a long snippet         | A line highlight such as `js{3}` or a tested source import | VitePress            |
| Choose between alternative procedures            | Tabs with one complete procedure per tab                   | Default Plus         |
| Recognize a successful result or branded message | `::: success` or `::: brand`                               | Default Plus         |
| Compare related destinations                     | Cards, boxes or columns (`half`, `third`)                  | Default Plus         |
| Understand an image                              | Captions or thumbnails alongside descriptive alt text      | Default Plus         |

See [VitePress Markdown extensions](https://vitepress.dev/guide/markdown) and [Default Plus examples](https://github.com/lando/vitepress-theme-default-plus/tree/main/docs/markdown) for syntax. Close containers with matching fences. Keep essential steps and warnings visible outside tabs and disclosures.

## Global components

These names are candidates. An exported component may still require registration. Check the site's theme entry, inherited `enhanceApp` hooks, local registrations and existing pages. Check configuration helpers and plugins separately for Markdown extensions. Prefer a site's working equivalent when available.

| Component                | Use                                                                              | Source                  |
| ------------------------ | -------------------------------------------------------------------------------- | ----------------------- |
| `Badge`                  | Compact status or version labels                                                 | VitePress default theme |
| `ClientOnly`             | An enhancement that requires a browser, with equivalent instructions in Markdown | VitePress               |
| `YouTube`                | Embedded video with an accessible alternative                                    | Default Plus            |
| `Sponsors`               | Sponsor listings                                                                 | Default Plus            |
| `Jobs`                   | Job listings                                                                     | Default Plus            |
| `MailChimp`              | An existing mailing list integration                                             | Default Plus            |
| `TMSBox`                 | A distinct block of related content                                              | Tanaab Theme            |
| `TMSGrid`                | Repeated items in a responsive grid                                              | Tanaab Theme            |
| `TMSHero`                | A landing page introduction                                                      | Tanaab Theme            |
| `TMSList`                | A structured list with richer content than bullets                               | Tanaab Theme            |
| `TMSLogo`                | Brand artwork                                                                    | Tanaab Theme            |
| `TMSSection`             | A reusable page region                                                           | Tanaab Theme            |
| `TMSComponentPlayground` | An interactive component example on sites using this registration                | Tanaab Theme            |

Check the installed version against [VitePress](https://vitepress.dev/guide/using-vue), [Default Plus](https://github.com/lando/vitepress-theme-default-plus/blob/main/vitepress-theme-default-plus.js) or [Tanaab Theme](https://github.com/tanaabased/theme/tree/main/components) for props and examples. Keep a plain Markdown explanation when the enhancement disappears from the exported page.
