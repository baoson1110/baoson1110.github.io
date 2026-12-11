import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Projects, both from work and personal. One Markdown file per project.
// A file with a body gets its own case-study page; a file with only frontmatter stays a card.
const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		kind: z.enum(['work', 'personal']),
		// Used for ordering (newest first). Projects without a year come last.
		year: z.number().optional(),
		role: z.string().optional(),
		status: z.enum(['active', 'completed', 'archived']).optional(),
		tags: z.array(z.string()).default([]),
		repo: z.string().url().optional(),
		demo: z.string().url().optional(),
		// Any other links, each with its own label (a leaderboard, a paper, a write-up).
		links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
		// Featured projects are shown on the home page.
		featured: z.boolean().default(false),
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

// Books: one folder per book. `index.md` describes the book; its id is the folder name.
const books = defineCollection({
	loader: glob({ base: './src/content/books', pattern: '*/index.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		author: z.string(),
		description: z.string(),
		status: z.enum(['reading', 'finished']),
		// Used for ordering (newest first). Books without a date come last, by title.
		started: z.coerce.date().optional(),
		url: z.string().url().optional(),
	}),
});

// Chapter summaries: every other Markdown file in a book's folder. Id is `<book>/<file>`.
const chapters = defineCollection({
	loader: glob({
		base: './src/content/books',
		pattern: ['*/*.{md,mdx}', '!*/index.{md,mdx}'],
	}),
	schema: z.object({
		title: z.string(),
		// Chapter number: used for ordering and shown to the reader.
		chapter: z.number(),
		// File name of a standalone HTML chapter in `public/notes/books/<book>/`.
		// When set, the chapter links to that file and the Markdown body is not used.
		html: z.string().optional(),
	}),
});

// Big-picture maps: the diagram section of a chapter summary, in `<book>/maps/<file>.md`
// with the same file name as its chapter. Each one gets its own wide page.
const maps = defineCollection({
	loader: glob({ base: './src/content/books', pattern: '*/maps/*.md' }),
	schema: z.object({
		chapter: z.number(),
	}),
});

// Topics: a series of notes on one subject, with its own hub page. One Markdown file per
// topic; its id is the file name. The body is the hub's introduction.
const topics = defineCollection({
	loader: glob({ base: './src/content/topics', pattern: '*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
	}),
});

// Notes outside of books: summaries of single articles, and your own posts.
const notes = defineCollection({
	loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		// article: summary of something you read. post: your own writing.
		type: z.enum(['article', 'post']),
		// For article summaries: what is being summarised.
		source: z
			.object({
				title: z.string(),
				author: z.string().optional(),
				url: z.string().url().optional(),
			})
			.optional(),
		tags: z.array(z.string()).default([]),
		// The topic this note belongs to: the file name of a topic in `src/content/topics/`.
		topic: z.string().optional(),
		// Other notes to read with this one, by file name. The link is shown on both notes.
		related: z.array(z.string()).default([]),
	}),
});

// Favourite quotes: one YAML file, one entry each. The home page shows one at random.
const quotes = defineCollection({
	loader: file('./src/content/quotes.yaml'),
	schema: z.object({
		// The quote in English.
		text: z.string(),
		// The quote in its own language, shown above the English, and that language's code.
		original: z.string().optional(),
		lang: z.string().optional(),
		author: z.string().optional(),
		// The work the quote comes from.
		source: z.string().optional(),
	}),
});

export const collections = { projects, achievements, books, chapters, maps, topics, notes, quotes };
