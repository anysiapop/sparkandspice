// Cloudflare Worker settings, read by @astrojs/cloudflare (v15) at build time and by `cf deploy`.
// The adapter adds the entrypoint and ASSETS; SESSION (a KV namespace) is pinned below.
// Secret values are set in the Cloudflare dashboard, never here.
import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'sparkandspice',
    compatibilityDate: '2026-12-17',
    // attached on every deploy (the domain is on Cloudflare); www is sent to the bare domain by a Redirect Rule in the dashboard
    domains: ['sparkandspicestudio.com', 'www.sparkandspicestudio.com'],
    // the contact form (src/pages/api/contact.ts) emails each inquiry through Cloudflare Email Routing:
    // INQUIRIES may send only from the site's own address; INQUIRY_TO, the owner's inbox, is a secret set in
    // the Cloudflare dashboard (Worker > Settings > Variables and Secrets) and never written in this public repo
    env: {
      // Astro's session storage, created by Cloudflare on the first deploy; its id is pinned here so the
      // deploy matches Cloudflare's copy of the settings (an id is useless outside the owner's account)
      SESSION: bindings.kv({ id: 'c7282b9586de46c485dafbfac71fa258' }),
      INQUIRIES: bindings.sendEmail({ allowedSenderAddresses: ['website@sparkandspicestudio.com'] }),
      INQUIRY_FROM: bindings.text('website@sparkandspicestudio.com'),
      INQUIRY_TO: bindings.secret(),
      // the newsletter postcard (src/pages/api/newsletter.ts) adds sign-ups to this Brevo list; the API key is a
      // secret set in the dashboard like INQUIRY_TO
      BREVO_LIST_ID: bindings.text('3'),
      BREVO_API_KEY: bindings.secret(),
    },
  },
});
