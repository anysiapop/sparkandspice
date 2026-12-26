// Receives the contact form, checks every answer again, and emails it to the owner.
//
// Sending: Cloudflare Email Service's send-email binding, named INQUIRIES (the domain must be onboarded under
// Compute > Email Service > Email Sending; on the Workers Free plan it sends only to verified addresses, so the
// owner's inbox). Both it and INQUIRY_FROM (website@<domain>) are declared in cloudflare.config.ts; INQUIRY_TO
// (the inbox) is a secret in the Cloudflare dashboard, never in this public repo.
// The client's address is the Reply-To, so answering is one click. While developing, without the binding,
// the inquiry is printed in the terminal instead.
//
// Backup: every inquiry is also saved in Cloudflare KV (the SESSION namespace from cloudflare.config.ts, which
// Astro would use for sessions; the site has none, so it holds only these), under
// inquiry:<sent|failed>:<time>:<id>, deleted automatically after 12 months as the privacy page says. So an
// inquiry whose email fails is never lost: the owner finds it in the dashboard (Storage & Databases > KV).
//
// Spam: a hidden field only bots fill in (they get a polite "sent"), and Cloudflare Turnstile once its keys
// exist (TURNSTILE_SECRET_KEY here, PUBLIC_TURNSTILE_SITE_KEY for the form). Rate limiting is a Cloudflare
// rule on /api/contact (see CLAUDE.md). Nothing typed in the form is ever written back into a page.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { env } from 'cloudflare:workers';
import { checkInquiry, honeypot, notSure, type Inquiry } from '../../lib/contact';
import { site } from '../../lib/site';

export const prerender = false;

type Env = {
  SESSION?: { put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void> };
  INQUIRIES?: { send(message: Record<string, unknown>): Promise<unknown> };
  INQUIRY_TO?: string;
  INQUIRY_FROM?: string;
  TURNSTILE_SECRET_KEY?: string;
};

const sorry = site.email
  ? `Sorry, your inquiry didn’t send. Please try again in a few minutes, or write to me at ${site.email}.`
  : 'Sorry, your inquiry didn’t send. Please try again in a few minutes.';

// Answers for the page's script (JSON), or pages for browsers without JavaScript
function reply(request: Request, ok: boolean, status: number, extra: Record<string, unknown> = {}) {
  if ((request.headers.get('accept') ?? '').includes('application/json')) {
    return new Response(JSON.stringify({ ok, ...extra }), {
      status,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
  return new Response(null, { status: 303, headers: { location: ok ? '/contact/thank-you' : '/contact/not-sent' } });
}

// One line, no line breaks: keeps answers from adding their own email headers
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').slice(0, 140);

function letter(d: Inquiry) {
  return [
    `New inquiry from the website`,
    ``,
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Business: ${d.business}`,
    `Where to see it: ${d.link || '(not given)'}`,
    `Experience: ${d.experience}`,
    `Launch: ${d.timing || '(not given)'}`,
    `Found me through: ${d.source || '(not given)'}`,
    ``,
    `About the business:`,
    d.message,
    ``,
    `Reply to this email to answer ${d.name} directly.`,
  ].join('\n');
}

// 12 months, as promised in the privacy page ("How long I keep it")
const keepFor = 365 * 24 * 60 * 60;

// Saves a copy of the inquiry; a failure here is logged but never stops the answer to the visitor
async function backup(config: Env, data: Inquiry, subject: string, emailed: boolean) {
  if (!config.SESSION) {
    console.error('[contact form] No SESSION storage: inquiry not backed up');
    return;
  }
  const receivedAt = new Date().toISOString();
  const key = `inquiry:${emailed ? 'sent' : 'failed'}:${receivedAt}:${crypto.randomUUID().slice(0, 8)}`;
  try {
    await config.SESSION.put(key, JSON.stringify({ receivedAt, emailed, subject, ...data }, null, 2), {
      expirationTtl: keepFor,
    });
  } catch (error) {
    console.error('[contact form] Backup failed', error);
  }
}

async function passesTurnstile(form: FormData, secret: string, ip: string | null) {
  const token = String(form.get('cf-turnstile-response') ?? '');
  if (!token) return false;
  const body = new FormData();
  body.set('secret', secret);
  body.set('response', token);
  if (ip) body.set('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const result = (await res.json().catch(() => ({}))) as { success?: boolean };
  return result.success === true;
}

export const POST: APIRoute = async ({ request }) => {
  const config = env as unknown as Env;
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(request, false, 400, { message: sorry });
  }

  // A bot filled in the hidden field: it is told "sent", nothing is sent
  if (String(form.get(honeypot) ?? '').trim()) return reply(request, true, 200);

  if (config.TURNSTILE_SECRET_KEY) {
    const passed = await passesTurnstile(form, config.TURNSTILE_SECRET_KEY, request.headers.get('cf-connecting-ip'));
    if (!passed)
      return reply(request, false, 400, { message: 'Please complete the quick check above the button, then send again.' });
  }

  const experiences = (await getCollection('services')).map((s) => s.data.name);
  const { data, errors, ok } = checkInquiry(form, experiences);
  if (!ok) return reply(request, false, 400, { errors });

  const subject = oneLine(
    `New inquiry: ${data.business} (${data.experience === notSure ? 'not sure yet' : data.experience})`,
  );
  const text = letter(data);

  if (!config.INQUIRIES || !config.INQUIRY_TO || !config.INQUIRY_FROM) {
    if (import.meta.env.DEV) {
      console.log(`\n[contact form] Not sent (no email binding while developing):\n${subject}\n\n${text}\n`);
      await backup(config, data, subject, false);
      return reply(request, true, 200);
    }
    console.error('[contact form] INQUIRIES, INQUIRY_TO or INQUIRY_FROM is missing');
    await backup(config, data, subject, false);
    return reply(request, false, 503, { message: sorry });
  }

  try {
    await config.INQUIRIES.send({
      from: { name: 'Spark & Spice website', email: config.INQUIRY_FROM },
      to: config.INQUIRY_TO,
      // a plain address, as in Cloudflare's Email Service docs (address objects are documented for from and to only)
      replyTo: data.email,
      subject,
      text,
    });
  } catch (error) {
    console.error('[contact form] Sending failed', error);
    await backup(config, data, subject, false);
    return reply(request, false, 502, { message: sorry });
  }
  await backup(config, data, subject, true);
  return reply(request, true, 200);
};

// Anything but a POST
export const ALL: APIRoute = () => new Response(null, { status: 405, headers: { allow: 'POST' } });
