import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    order: z.number(),
    title: z.string(),
    description: z.string(),
    url: z.string().url(),
    tags: z.array(z.string()),
    briefNumber: z.number().optional(),
    accent: z.string().optional(),
    hidden: z.boolean().optional(), // true = kept in repo, not shown on the site
  }),
});

export const collections = { projects };
