// Journal content: one folder per trip.
//   src/content/journeys/<trip>/index.md    → the trip (overview + metadata)
//   src/content/journeys/<trip>/day-01.md   → each day's diary entry
// Swap these loaders for an API loader later (e.g. the dashboard) — pages only
// read through src/data/journeys.ts.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const photo = z.object({
	src: z.string(),
	alt: z.string(),
	caption: z.string().optional(),
});

const trips = defineCollection({
	loader: glob({
		base: './src/content/journeys',
		pattern: '*/index.md',
		generateId: ({ entry }) => entry.split('/')[0],
	}),
	schema: z.object({
		title: z.string(),
		/** Three-letter code shown on the boarding pass. */
		code: z.string().length(3),
		place: z.string(),
		country: z.string(),
		lat: z.number(),
		lon: z.number(),
		start: z.coerce.date().optional(),
		end: z.coerce.date().optional(),
		kind: z.string(),
		excerpt: z.string(),
		cover: photo,
		/** Side of the home-page map pin its label sits on. */
		labelSide: z.enum(['left', 'right', 'top']).default('right'),
		/** Lower comes first on the home page. */
		order: z.number().default(99),
		draft: z.boolean().default(false),
	}),
});

const days = defineCollection({
	loader: glob({
		base: './src/content/journeys',
		pattern: '*/day-*.md',
		generateId: ({ entry }) => entry.replace(/\.md$/, ''),
	}),
	schema: z.object({
		day: z.number().int().positive(),
		title: z.string(),
		date: z.coerce.date().optional(),
		place: z.string(),
		lat: z.number(),
		lon: z.number(),
		summary: z.string(),
		cover: photo,
		/** Short "field notes" shown beside the entry. */
		notes: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
		highlights: z.array(z.string()).default([]),
	}),
});

export const collections = { trips, days };
