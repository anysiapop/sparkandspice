// Site-wide facts. Items marked TODO wait for the owner.

export const site = {
  name: 'Spark & Spice',
  // the studio's domain (also in astro.config.mjs)
  url: 'https://sparkandspicestudio.com',
  locale: 'en',
  description:
    'Signature brands and websites for independent businesses with character. Built from your story, made to sell the way your customers buy today.',
  // the studio's public address (Cloudflare Email Routing forwards it to the owner's inbox); never the personal address
  email: 'hello@sparkandspicestudio.com',
  themeColor: '#fbf8ef',
  // The person behind the studio: named as the author of blog posts (as on the site: "Hi! I'm Tijana")
  owner: { name: 'Tijana', story: '/my-story' },
};

// Pages exist in the footer and menu; only the home page is built so far.
export const nav = [
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'My story', href: '/my-story' },
  { label: 'Services', href: '/services' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const;

// TODO: TikTok and Pinterest profile URLs (Instagram is the studio's own)
// `soon`: no profile yet, so the icon shows greyed out, not a link, with "Coming soon" on hover (owner's
// request). To switch one on: give it its profile's href and take `soon` away.
type Social = { label: string; icon: 'instagram' | 'tiktok' | 'pinterest'; href: string; soon?: boolean };
export const socials: readonly Social[] = [
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/sparkandspice.studio/' },
  { label: 'TikTok', icon: 'tiktok', href: '', soon: true },
  { label: 'Pinterest', icon: 'pinterest', href: '', soon: true },
];

export const legal = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
] as const;

/** A page's clean path: the build writes /contact.html and /index.html, but the site is visited at /contact and /
    (used for the canonical address, share links, structured data and the menu's current page) */
export const cleanPath = (pathname: string) =>
  pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '') || '/';

/** The newsletter postcard (and the links page's newsletter button, and the privacy page's newsletter section) shows
 *  on the live site only while this is true; it always shows while developing. Brevo: src/pages/api/newsletter.ts. */
export const newsletterOn = true;

/** The experience pages' "Checked before launch" section and its Google question: shown while developing only,
 *  until the owner has seen them; then set to true. */
export const launchCheckOn = true;

// The FAQ question on every experience page and on Contact: the design is made by hand (owner's request)
export const handmadeFaq = {
  q: 'Do you use AI to design?',
  a: [
    'No, never. Every logo, layout and detail is designed by me, by hand, from your story. AI can make something that looks fine; it can’t make something that’s yours.',
  ],
};
