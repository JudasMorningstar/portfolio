# junade.africa

Junade's portfolio, kept as a journal. It should feel like him, not like a digital CV.
"Design is how it works" is the test for every change.

## Every element needs a reason

- Before adding anything, say in one sentence what it does for the reader. If you can't, leave it out.
- Say each thing once. A project's story sits beside the project, not in a section of its own.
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
- Everything else is ink on paper. Never let colour be the only signal: put it in words too.

## Type says who is speaking

- **Literata**: Junade.
- **Courier Prime**, the typeface of scripts: dates, project marks, status, build logs.
- **Inter**: only inside a working piece of interface.
- **Handwriting**: margin notes in stories. Reenie Beanie is a stand-in until Junade's own font is ready.

Don't add another typeface.

## The duck crew

Six original line ducks stand on the lines between homepage sections. They're the quiet joke of the site, and each has a job:

| Duck | Job |
| --- | --- |
| `lamp`, `pilot`, `picture`, `headphones` | One per project, in the order of the project list |
| `asleep` | Above the journal |
| `notes` | Above “Tell me what isn’t working”: the rubber duck you explain a bug to |

- Keep them small, grey and still. Never put them behind writing or use them as wallpaper.
- Colour only what a duck carries, and only in its project's colour.
- A new project gets a new duck. Keep the same body, dot eyes, bean beak and head curl, and draw it from scratch. Never trace someone else's art.
- The art is in `src/lib/ducks.ts`. Place ducks with `<DuckLine>`.

## Interactive pieces

- Build one only when using it explains something better than a sentence would.
- Each one must work by mouse, touch and keyboard, announce changes with `role="status"`, and respect `prefers-reduced-motion`.
- Plain custom elements in `.astro` files. No UI framework or animation library without asking.
- Switching state must not make the page jump.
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
