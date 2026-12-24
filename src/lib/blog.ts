// Blog helpers: which posts show, their order, reading time, dates and search descriptions.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;
export type Category = Post['data']['category'];

/** The blog page's tabs, in order, with their addresses */
export const categories: { id: Category; label: string }[] = [
  { id: 'design', label: 'All about design' },
  { id: 'personal', label: 'Personal stories' },
];
export const categoryLabel = (id: Category) => categories.find((c) => c.id === id)!.label;

/** Posts per page on the blog page */
export const perPage = 6;

/** Published posts, newest first; drafts only while developing */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', (p) => import.meta.env.DEV || !p.data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

const words = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

/** Minutes to read, at about 220 words a minute */
export function readingTime(post: Post): number {
  const count = post.data.sections.reduce((n, s) => {
    if (s._block === 'text') return n + words(s.body);
    if (s._block === 'quote') return n + words(s.quote);
    if (s._block === 'photo') return n + words(s.caption ?? '');
    return n;
  }, 0);
  return Math.max(1, Math.round(count / 220));
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Cut text at a word to about `max` characters */
export function clip(text: string, max = 155): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max + 3) return t;
  return `${t.slice(0, max).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '')}…`;
}

/** What search engines show under the title */
export const postDescription = (post: Post) => clip(post.data.description?.trim() || post.data.excerpt);

/** The CMS editor's HTML, with any first-level heading turned into a second-level one (the title is the h1) */
export const cleanHtml = (html: string) =>
  html.replace(/<(\/?)h1(\s[^>]*)?>/gi, '<$1h2$2>').replace(/<script[\s\S]*?<\/script>/gi, '');
