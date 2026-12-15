// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://christian-0606.github.io',
  integrations: [
    sitemap({
      // Keep the 404 page out of sitemap.xml (SPEC.md §7.1).
      filter: (page) => !/\/404\/?$/.test(page),
    }),
  ],
});
