// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.string(),
    date: z.coerce.date(),
    readTime: z.string(),
    image: z.string(),
    draft: z.boolean().default(false),
    author: z.string().optional(),
  }),
});

export const collections = { blog };
