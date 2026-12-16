import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({
  label: z.string(),
  href: z.string(),
});

// One Markdown file per service; the file name becomes the page address /sluzby/<file-name>/.
const sluzby = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/sluzby' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string(),
    price: z.string(),
    // Line icon and pastel card colour, see src/components/Icon.astro and --tint-* in global.css.
    icon: z.enum(['laptop', 'house', 'people', 'flask', 'palette', 'bulb']),
    tint: z.enum(['blue', 'pink', 'yellow', 'mint', 'lilac', 'peach']),
    featured: z.boolean().default(false),
    place: z.string().optional(),
    audience: z.string().optional(),
    primary: link,
    secondary: link.optional(),
  }),
});

// One Markdown file per question; the body is the answer.
const dotazy = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/dotazy' }),
  schema: z.object({
    question: z.string(),
    order: z.number(),
  }),
});

export const collections = { sluzby, dotazy };
