import type { ImageMetadata } from 'astro';

// The picture people see when a link is shared. Named after the story it's for;
// anything without its own gets the site's.
const files = import.meta.glob<ImageMetadata>('/src/assets/previews/*.png', { eager: true, import: 'default' });

export const getPreview = (id = 'site') =>
  files[`/src/assets/previews/${id}.png`] ?? files['/src/assets/previews/site.png'];
