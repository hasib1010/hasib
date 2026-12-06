import { z } from 'zod';

export const createPostSchema = z.object({
  title: z.string().min(1).max(255),
  slug: z.string().min(1).max(255).regex(/^[a-z0-9-]+$/),
  excerpt: z.string().min(1),
  contentMarkdown: z.string().min(1),
  coverImage: z.string().url().optional(),
  coverAlt: z.string().optional(),
  tags: z.array(z.string()).default([]),
  category: z.string().optional(),
  metaTitle: z.string().max(255).optional(),
  metaDescription: z.string().optional(),
  keywords: z.array(z.string()).default([]),
  faq: z.array(z.object({
    question: z.string(),
    answer: z.string()
  })).optional(),
  author: z.string().default('Hasibul Hasan'),
  publishedAt: z.string().datetime().optional(),
  status: z.enum(['draft', 'published']).default('draft')
});

export const updatePostSchema = createPostSchema.partial();

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
