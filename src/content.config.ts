import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const categories = [
  'Data Engineering',
  'Business Intelligence',
  'Cloud',
  'Automation',
  'Data Governance',
  'Project Leadership',
] as const;

// One file per case per language: src/content/cases/<pt|en>/<slug>.md (same slug in both languages).
const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    kind: z.enum(['corporate', 'lab']),
    categories: z.array(z.enum(categories)).min(1),
    stack: z.array(z.string()).min(1),
    role: z.string(),
    context: z.string(),
    period: z.string(),
    diagram: z.object({
      title: z.string(),
      stages: z.array(
        z.object({ label: z.string(), items: z.array(z.string()), planned: z.boolean().optional() }),
      ),
    }),
    demo: z.enum(['dre']).optional(),
  }),
});

export const collections = { cases };
