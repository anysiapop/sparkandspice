// Cloudflare Worker settings, read by @astrojs/cloudflare (v15) at build time and by `cf deploy`.
// The adapter adds the entrypoint and its own bindings (ASSETS, and SESSION, a KV namespace Cloudflare
// creates on the first deploy). Secret values are set in the Cloudflare dashboard, never here.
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
      INQUIRIES: bindings.sendEmail({ allowedSenderAddresses: ['website@sparkandspicestudio.com'] }),
      INQUIRY_FROM: bindings.text('website@sparkandspicestudio.com'),
      INQUIRY_TO: bindings.secret(),
    },
  },
});
