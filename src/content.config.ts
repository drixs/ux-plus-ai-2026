import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * One markdown file per speaker in src/content/speakers/.
 * Filenames like `1-jane-doe.md`: the leading number is a fallback sort key,
 * but `order` in frontmatter is authoritative.
 * Images live in src/content/speakers/_assets/<slug>/ and are referenced by
 * relative path so Astro optimizes them.
 * Underscore-prefixed files are kept but excluded from the site, e.g. sponsor
 * slots that are not talks.
 */
const speakers = defineCollection({
  loader: glob({ pattern: ["*.md", "!_*.md"], base: "./src/content/speakers" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      company: z.string().optional(),
      order: z.number(),
      talkTitle: z.string(),
      summary: z.string(),
      photo: image(),
      socials: z
        .array(z.object({ label: z.string(), url: z.string().url() }))
        .optional(),
      slides: z
        .array(z.object({ src: image(), caption: z.string().optional() }))
        .optional(),
      // Recorded live, transcribed later. Absent → "coming soon" empty state.
      transcript: z.string().optional(),
    }),
});

export const collections = { speakers };
