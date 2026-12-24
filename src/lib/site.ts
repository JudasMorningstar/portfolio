export const email = 'hello@junade.africa';
export const booking = 'https://cal.com/junade-mchunu/15min';
export const linkedin = 'https://www.linkedin.com/in/junade-mchunu/';
export const github = 'https://github.com/JudasMorningstar';

/**
 * On a script breakdown, every kind of thing gets its own highlighter colour.
 * Each project is marked as the thing it deals with.
 */
export type Mark = 'props' | 'vehicles' | 'dressing' | 'sound';

export const projects = {
  proplens: {
    name: 'Proplens',
    mark: 'props',
    href: 'https://www.proplens.art/',
    about:
      'Prop and asset management for film and TV art departments. I lead development of the web app, mobile app and API.',
  },
  'fpv-sensei': {
    name: 'fpv-sensei',
    mark: 'vehicles',
    href: 'https://github.com/JudasMorningstar/fpv-sensei',
    about: 'A flight coach for drone pilots training in a simulator. Open source.',
  },
  'art-spaza': {
    name: 'The Art Spaza',
    mark: 'dressing',
    href: undefined,
    about: 'An online art marketplace I built with photographer Alex Pitsillis, with a dashboard for each artist.',
  },
  'open-citadel': {
    name: 'Open Citadel',
    mark: 'sound',
    href: 'https://github.com/dr-33-m/open-citadel',
    about: 'A reading app I contribute to. I built the voice that reads books aloud on the phone itself.',
  },
} as const satisfies Record<string, { name: string; mark: Mark; href?: string; about: string }>;

export type ProjectId = keyof typeof projects;
export const projectIds = Object.keys(projects) as [ProjectId, ...ProjectId[]];
