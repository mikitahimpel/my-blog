// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import postOg from './integrations/post-og.mjs';

// https://astro.build/config
export default defineConfig({
  site: "https://mikitahimpel.com",
  markdown: {
    // Code colours come from CSS variables in global.css, so they follow the site's theme.
    shikiConfig: { theme: "css-variables" },
  },
  adapter: cloudflare(),
  integrations: [sitemap(), postOg()],
  // The site has a handful of pages: fetch internal links as soon as they are visible.
  prefetch: { prefetchAll: true, defaultStrategy: "viewport" }
});