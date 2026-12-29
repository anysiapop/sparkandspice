// Content collections, edited by the owner in Pages CMS (.pages.yml at the repo root):
// one YAML file per project in src/content/projects, images in src/assets/projects;
// one YAML file per experience on the services page in src/content/services, images in src/assets/services;
// one YAML file per blog post in src/content/blog, images in src/assets/blog.
import { defineCollection, reference } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { readdirSync } from 'node:fs';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.yml', base: './src/content/projects' }),
  schema: ({ image }) => {
    // An image with its description for screen readers ('' only for decoration)
    const pic = z.object({ src: image(), alt: z.string().default('') });

    // The page is built from these sections, in the order the owner lists them
    const section = z.discriminatedUnion('_block', [
      // Photo with heading and text under it, and a second, smaller photo beside it
      z.object({
        _block: z.literal('feature'),
        image: pic,
        image2: pic.optional(),
        heading: z.string(),
        text: z.string(),
      }),
      // One large photo, centred
      z.object({ _block: z.literal('wide'), image: pic }),
      // Two photos side by side
      z.object({ _block: z.literal('pair'), left: pic, right: pic }),
      // Centred heading and text
      z.object({ _block: z.literal('story'), heading: z.string(), text: z.string() }),
      // Photos in two staggered columns, edge to edge
      z.object({ _block: z.literal('gallery'), images: z.array(pic).min(1) }),
      // A client's words (as an image) beside a heading and text
      z.object({ _block: z.literal('testimonial'), image: pic, heading: z.string(), text: z.string() }),
      // A short silent film of a website (an MP4 in public/video/projects), playing in a browser window;
      // the still shows before it plays and instead of it when motion is unwelcome
      z.object({
        _block: z.literal('video'),
        src: z.string().regex(/^\/video\/projects\/[\w.-]+\.mp4$/, 'An MP4 uploaded to Project videos'),
        poster: pic,
        url: z.string().optional(), // the address shown in the window's bar
      }),
      // A whole website page, as one long screenshot, that scrolls inside a browser window (and a phone beside it)
      z.object({
        _block: z.literal('fullpage'),
        desktop: pic,
        phone: pic.optional(),
        url: z.string().optional(),
      }),
    ]);

    return z.object({
      name: z.string(), // short name, on the portfolio card
      title: z.string(), // the page's heading
      order: z.number(), // position on the portfolio page, lowest first
      categories: z.array(z.enum(['branding', 'website'])).min(1),
      summary: z.string(), // one line on the portfolio card
      cover: pic, // the portfolio card's image (shown square)
      coverFocus: z.enum(['top', 'center', 'bottom']).default('center'), // which part of a tall cover the square card shows
      intro: z.string(),
      hero: pic.optional(), // full-width photo under the intro
      sections: z.array(section).default([]),
    });
  },
});

// The experiences on the services page, shown as folders (lowest order first). The page is designed for three.
const services = defineCollection({
  loader: glob({ pattern: '**/*.yml', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(), // the full name, on the folder's tab
      short: z.string(), // the part of the name kept on small tabs ("Website")
      order: z.number(),
      colour: z.enum(['blush', 'spice', 'wine']), // the folder's colour
      price: z.number(), // the fixed price in US dollars, shown without "from"
      instalments: z.number().int().min(1).max(6).default(1), // how many payments the price is split into
      time: z.string(), // how long the design and build take ("1 week"; calls before and after not counted)
      title: z.string(), // one line under the price
      badge: z.string().optional(), // a small tag on the experience to steer people to it ("Recommended")
      text: z.string(),
      items: z.array(z.string()).min(1).max(6), // what's included
      image: z.object({ src: image(), alt: z.string().default('') }),
      // The experience's own page (/services/<file name>, frame signature-1440). Everything below is optional:
      // a part left empty is left out of the page (or falls back as noted).
      heading: z.object({ top: z.string(), card: z.string() }).optional(), // the hero heading's two lines (fallback: the title)
      scope: z.string().optional(), // after the price and time: "Visual identity + website"
      summary: z.string().optional(), // the hero's uppercase paragraph (fallback: the text)
      heroImage: z.object({ src: image(), alt: z.string().default('') }).optional(), // fallback: the photo
      laptop: z.boolean().default(false), // a page scrolls on the laptop's screen (only with the laptop photos)
      portrait: z.boolean().default(false), // the owner's photo, tilted, over the card photo's right end
      statement: z.string().optional(), // words in *asterisks* are italic, the first one red
      painsIntro: z.string().optional(), // the paragraph under "Sound familiar?"
      pains: z
        .array(z.object({ title: z.string(), text: z.string() }))
        .max(6)
        .default([]), // "Sound familiar?": a bold title and a sentence or two each
      included: z.array(z.string()).max(10).default([]), // the full list (fallback: the items)
      weeks: z.array(z.object({ when: z.string(), title: z.string(), text: z.string() })).max(6).default([]),
      forYou: z.array(z.string()).max(5).default([]),
      notForYou: z.array(z.string()).max(5).default([]),
      project: reference('projects').optional(), // a project made with this experience
      testimonial: z.object({ quote: z.string(), name: z.string(), role: z.string().default('') }).optional(),
      faqs: z.array(z.object({ q: z.string(), a: z.string() })).max(8).default([]),
    }),
});

