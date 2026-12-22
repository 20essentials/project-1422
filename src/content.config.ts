import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pages = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/pages' }),
  schema: z.strictObject({
    title: z.string(),
    hero: z.strictObject({
      titleHtml: z.string(),
      descriptionHtml: z.string(),
    }),
    manifesto: z.strictObject({
      html: z.string(),
      amount: z.number(),
    }),
    agency: z.strictObject({
      title: z.string(),
      bodyHtml: z.string(),
      amount: z.number(),
    }),
    solution: z.strictObject({
      title: z.string(),
      bodyHtml: z.string(),
      amount: z.number(),
    }),
    expertise: z.strictObject({
      marqueeHtml: z.string(),
      amount: z.number(),
      categories: z.array(
        z.strictObject({
          title: z.string(),
          items: z.array(z.string()),
        }),
      ),
    }),
    team: z.strictObject({
      titleHtml: z.string(),
      bodyHtml: z.string(),
      amount: z.number(),
    }),
    teamRows: z.array(
      z.strictObject({
        duration: z.number(),
        reverse: z.boolean(),
        members: z.array(
          z.strictObject({
            name: z.string(),
            filled: z.boolean(),
            role: z.string(),
            linkedin: z.url(),
          }),
        ),
      }),
    ),
    contacts: z.strictObject({
      eyebrow: z.string(),
      email: z.string(),
      href: z.string(),
      amount: z.number(),
    }),
  }),
});

const chrome = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/chrome' }),
  schema: z.strictObject({
    htmlLang: z.literal('it'),
    header: z.strictObject({
      logoHref: z.string(),
      contact: z.strictObject({
        label: z.string(),
        href: z.string(),
      }),
      menu: z.array(
        z.strictObject({
          label: z.string(),
          href: z.string(),
        }),
      ),
      closeLabel: z.string(),
    }),
    loader: z.strictObject({
      brand: z.string(),
      percent: z.string(),
    }),
    footer: z.strictObject({
      copyright: z.string(),
    }),
  }),
});

export const collections = { pages, chrome };
