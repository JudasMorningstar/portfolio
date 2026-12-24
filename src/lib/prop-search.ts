// Made up. Never use a real job, supplier or prop here.
// A small stand-in for how Proplens search behaves: plurals, typos and other words for the same thing.
// `art` is a line drawing, 100 wide, standing on a shelf at 93.

export const props = [
  {
    name: 'Brown chair', colour: 'Brown', material: 'Wood', condition: 'Good', count: 5, supplier: 'Supplier B', status: 'Approved', tags: ['chair', 'dining'],
    art: 'M32,14 V92 M68,14 V56 M32,14 C44,9 56,9 68,14 M32,26 C44,21 56,21 68,26 M32,38 C44,34 56,34 68,38 M28,54 H72 L77,62 H23 Z M26,62 V92 M74,62 V92 M32,77 H74',
  },
  {
    name: 'Brown chair', colour: 'Brown', material: 'Wood', condition: 'Damaged', count: 1, supplier: 'Supplier B', status: 'Approved', tags: ['chair', 'dining'],
    art: 'M32,14 V92 M68,14 V56 M32,14 C44,9 56,9 68,14 M32,26 L48,23 M54,26 L68,28 M32,38 C44,34 56,34 68,38 M28,54 H72 L77,62 H23 Z M26,62 V92 M74,62 V73 L70,76 M66,91 L88,86 M32,77 H52',
  },
  {
    name: 'Leather armchair', colour: 'Brown', material: 'Leather', condition: 'Worn', count: 2, supplier: 'Supplier A', status: 'Sourced', tags: ['chair'],
    art: 'M26,50 V30 C26,18 36,16 50,16 C64,16 74,18 74,30 V50 M12,52 C12,42 26,42 26,52 V68 H74 V52 C74,42 88,42 88,52 V84 H12 Z M26,68 V84 M74,68 V84 M20,84 V92 M80,84 V92 M40,30 L41,31 M50,34 L51,35 M60,30 L61,31',
  },
  {
    name: 'Velvet sofa', colour: 'Green', material: 'Fabric', condition: 'Good', count: 1, supplier: 'Supplier C', status: 'Booked', tags: ['velvet'],
    art: 'M14,52 V42 C14,34 20,32 28,32 H72 C80,32 86,34 86,42 V52 M3,58 C3,50 16,50 16,58 V70 H84 V58 C84,50 97,50 97,58 V85 H3 Z M50,32 V70 M10,85 V92 M90,85 V92',
  },
  {
    name: 'Painted stool', colour: 'White', material: 'Wood', condition: 'Worn', count: 4, supplier: 'Supplier A', status: 'Sourced', tags: [],
    art: 'M26,44 C26,37 74,37 74,44 C74,51 26,51 26,44 Z M26,44 V49 C26,57 74,57 74,49 V44 M33,54 L26,92 M67,54 L74,92 M46,56 L44,92 M55,56 L57,92 M29,76 H71',
  },
  {
    name: 'Brass floor lamp', colour: 'Gold', material: 'Metal', condition: 'Good', count: 2, supplier: 'Supplier C', status: 'Booked', tags: [],
    art: 'M38,4 H62 L70,28 H30 Z M50,28 V88 M34,92 C34,85 66,85 66,92 Z M58,28 V38',
  },
  {
    name: 'Glass table lamp', colour: 'Green', material: 'Glass', condition: 'Good', count: 1, supplier: 'Supplier B', status: 'Sourced', tags: [],
    art: 'M22,54 C22,32 36,24 50,24 C64,24 78,32 78,54 Z M50,24 V18 M50,54 V74 M36,92 C36,80 44,78 50,74 C56,78 64,80 64,92 Z M38,54 C38,40 44,30 50,24 C56,30 62,40 62,54',
  },
  {
    name: 'Oak coffee table', colour: 'Brown', material: 'Wood', condition: 'Good', count: 1, supplier: 'Supplier A', status: 'Approved', tags: [],
    art: 'M6,58 H94 V65 H6 Z M14,65 V92 M86,65 V92 M14,81 H86 M20,58 L26,52 H58 L62,58',
  },
  {
    name: 'Rotary phone', colour: 'Red', material: 'Plastic', condition: 'Worn', count: 1, supplier: 'Supplier C', status: 'Approved', tags: [],
    art: 'M16,46 C12,34 30,28 50,28 C70,28 88,34 84,46 C82,52 68,52 68,46 V41 C58,37 42,37 32,41 V46 C32,52 18,52 16,46 Z M36,50 C32,62 20,72 18,92 H82 C80,72 68,62 64,50 M37,72 A13,13 0 1 0 63,72 A13,13 0 1 0 37,72 Z M45,72 A5,5 0 1 0 55,72 A5,5 0 1 0 45,72 Z',
  },
  {
    name: 'Ceramic vase', colour: 'Blue', material: 'Ceramic', condition: 'Damaged', count: 1, supplier: 'Supplier B', status: 'Sourced', tags: [],
    art: 'M42,16 H58 M42,16 C44,30 46,34 38,42 C24,56 28,80 40,92 H60 C72,80 76,56 62,42 C54,34 56,30 58,16 M29,60 C40,66 60,66 71,60 M58,44 L53,52 L59,57 L54,64',
  },
  {
    name: 'Typewriter', colour: 'Black', material: 'Metal', condition: 'Worn', count: 1, supplier: 'Supplier C', status: 'Booked', tags: [],
    art: 'M32,14 H68 V42 H32 Z M12,42 H84 V52 H12 Z M84,47 H92 M20,52 L8,86 V92 H92 V86 L80,52 M28,63 H72 M25,72 H75 M22,81 H78 M39,23 H61 M39,31 H54',
  },
  {
    name: 'Leather suitcase', colour: 'Brown', material: 'Leather', condition: 'Worn', count: 3, supplier: 'Supplier A', status: 'Sourced', tags: [],
    art: 'M8,42 H92 V92 H8 Z M38,42 V32 H62 V42 M22,42 V92 M78,42 V92 M17,60 H27 V68 H17 Z M73,60 H83 V68 H73 Z',
  },
];

