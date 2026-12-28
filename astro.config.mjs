// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: "https://mikitahimpel.com",
  adapter: cloudflare(),
  // The site has a handful of pages: fetch internal links as soon as they are visible.
  prefetch: { prefetchAll: true, defaultStrategy: "viewport" }
});