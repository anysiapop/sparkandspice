// Content collections, edited by the owner in Pages CMS (.pages.yml at the repo root):
// one YAML file per project in src/content/projects, images in src/assets/projects;
// one YAML file per experience on the services page in src/content/services, images in src/assets/services.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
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
    ]);

    return z.object({
      name: z.string(), // short name, on the portfolio card
      title: z.string(), // the page's heading
      order: z.number(), // position on the portfolio page, lowest first
      categories: z.array(z.enum(['branding', 'website'])).min(1),
      summary: z.string(), // one line on the portfolio card
      cover: pic, // the portfolio card's image (shown square)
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
      price: z.number(), // the starting price in US dollars
      time: z.string(), // how long it takes ("1–2 weeks")
      title: z.string(), // one line under the price
      text: z.string(),
      items: z.array(z.string()).min(1).max(6), // what's included
      image: z.object({ src: image(), alt: z.string().default('') }),
    }),
});

export const collections = { projects, services };
