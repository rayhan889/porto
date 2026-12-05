# Porto

Personal portfolio and blog for me.

## Pages

- **Home**, intro, experience, work/projects, and stack sections, all driven by a single content store.
- **Writings**, a blog authored in MDX, with syntax-highlighted code blocks (copy-to-clipboard), KaTeX math, auto-generated table of contents, and reading time.
- **Projects**, my projects and lil experiments.
- **Tools**, the hardware/editor/terminal setup used day to day.

## Stack

- Next.js 16 (App Router) + React 19
- **Content with**: Velite compiling MDX (`content/blog/**/*.mdx`) into typed data, with `rehype-pretty-code` (Shiki), `remark-math`/`rehype-katex`
- **State**: Zustand

## Project structure

```
app/                    App Router pages (home, about, projects, writings, tools)
components/
  home/                 Home page sections (intro, experience, selected work, stack)
  icon/                 One SVG icon component per technology, used by the stack list
  ui/                   Shared UI (nav, footer, MDX renderer, cards, shadcn primitives)
content/blog/           MDX blog posts, compiled by Velite
lib/                    Date formatting, slugify helpers, site metadata constants, cn()
store/                  Zustand stores: static content (experience/work/education/stacks)
                         and small client UI state (time/resolution header)
velite.config.ts        Velite collection schema (adds slug, TOC, reading time to posts)
```
