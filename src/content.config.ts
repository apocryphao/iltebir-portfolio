import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const figure = (image: any) => z.object({ src: image(), alt: z.string().min(8), caption: z.string(), wide: z.boolean().optional() });

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      status: z.string(),
      statusKind: z.enum(['ok', 'wip', 'sim']),
      order: z.number(),
      tile: z.enum(['large', 'medium', 'slim']),
      hero: image(),
      heroAlt: z.string().min(8),
      video: z.string().optional(),
      poster: image().optional(),
      timelapse: z.object({ title: z.string().default('Build timelapse'), src: z.string(), preview: z.string(), poster: image(), alt: z.string().min(20), caption: z.string(), launches: z.array(z.object({ src: z.string(), poster: image(), alt: z.string().min(20), caption: z.string(), label: z.string(), aspect: z.number().positive() })).default([]) }).optional(),
      hoverPhoto: z.object({ src: image(), label: z.string() }).optional(),
      clip: z.object({ src: z.string(), poster: image(), alt: z.string().min(20), caption: z.string() }).optional(),
      role: z.string(),
      dates: z.string(),
      team: z.string().optional(),
      tools: z.array(z.string()),
      links: z.array(z.object({ label: z.string(), href: z.string().regex(/^(https:\/\/|\/)/) })).default([]),
      progression: z.array(figure(image)).default([]),
      data: z.array(figure(image)).default([]),
      gallery: z.array(figure(image)).default([]),
      walkthrough: z.object({ title: z.string().default('How it works'), intro: z.string().optional(), steps: z.array(z.object({ title: z.string(), text: z.string().min(60), images: z.array(figure(image)).default([]) })).min(2), more: z.object({ label: z.string(), href: z.string().regex(/^https:\/\//) }).optional() }).optional(),
      cad: z.object({ title: z.string().default('CAD progression'), steps: z.array(figure(image)).min(2), rendersTitle: z.string().default('Final renders'), renders: z.array(figure(image)).default([]), after: figure(image).optional() }).optional(),
    }),
});

export const collections = { projects };
