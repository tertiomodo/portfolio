import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()).min(1),
      /** Cover image for cards. Without it the card shows `coverText`. */
      cover: image().optional(),
      /** Crop focus for the 16:10 preview: `center`, `top`, `left top`, `attention`… */
      coverPosition: z.string().default("center"),
      /** Short text drawn on the card cover when there is no image, e.g. a formula. */
      coverText: z.string().optional(),
      coverStyle: z.enum(["math", "text"]).default("text"),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One line for the home page card. */
      summary: z.string(),
      /** Two or three sentences for the /projects card. */
      description: z.string(),
      cover: image(),
      /** Crop focus for the 16:10 preview: `center`, `top`, `left top`, `attention`… */
      coverPosition: z.string().default("center"),
      highlights: z.array(z.string()).default([]),
      stack: z.array(z.string()).default([]),
      links: z
        .object({
          demo: z.url().optional(),
          repo: z.url().optional(),
          trespiral: z.url().optional(),
        })
        .default({}),
      featured: z.boolean().default(false),
      /** Lower comes first. */
      order: z.number().default(100),
      relatedPosts: z.array(reference("blog")).default([]),
      /** `false` hides the case study page while keeping the Markdown body in the file. */
      caseStudy: z.boolean().default(true),
    }),
});

export const collections = { blog, projects };
