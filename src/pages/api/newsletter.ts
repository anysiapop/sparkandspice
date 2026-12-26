// Receives the newsletter postcard's email and adds it to the owner's Brevo list (no confirmation email, owner's
// decision: one click and you're in; Brevo's own automation then sends the welcome email with an unsubscribe link).
//
// BREVO_API_KEY is a secret in the Cloudflare dashboard, never in this public repo; BREVO_LIST_ID (the list's number
// in Brevo) is in cloudflare.config.ts. The site loads nothing from Brevo: only this server code talks to it.
// Spam: the same hidden field as the contact form (bots are told "done", nothing is added) and a limit of a few
// sign-ups per visitor an hour, counted in the SESSION KV namespace. While developing, without the key, the address
// is printed in the terminal instead.
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { emailPattern, honeypot, limits } from '../../lib/contact';

export const prerender = false;

type Env = {
  BREVO_API_KEY?: string;
  BREVO_LIST_ID?: string;
  SESSION?: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  };
};

const sorry = 'Sorry, that didn’t work. Please try again in a few minutes.';
const perHour = 5;

// Answers for the postcard's script (JSON), or pages for browsers without JavaScript
function reply(request: Request, ok: boolean, status: number, message?: string) {
  if ((request.headers.get('accept') ?? '').includes('application/json')) {
    return new Response(JSON.stringify({ ok, message }), {
      status,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
  return new Response(null, { status: 303, headers: { location: ok ? '/newsletter/welcome' : '/newsletter/not-added' } });
}

// A few sign-ups per visitor an hour; a storage hiccup never blocks a real person
async function tooMany(config: Env, ip: string | null) {
  if (!config.SESSION || !ip) return false;
  const key = `newsletter-rate:${ip}`;
  try {
    const count = Number((await config.SESSION.get(key)) ?? 0);
    if (count >= perHour) return true;
    await config.SESSION.put(key, String(count + 1), { expirationTtl: 3600 });
  } catch (error) {
    console.error('[newsletter] Rate limit storage failed', error);
  }
  return false;
}

export const POST: APIRoute = async ({ request }) => {
  const config = env as unknown as Env;
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(request, false, 400, sorry);
  }

  // A bot filled in the hidden field: it is told "done", nothing is added
  if (String(form.get(honeypot) ?? '').trim()) return reply(request, true, 200);

  const email = String(form.get('email') ?? '').trim();
  if (!email || email.length > limits.email || !emailPattern.test(email))
    return reply(request, false, 400, 'This email address doesn’t look right. Please check it.');

  if (await tooMany(config, request.headers.get('cf-connecting-ip')))
    return reply(request, false, 429, 'That’s a few tries already. Please wait a little and try again.');

  if (!config.BREVO_API_KEY || !config.BREVO_LIST_ID) {
    if (import.meta.env.DEV) {
      console.log(`\n[newsletter] Not added (no Brevo key while developing): ${email}\n`);
      return reply(request, true, 200);
    }
    console.error('[newsletter] BREVO_API_KEY or BREVO_LIST_ID is missing');
    return reply(request, false, 503, sorry);
  }

  try {
    // Adds the contact to the list, or adds an existing contact to it (updateEnabled): 201 or 204 either way
    const res = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: { 'api-key': config.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ email, listIds: [Number(config.BREVO_LIST_ID)], updateEnabled: true }),
    });
    if (!res.ok) {
      console.error('[newsletter] Brevo answered', res.status, await res.text().catch(() => ''));
      return reply(request, false, 502, sorry);
    }
  } catch (error) {
    console.error('[newsletter] Brevo could not be reached', error);
    return reply(request, false, 502, sorry);
  }
  return reply(request, true, 200);
};

// Anything but a POST
export const ALL: APIRoute = () => new Response(null, { status: 405, headers: { allow: 'POST' } });
