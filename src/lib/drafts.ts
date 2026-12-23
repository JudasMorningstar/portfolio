/** True while working on the site, and in `pnpm build:drafts`. Never in the live build. */
export const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';
