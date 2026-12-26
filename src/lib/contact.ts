// The contact form's questions, shared by the form (src/components/forms/ContactForm.astro) and the
// endpoint that checks and sends it (src/pages/api/contact.ts). The words are mine (owner to confirm).

export const timing = [
  'As soon as possible',
  'In the next 1–2 months',
  'In 3–6 months',
  'I’m just exploring',
] as const;

export const sources = [
  'Instagram',
  'TikTok',
  'Pinterest',
  'Google',
  'The blog',
  'A friend or a client',
  'Somewhere else',
] as const;

/** The answer for someone who hasn't chosen an experience yet */
export const notSure = 'Not sure yet: help me choose';

/** Longest answer kept for each field (the form says the same with maxlength) */
export const limits = {
  name: 100,
  email: 254,
  business: 120,
  link: 200,
  message: 3000,
} as const;

/** The hidden field only bots fill in */
export const honeypot = 'nickname';

export const emailPattern = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

export type Inquiry = {
  name: string;
  email: string;
  business: string;
  link: string;
  experience: string;
  message: string;
  timing: string;
  source: string;
};

/** Checks a submitted form. `experiences` are the names on the services page. */
export function checkInquiry(form: FormData, experiences: string[]) {
  const text = (key: string) => String(form.get(key) ?? '').trim();
  const data: Inquiry = {
    name: text('name'),
    email: text('email'),
    business: text('business'),
    link: text('link'),
    experience: text('experience'),
    message: text('message'),
    timing: text('timing'),
    source: text('source'),
  };
  const errors: Partial<Record<keyof Inquiry, string>> = {};

  if (!data.name) errors.name = 'Please tell me your name.';
  else if (data.name.length > limits.name) errors.name = `Please keep your name under ${limits.name} characters.`;

  if (!data.email) errors.email = 'Please add your email address, so I can reply.';
  else if (data.email.length > limits.email || !emailPattern.test(data.email))
    errors.email = 'This email address doesn’t look right. Please check it.';

  if (!data.business) errors.business = 'Please tell me your business’s name.';
  else if (data.business.length > limits.business)
    errors.business = `Please keep the name under ${limits.business} characters.`;

  if (data.link.length > limits.link) errors.link = `Please keep this under ${limits.link} characters.`;

  if (![...experiences, notSure].includes(data.experience))
    errors.experience = 'Please choose an experience, or “Not sure yet”.';

  if (!data.message) errors.message = 'Please tell me a little about your business.';
  else if (data.message.length > limits.message)
    errors.message = `Please keep this under ${limits.message} characters.`;

  if (data.timing && !(timing as readonly string[]).includes(data.timing)) data.timing = '';
  if (data.source && !(sources as readonly string[]).includes(data.source)) data.source = '';

  return { data, errors, ok: Object.keys(errors).length === 0 };
}