// Blog posts, newest first. A post's address comes from its file name (/blog/<file name>), so it stays the
// same when the title changes. Every photo needs a description for screen readers and search engines.
// Drafts are shown while developing, never on the live site.
// While there are no posts yet, the folder is simply empty: the glob loader would warn about that on every
// build, so it only runs once a post exists (and, while developing, as soon as the first one is added).
const blogGlob = glob({ pattern: '**/*.yml', base: './src/content/blog' });
const hasPosts = () => {
  try {
    return readdirSync('./src/content/blog', { recursive: true }).some((f) => String(f).endsWith('.yml'));
  } catch {
    return false;
  }
};
const blogLoader: Loader = {
  name: 'blog-loader',
  load: async (ctx) => {
    if (hasPosts()) return blogGlob.load(ctx);
    ctx.store.clear();
    let started = false;
    ctx.watcher?.on('add', (path) => {
      if (started || !path.replace(/\\/g, '/').includes('src/content/blog/') || !path.endsWith('.yml')) return;
      started = true;
      void blogGlob.load(ctx);
    });
  },
};

const blog = defineCollection({
  loader: blogLoader,
  schema: ({ image }) => {
    const pic = z.object({ src: image(), alt: z.string().trim().min(1, 'Every photo needs a description') });
    const section = z.discriminatedUnion('_block', [
      // Formatted text (HTML from the CMS editor: paragraphs, subheadings, lists, links)
      z.object({ _block: z.literal('text'), body: z.string() }),
      // A photo with an optional caption
      z.object({ _block: z.literal('photo'), image: pic, caption: z.string().optional() }),
      // A pull quote
      z.object({ _block: z.literal('quote'), quote: z.string(), who: z.string().optional() }),
      // A short box that points to one experience (or to a discovery call), for the middle of a long post
      z.object({
        _block: z.literal('callout'),
        heading: z.string(),
        text: z.string(),
        service: reference('services').optional(),
      }),
    ]);
    return z.object({
      title: z.string(),
      date: z.coerce.date(), // published
      updated: z.coerce.date().optional(), // last changed, for search engines
      category: z.enum(['design', 'personal']), // the blog page's tabs
      tags: z.array(z.string()).max(4).default([]),
      excerpt: z.string(), // on the blog page; also the search description unless one is given
      description: z.string().optional(), // for search engines and sharing (cut at about 155 characters)
      cover: pic,
      // The experience offered at the end of the post (the card with its price and time); none: all three
      service: reference('services').optional(),
      // "The short version": up to five one-line points, shown at the end of the post
      takeaways: z.array(z.string()).max(5).default([]),
      draft: z.boolean().default(false),
      sections: z.array(section).default([]),
    });
  },
});

// The links page's buttons (/links), one file edited in Pages CMS: each button's words, where it goes and whether
// it's the red one. A link is a page of the site (/services), a place on a page (/contact#inquiry), "#newsletter"
// (hidden while the newsletter isn't on the site) or a full address (https://…).
const links = defineCollection({
  loader: glob({ pattern: 'links.yml', base: './src/content/links' }),
  schema: z.object({
    buttons: z
      .array(
        z.object({
          label: z.string().min(1),
          link: z.string().regex(/^(\/|#|https:\/\/|mailto:)/, 'Start the link with /, #, https:// or mailto:'),
          red: z.boolean().default(false),
        }),
      )
      .min(1),
  }),
});

export const collections = { projects, services, blog, links };
