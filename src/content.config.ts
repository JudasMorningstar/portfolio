import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { moodNames } from './lib/ducks';
import { showDrafts } from './lib/drafts';
import { projectIds } from './lib/site';

// Drafts live in /drafts, which git ignores. They show up while writing
// (`pnpm dev`) and in `pnpm build:drafts`, never in a normal build.

const posts = (folder: string) =>
  glob({
    base: '.',
    pattern: [
      `src/content/${folder}/**/*.{md,mdx}`,
      ...(showDrafts ? [`drafts/${folder}/**/*.{md,mdx}`] : []),
    ],
    generateId: ({ entry }) => entry.split('/').pop()!.replace(/\.mdx?$/, ''),
  });

const status = z.enum(['Rough', 'Building', 'Done']);

const journal = defineCollection({
  loader: posts('journal'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    status,
    // Leave out when the entry isn't about a project.
    project: z.enum(projectIds).optional(),
    // How it felt. Only when that adds something the words don't.
    mood: z.enum(moodNames).optional(),
    // A few handwritten words beside the duck.
    note: z.string().max(60).optional(),
    // What shows on the homepage. Write a body too and the entry gets its own page.
    summary: z.string(),
    // "log" is the build log, set in typewriter. Everything else is me.
    kind: z.enum(['entry', 'log']).default('entry'),
    // Higher goes first when two entries share a date.
    order: z.number().default(0),
  }),
});

const stories = defineCollection({
  loader: posts('stories'),
  schema: z.object({
    title: z.string(),
    updated: z.coerce.date(),
    // Shown beside this project as the reason it exists.
    project: z.enum(projectIds),
    summary: z.string(),
  }),
});

export const collections = { journal, stories };
