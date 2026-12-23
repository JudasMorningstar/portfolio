# junade.africa

My portfolio, kept as a journal. Built with Astro, TypeScript and Tailwind.

```sh
npm install
npm run dev      # http://localhost:4321, drafts included
npm run build    # what goes live, no drafts
```

## Writing

Journal entries are Markdown files in `src/content/journal`:

```md
---
title: "What I learned"
date: 2026-12-23
status: Building
summary: "The few lines that show on the homepage."
---

Optional. Write something here and the entry gets its own page.
```

`status` is `Rough`, `Building` or `Done`. Add `kind: log` for a build log.

Longer stories go in `src/content/stories` as `.md` or `.mdx`.

## Drafts

This repo is public, so unfinished writing lives in `drafts/journal` and `drafts/stories`, which git ignores.
To publish something, move its file, and any component it uses, into `src`.

## Design

- Terracotta appears only when something is wrong.
- Literata is me. Courier Prime is the build log, dates and status.
- Anything interactive has to show how something works.
