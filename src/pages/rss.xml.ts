import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getJournal, getStories, hasPage } from '@/lib/posts';

export async function GET(context: APIContext) {
  const journal = (await getJournal()).map((entry) => ({
    title: entry.data.title,
    description: entry.data.summary,
    pubDate: entry.data.date,
    link: hasPage(entry) ? `/journal/${entry.id}/` : `/#${entry.id}`,
  }));
  const stories = (await getStories()).map((story) => ({
    title: story.data.title,
    description: story.data.summary,
    pubDate: story.data.updated,
    link: `/stories/${story.id}/`,
  }));

  return rss({
    title: 'Junade Mchunu',
    description: 'I work on film sets, and I build software for the people on them.',
    site: context.site!,
    trailingSlash: false,
    items: [...journal, ...stories].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()),
  });
}
