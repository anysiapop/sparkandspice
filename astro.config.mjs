// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Final domain still to be decided; used for canonical URLs and the sitemap.
const SITE = 'https://sparkandspice.studio';

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: { format: 'file' },
  // Images are optimised at build time (sharp); no Cloudflare Images binding needed.
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
