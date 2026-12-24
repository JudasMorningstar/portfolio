// Made up. Never use a real job, supplier or prop here.
// A small stand-in for how Proplens search behaves: plurals, typos and other words for the same thing.

export const props = [
  { name: 'Brown chair', colour: 'Brown', material: 'Wood', condition: 'Good', count: 5, supplier: 'Supplier B', status: 'Approved', tags: ['chair', 'dining'] },
  { name: 'Brown chair', colour: 'Brown', material: 'Wood', condition: 'Damaged', count: 1, supplier: 'Supplier B', status: 'Approved', tags: ['chair', 'dining'] },
  { name: 'Leather armchair', colour: 'Brown', material: 'Leather', condition: 'Worn', count: 2, supplier: 'Supplier A', status: 'Sourced', tags: ['chair'] },
  { name: 'Velvet sofa', colour: 'Green', material: 'Fabric', condition: 'Good', count: 1, supplier: 'Supplier C', status: 'Booked', tags: ['velvet'] },
  { name: 'Painted stool', colour: 'White', material: 'Wood', condition: 'Worn', count: 4, supplier: 'Supplier A', status: 'Sourced', tags: [] },
  { name: 'Brass floor lamp', colour: 'Gold', material: 'Metal', condition: 'Good', count: 2, supplier: 'Supplier C', status: 'Booked', tags: [] },
  { name: 'Glass table lamp', colour: 'Green', material: 'Glass', condition: 'Good', count: 1, supplier: 'Supplier B', status: 'Sourced', tags: [] },
  { name: 'Oak coffee table', colour: 'Brown', material: 'Wood', condition: 'Good', count: 1, supplier: 'Supplier A', status: 'Approved', tags: [] },
  { name: 'Rotary phone', colour: 'Red', material: 'Plastic', condition: 'Worn', count: 1, supplier: 'Supplier C', status: 'Approved', tags: [] },
  { name: 'Ceramic vase', colour: 'Blue', material: 'Ceramic', condition: 'Damaged', count: 1, supplier: 'Supplier B', status: 'Sourced', tags: [] },
  { name: 'Typewriter', colour: 'Black', material: 'Metal', condition: 'Worn', count: 1, supplier: 'Supplier C', status: 'Booked', tags: [] },
  { name: 'Leather suitcase', colour: 'Brown', material: 'Leather', condition: 'Worn', count: 3, supplier: 'Supplier A', status: 'Sourced', tags: [] },
];

export type Prop = (typeof props)[number];
export const facets = ['colour', 'material', 'condition', 'status'] as const;
export type Facet = (typeof facets)[number];
export type Picked = Partial<Record<Facet, string>>;

export const facetLabels: Record<Facet, string> = {
  colour: 'Colour',
  material: 'Material',
  condition: 'Condition',
  status: 'Status',
};

/** Every value a filter can take, in the order it first appears. */
export const values = (facet: Facet) => [...new Set(props.map((prop) => prop[facet]))];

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

/** The props that match what was typed and every filter picked. */
export function search(query: string, picked: Picked) {
  const typed = words(query).filter((word) => !filler.has(word));
  return props.flatMap((prop, i) => {
    if (facets.some((facet) => picked[facet] && prop[facet] !== picked[facet])) return [];
    const found = typed.every((word) =>
      [word, ...(alsoMeans[word] ?? [])].some((meaning) => [...terms[i]].some((term) => close(meaning, term))),
    );
    return found ? [i] : [];
  });
}

/** How many props each value of a filter would leave, keeping the search and the other filters. */
export function counts(query: string, picked: Picked, facet: Facet) {
  const left = search(query, { ...picked, [facet]: undefined });
  return new Map(values(facet).map((value) => [value, left.filter((i) => props[i][facet] === value).length]));
}

export function summary(found: number[]) {
  if (!found.length) return 'Nothing matches. Try fewer words, or clear a filter.';
  const total = found.reduce((sum, i) => sum + props[i].count, 0);
  return `${found.length} ${found.length === 1 ? 'prop matches' : 'props match'}, ${total} in all.`;
}
