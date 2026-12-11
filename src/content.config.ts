import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    subtitle: z.string(),
    priority: z.number().int().min(1),
    role: z.string(),
    timeframe: z.string(),
    stack: z.array(z.string()),
    keyMetrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
        note: z.string().optional(),
      })
    ),
    collaborationNote: z.string().optional(),
    repoVerificationNote: z.string().optional(),
  }),
});

export const collections = { projects };
