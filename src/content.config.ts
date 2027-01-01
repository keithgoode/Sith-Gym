import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const videoSchema = z
  .object({
    url: z.string().optional(),
    title: z.string().optional(),
    description: z.string().optional(),
    uploadDate: z.string().optional(),
    duration: z.string().optional(),
    caption: z.string().optional(),
  })
  .optional();

const code = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/code' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    codeLine: z.string(),
    summary: z.string(),
    practicePrompt: z.string().optional(),
    video: videoSchema,
  }),
});

const archetypes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/archetypes' }),
  schema: z.object({
    numeral: z.string(),
    name: z.string(),
    motto: z.string(),
    jewelTone: z.enum(['malachite', 'lapis', 'amethyst', 'ember', 'crimson', 'aurum']),
    process: z.string(),
    strength: z.string(),
    frictionPattern: z.string(),
    dailyPraxis: z.string(),
    recommendedPrinciples: z.array(z.string()).default([]),
    recommendedTrial: z.string().optional(),
  }),
});

const trials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/trials' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    duration: z.string(),
    difficulty: z.enum(['Foundational', 'Demanding', 'Crucible']),
    domain: z.enum(['Physical', 'Mental', 'Behavioral', 'Integrated']),
    principle: z.string(),
    summary: z.string(),
    rules: z.array(z.string()).default([]),
    completionStandard: z.string().optional(),
  }),
});

const apocryphon = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/apocryphon' }),
  schema: z.object({
    title: z.string(),
    format: z.enum(['Essay', 'Video', 'Reflection']),
    principle: z.string().optional(),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    publishedDate: z.coerce.date(),
    readingTime: z.string().optional(),
    ogImage: z.string().optional(),
    ogImageAlt: z.string().optional(),
    video: videoSchema,
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/pages' }),
  schema: z.object({
    title: z.string(),
    eyebrow: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { code, archetypes, trials, apocryphon, pages };
