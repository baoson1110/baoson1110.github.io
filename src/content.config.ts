import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Personal / side projects: short cards that link out. One YAML file, one entry per project.
const projects = defineCollection({
	loader: file('./src/content/projects.yaml'),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		year: z.number(),
		status: z.enum(['active', 'completed', 'archived']),
		tech: z.array(z.string()).default([]),
		repo: z.string().url().optional(),
		demo: z.string().url().optional(),
		// Featured projects are shown on the home page.
		featured: z.boolean().default(false),
	}),
});

// Portfolio: selected work written up as case studies. One Markdown file per case study.
const portfolio = defineCollection({
	loader: glob({ base: './src/content/portfolio', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		// Used for ordering (newest first).
		date: z.coerce.date(),
		// Free text shown to the reader, e.g. "2024 — 2025".
		period: z.string().optional(),
		role: z.string().optional(),
		tags: z.array(z.string()).default([]),
		link: z.string().url().optional(),
	}),
});

// Work achievements: awards, milestones, certifications, talks. One YAML file, one entry each.
const achievements = defineCollection({
	loader: file('./src/content/achievements.yaml'),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		category: z.enum(['award', 'milestone', 'certification', 'talk', 'other']),
		organization: z.string().optional(),
		description: z.string().optional(),
		link: z.string().url().optional(),
	}),
});

// Reading: your own blog posts and summaries of books / articles. One Markdown file per post.
const reading = defineCollection({
	loader: glob({ base: './src/content/reading', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		type: z.enum(['blog', 'summary']),
		// For summaries: the book or article being summarised.
		source: z
			.object({
				title: z.string(),
				author: z.string().optional(),
				url: z.string().url().optional(),
			})
			.optional(),
		tags: z.array(z.string()).default([]),
	}),
});

export const collections = { projects, portfolio, achievements, reading };
