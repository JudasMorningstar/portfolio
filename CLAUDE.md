# junade.africa

Junade's portfolio, kept as a journal. It should feel like him, not like a digital CV.
"Design is how it works" is the test for every change.

## Who the site is about

- Junade fixes things that aren’t working, mostly with software. Film is part of his life, not the whole pitch.
- Proplens is one project among equals. Its story and prop search stay beside it, never at the top of the page.
- He works remotely, on contract or part-time, and freelances in film the rest of the time.
- Introduce him plainly: who he is, what he’s making now, how he works. No slogans.

## Every element needs a reason

- Before adding anything, say in one sentence what it does for the reader. If you can't, leave it out.
- Say each thing once. A project's story is linked beside the project and listed in the journal, not in a section of its own.
- The homepage shows the latest three journal entries. `/journal/` shows everything, stories included. Link a title only when there’s a page to open.
- Don't add controls before there's enough to control. No filters or search for a handful of entries.
- Label only what needs it: unfinished entries get a label, finished ones don't.
- No decorative icons, badges, gradients, stat counters, skill bars, logo walls or scroll animations.
- When you add something, look for something it makes unnecessary.

## Colour always means something

Colours come from script breakdowns, where each kind of thing has its own highlighter. A project is marked by what it deals with, and keeps that colour everywhere.

| Token | Means | Project |
| --- | --- | --- |
| `props` purple | Props | Proplens |
| `vehicles` pink | Vehicles | fpv-sensei |
| `dressing` green | Set dressing | The Art Spaza |
| `sound` brown | Sound | Open Citadel |
| `wrong` terracotta | Something is wrong | Never a project, never decoration |

- Mark a project's name with `<Marked>`. Take its colour from `projects` in `src/lib/site.ts`; don't hard-code it.
- Inside an interactive piece, a project's colour may show state: yours to move, done, height left.
- A new project takes the breakdown colour of what it deals with. If none fits, ask. Don't invent a meaning.
- Everything else is ink on paper, apart from the faint peach outline of the background ducks, which means nothing, and the logo’s beak. Never let colour be the only signal: put it in words too.

## Type says who is speaking

- **Recia**: Junade. Everything he says in sentences.
- **General Sans**: headings outside the journal, his name, the menu, links that stand alone, and working pieces of interface.
- **Excalifont**, Junade’s handwriting. In the journal and its stories: titles, dates, project marks and status, and an entry’s title wherever it’s linked from outside the journal. Also margin notes and the few words beside a mood duck. Never whole paragraphs: his sentences stay in Recia.
- **Courier Prime**, the typeface of scripts: build logs, and nothing else that isn’t a log or a script.

Don't add another typeface.

Recia and General Sans load from Fontshare in `src/layouts/Page.astro`. Their licence doesn't allow sharing the font files, so never commit them here.

## The logo

A duck shaped like a J. Same shape, two weights: outline beside his name (`Logo.astro`), solid in the browser tab (`public/favicon.svg`). Its beak is always the peach `duck` colour, never a project’s colour.

## The ducks

Original line ducks are the personality of the site. All of them live in `src/lib/ducks.ts`. Run `pnpm dev` and open `/ducks` to see and pick them. That page never goes live.

### Pick before you draw

1. Look for the closest duck by its `feelings`, not only its name. Close is good enough.
2. Draw a new one only if none fits. Say which ducks you considered and why they don’t work, and ask Junade first.
3. Add the new duck to the collection with a `stage`, `label` and `feelings`, so it’s never drawn twice.

### Drawing one

- Same family: pear body, long neck, dot eyes, bean beak, head curl, one thin outline, no shading.
- Vary the pose. Front, back, left, right, sitting, bent over, slumped. Not another duck standing in profile.
- The body tells the feeling before the prop does. Props come from sets and desks, such as an apple box.
- Use references for mood only. Draw from scratch and never trace someone else’s art.

### Four jobs

- **Crew**: `<DuckLine>`, on the lines between homepage sections. `lamp`, `pilot`, `picture` and `headphones` stand for the projects, in list order. `asleep` is above the journal. `notes` listens above “Tell me what isn’t working”. A new project gets a new duck.
- **Moods**: `mood` and an optional `note` in an entry, or `<MoodDuck>` in a story. The writing says what happened; the duck shows how it felt. Junade chooses the mood and writes the note. Never guess: ask. One per entry at most, and most entries need none.
- **Story**: `<StoryDuck>`, in stories. Each one acts out its own part of the story, placed just before that section’s heading. Never a random one. Use a crew duck if it fits, or draw a `scene`. Same faint peach outline as the background ducks.
- **Background**: `<BackgroundDuck>`, for fun, homepage only. A faint peach outline (`duck`, `#ffd297` at half opacity) with no fill, turned at odd angles, in empty space, never behind writing. Always that one tone, and always quieter than the project colours. If the page feels busy, remove some of these first.

Keep them small and still. Colour only what a duck carries, in its project’s colour. Terracotta marks what’s wrong: the angry duck’s sparks, the lost duck’s cross.

## Link previews

- What people see when a link is shared: 1200 × 630 pictures in `src/assets/previews/`, named after the story's file. Anything without one uses `site.png`.
- Paper background, the title in Excalifont, the story's own duck in ink, the logo and the project's mark. The title must still be readable at 340px wide.
- A new story needs a new preview. If a title changes, its preview changes too.

## Interactive pieces

- Build one only when using it explains something better than a sentence would.
- Each one must work by mouse, touch and keyboard, announce changes with `role="status"`, and respect `prefers-reduced-motion`.
- Plain custom elements in `.astro` files. No UI framework or animation library without asking.
- Switching state must not make the page jump.
- A demo of software sits in a `<Window>`, so it’s clear where the software starts and the page stops. The three buttons are the macOS red, yellow and green, the one place colour is borrowed from somewhere else, and each one works.
- Example data is made up, and the text says so. Never use real jobs, crew, suppliers or prices.

## Writing in Junade's voice

- First person, short sentences, plain words. Say what happened, what broke and what changed.
- Never invent facts, feelings, numbers, quotes or dates. Leave a `[PLACEHOLDER]` and ask.
- Don't claim something exists before it does.
- No buzzwords such as "passionate", "seamless", "leverage" or "crafting experiences".
- Curly apostrophes (’) in anything a reader sees.

## This repo is public

- Unfinished writing stays in `drafts/`, which git ignores. Never force-add it, or quote it in code, commits or pull requests.
- Moving something from `drafts/` to `src/` publishes it. Do that only when Junade asks for that piece by name.
- Before publishing, list every person, client, supplier and employer it names, and ask whether each has agreed.
- Proplens is a private product. Ask before publishing anything about how it works inside.
- No keys, tokens or client details, including in examples and commit history.

## Working here

- Use pnpm, never npm or yarn. `pnpm-lock.yaml` is the only lockfile.
- `pnpm dev` shows drafts. `pnpm build` type-checks and builds what goes live, without drafts.
- `pnpm build:drafts` builds with drafts into `dist-drafts/`. Never deploy that folder.
- Projects: `src/lib/site.ts`. Colours and fonts: `src/styles/global.css`. Entry fields: `src/content.config.ts`.
- Before calling a change done, run `pnpm build`, then look at it at 360px, 390px and 1280px wide. Nothing may scroll sideways, and buttons, navigation and contact links are at least 44px tall.
- Ask before adding a dependency, changing the content fields or restructuring the homepage.