// Words people type around what they want: “how many brown chairs do we have?”
const filler = new Set(
  'a an and any are available can do for got have how i in is many me much need of on show some the there we what where which with'.split(' '),
);

// What else someone might mean by a word. One way only: “seat” finds chairs, “chair” doesn't find sofas.
const alsoMeans: Record<string, string[]> = {
  seat: ['chair', 'armchair', 'stool', 'sofa'],
  couch: ['sofa'],
  settee: ['sofa'],
  light: ['lamp'],
  telephone: ['phone'],
  luggage: ['suitcase'],
  bag: ['suitcase'],
  case: ['suitcase'],
  wooden: ['wood'],
  timber: ['wood'],
};

/** chairs → chair, glasses → glass, lamps → lamp. */
function singular(word: string) {
  if (word.length > 4 && word.endsWith('ies')) return `${word.slice(0, -3)}y`;
  if (/(ss|x|ch|sh)es$/.test(word)) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

const words = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map(singular);

/** Edits to turn one word into the other, counting two swapped letters as one edit. */
function distance(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** Short words must be exact. Longer ones forgive a typo, very long ones two. */
const close = (typed: string, term: string) =>
  typed === term || (typed.length >= 4 && distance(typed, term) <= (typed.length >= 8 ? 2 : 1));

const terms = props.map((prop) => new Set(words([prop.name, prop.colour, prop.material, ...prop.tags].join(' '))));

const known = new Set(terms.flatMap((set) => [...set]));

/** What was asked for, without the words around it. */
const asked = (query: string) => words(query).filter((word) => !filler.has(word));

/** For each prop, whether it matches everything asked for. */
export function search(query: string) {
  const typed = asked(query);
  return terms.map((set) =>
    typed.every((word) =>
      [word, ...(alsoMeans[word] ?? [])].some((meaning) => [...set].some((term) => close(meaning, term))),
    ),
  );
}

const list = (items: string[], last = 'and') =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${last} ${items.at(-1)}`;

/** “8 on the shelf: 5 good, 2 worn and 1 damaged.” */
export function answer(found: boolean[]) {
  const matches = props.filter((_, i) => found[i]);
  if (!matches.length) return 'Nothing like that on the shelf.';
  const total = matches.reduce((sum, prop) => sum + prop.count, 0);
  const parts = ['Good', 'Worn', 'Damaged'].flatMap((condition) => {
    const n = matches.filter((prop) => prop.condition === condition).reduce((sum, prop) => sum + prop.count, 0);
    return n ? [`${n} ${condition.toLowerCase()}`] : [];
  });
  return `${total} on the shelf: ${list(parts)}.`;
}

/** Says how a word was understood, when it isn't one a prop is listed under. */
export function because(query: string, found: boolean[]) {
  if (!found.includes(true)) return 'Try fewer words.';
  return asked(query)
    .flatMap((word) => {
      const others = alsoMeans[word];
      if (known.has(word) || (others && word.startsWith(others[0]))) return [];
      if (others) return others.length > 1 ? [`“${word}” means ${list(others, 'or')}.`] : [`Read “${word}” as ${others[0]}.`];
      const term = [...known].find((known) => close(word, known));
      return term ? [`Read “${word}” as ${term}.`] : [];
    })
    .join(' ');
}

export const howMany = (prop: (typeof props)[number]) => `${prop.count} ${prop.condition.toLowerCase()}`;
export const details = (prop: (typeof props)[number]) =>
  `${howMany(prop)}, ${prop.material.toLowerCase()}, from ${prop.supplier}. ${prop.status}.`;
