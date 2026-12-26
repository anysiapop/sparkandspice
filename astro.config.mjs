// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The studio's domain (owner's); used for canonical URLs and the sitemap. Also in src/lib/site.ts.
const SITE = 'https://sparkandspicestudio.com';

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: { format: 'file' },
  // Images are optimised at build time (sharp); no Cloudflare Images binding needed.
  adapter: cloudflare({ imageService: 'compile' }),
  // The contact form's and the newsletter's result pages are not for search engines
  integrations: [
    sitemap({ filter: (page) => !/\/(contact\/(thank-you|not-sent)|newsletter\/(welcome|not-added))$/.test(page) }),
  ],
  vite: { plugins: [tailwindcss()] },
  // No code blocks on the site; Shiki's inline styles would also clash with the CSP below
  markdown: { syntaxHighlight: false },
  // Content Security Policy, written by Astro into each page: only this site's own scripts run (each inline
  // script is allowed by its hash, so nothing injected can run). Styles stay open ('unsafe-inline'): the
  // components set many inline style attributes. Add a source here before using any outside service.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "media-src 'self'",
        // Cloudflare Web Analytics (cookie-free, named in the privacy page) sends its counts here
        "connect-src 'self' https://cloudflareinsights.com",
        "form-action 'self'",
        "base-uri 'self'",
        "object-src 'none'",
      ],
      // Cloudflare Web Analytics adds its beacon script to every page once it is switched on in the dashboard
      scriptDirective: { resources: ["'self'", 'https://static.cloudflareinsights.com'] },
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
});
