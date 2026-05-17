import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const writing = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    externalUrl: z.string().url().optional(),
    externalHost: z.string().optional(),
    featuredLink: z
      .object({
        title: z.string(),
        host: z.string(),
        href: z.string().url(),
        text: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { writing };
