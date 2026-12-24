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
  // The contact form's result pages are not for search engines
  integrations: [sitemap({ filter: (page) => !/\/contact\/(thank-you|not-sent)$/.test(page) })],
  vite: { plugins: [tailwindcss()] },
});
