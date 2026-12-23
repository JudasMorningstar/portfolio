# junade.africa

My portfolio, kept as a journal. Built with Astro, TypeScript and Tailwind.

```sh
pnpm install
pnpm dev      # http://localhost:4321, drafts included
pnpm build    # what goes live, no drafts
```

## Writing

Journal entries are Markdown files in `src/content/journal`:

```md
---
title: "What I learned"
date: 2026-12-23
project: fpv-sensei
status: Building
summary: "The few lines that show on the homepage."
---

Optional. Write something here and the entry gets its own page.
```

Add `mood` and a short `note` when how it felt is part of the story. Run `pnpm dev` and open `/ducks` to pick one.

`status` is `Rough`, `Building` or `Done`. Leave `project` out if the entry isn't about one. Add `kind: log` for a build log.

Longer stories go in `src/content/stories` as `.md` or `.mdx`.

## Drafts

This repo is public, so unfinished writing lives in `drafts/journal` and `drafts/stories`, which git ignores.
To publish something, move its file, and any component it uses, into `src`.

## Design

Every colour, typeface and interactive piece here has a reason. The rules are in [CLAUDE.md](CLAUDE.md).
