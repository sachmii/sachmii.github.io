// Defines the "shape" of every content file. If a Markdown file is missing a
// required field or has a typo in a date, `npm run build` stops and tells you
// which file and which field, instead of silently rendering a broken page.
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Reminders shown only in `npm run dev`. The repository is public, so `todo`
// and `draft` hide text on the website but NOT on GitHub: keep anything
// internal in INTERNAL-NOTES.local.md instead. Example: todo: ["Add alt text"]
const todo = z.array(z.string()).default([]);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(), // one or two sentences for the card
      context: z.string(), // e.g. "Interdisciplinary project, TUM AVS Lab"
      period: z.string(), // free text, e.g. "Aug 2026 – present"
      status: z.enum(['ongoing', 'completed']),
      kind: z.enum(['research', 'engineering']),
      order: z.number(), // lower = earlier on the page
      tools: z.array(z.string()).default([]),
      cover: image().optional(), // image in src/assets/, gets optimised
      coverAlt: z.string().optional(),
      // Drawn fallback when there is no cleared cover image: 'pipeline', 'audio' or 'access'.
      illustration: z.enum(['pipeline', 'audio', 'access']).optional(),
      links: z
        .array(z.object({ label: z.string(), url: z.string().url() }))
        .default([]),
      draft: z.boolean().default(false), // true = hidden on the live site
      todo,
    }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    todo,
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.string(), // write your own name exactly as in site.config
    venue: z.string(), // e.g. "arXiv preprint" or "IV 2028"
    year: z.number(),
    links: z
      .array(z.object({ label: z.string(), url: z.string().url() }))
      .default([]),
    // The whole Publications section stays hidden until at least one entry
    // has draft: false.
    draft: z.boolean().default(true),
  }),
});

const now = defineCollection({
  loader: glob({ pattern: 'now.md', base: './src/content/now' }),
  schema: z.object({ updated: z.coerce.date(), todo }),
});

// Experience, education and teaching live in one YAML list.
const timeline = defineCollection({
  loader: file('src/data/timeline.yaml'),
  schema: z.object({
    kind: z.enum(['work', 'education', 'teaching']),
    title: z.string(),
    org: z.string(),
    place: z.string().optional(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(), // omit while ongoing
    // Use the expected date and set expected: true (e.g. graduation).
    expected: z.boolean().default(false),
    points: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    todo,
  }),
});

export const collections = { projects, news, publications, now, timeline };
