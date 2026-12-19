import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const common = {
  title: z.string(),
  date: z.coerce.date(),
  summary: z.string(),
  cover: z.string().optional(), // public/ 下的路径，如 /images/ph-cloud.svg
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
};

// 攻略类：静态图 + 文字清单
const spot = z.object({
  name: z.string(),
  note: z.string(),
  image: z.string().optional(),
  tag: z.string().optional(),
});

const make = (dir: string, extra: z.ZodRawShape = {}) =>
  defineCollection({
    loader: glob({ pattern: '**/*.md', base: `./src/content/${dir}` }),
    schema: z.object({ ...common, ...extra }),
  });

export const collections = {
  books: make('books', {
    author: z.string(),
    rating: z.number().min(1).max(5).optional(),
  }),
  citywalk: make('citywalk', {
    route: z.string().optional(),
    spots: z.array(spot).default([]),
  }),
  travel: make('travel', {
    destination: z.string().optional(),
    spots: z.array(spot).default([]),
  }),
  'career-notes': make('career-notes'),
  doing: make('doing', {
    kind: z.enum(['vlog', 'essay']).default('essay'),
    link: z.string().url().optional(), // Vlog：小红书外链
  }),
};
