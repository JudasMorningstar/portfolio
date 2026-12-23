import { getCollection, type CollectionEntry } from 'astro:content';

export async function getJournal() {
  const entries = await getCollection('journal');
  return entries.sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || b.data.order - a.data.order,
  );
}

export async function getStories() {
  return getCollection('stories');
}

// Finished work needs no label.
export const unfinished = { Rough: 'Just an idea', Building: 'Still building', Done: undefined };

export const hasPage = (entry: CollectionEntry<'journal'>) => Boolean(entry.body?.trim());

// Three letters for every month. Intl's en-GB gives "Sept", which breaks the date column.
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const shortDate = (date: Date) => `${date.getUTCDate()} ${months[date.getUTCMonth()]}`;
export const longDate = (date: Date) => `${shortDate(date)} ${date.getUTCFullYear()}`;
