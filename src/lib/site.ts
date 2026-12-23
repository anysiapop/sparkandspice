// Site-wide facts. Items marked TODO wait for the owner.

export const site = {
  name: 'Spark & Spice',
  // TODO: final domain (also in astro.config.mjs)
  url: 'https://sparkandspice.studio',
  locale: 'en',
  description:
    'Signature brands and websites for independent businesses with character. Built from your story, made to sell the way your customers buy today.',
  // TODO: studio email address (not the owner's personal address)
  email: '',
  themeColor: '#fbf8ef',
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

// TODO: profile URLs
export const socials = [
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/' },
  { label: 'TikTok', icon: 'tiktok', href: 'https://www.tiktok.com/' },
  { label: 'Pinterest', icon: 'pinterest', href: 'https://www.pinterest.com/' },
] as const;

export const legal = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
] as const;
