// Cloudflare Worker settings, read by @astrojs/cloudflare (v15) at build time and by `cf deploy`.
// The adapter adds the entrypoint and its own bindings (ASSETS, and SESSION, a KV namespace Cloudflare
// creates on the first deploy). Secrets and the contact form's email binding are added in Cloudflare, never here.
import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'sparkandspice',
    compatibilityDate: '2026-12-17',
    // attached on every deploy (the domain is on Cloudflare); www is sent to the bare domain by a Redirect Rule in the dashboard
    domains: ['sparkandspicestudio.com', 'www.sparkandspicestudio.com'],
  },
});
