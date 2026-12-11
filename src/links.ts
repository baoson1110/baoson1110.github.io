// The one place that decides where a project, a chapter, a note or a topic links to.
// Lists, prev/next links and getStaticPaths all use these, so a link can never
// point at a page that was not generated.

import { type CollectionEntry, getCollection, getEntry } from 'astro:content';
import { url } from './url';

type Project = CollectionEntry<'projects'>;
type Chapter = CollectionEntry<'chapters'>;
type Book = CollectionEntry<'books'>;
type Note = CollectionEntry<'notes'>;
type Topic = CollectionEntry<'topics'>;

/** A project gets its own page only when its Markdown file has a body. */
export function hasCaseStudy(project: Project): boolean {
	return Boolean(project.body?.trim());
}

/** Link to a project's case study, or `undefined` for a card-only project. */
export function projectHref(project: Project): string | undefined {
	return hasCaseStudy(project) ? url(`/projects/${project.id}/`) : undefined;
}

/** Chapter ids are `<book>/<file>`: split them into the two URL segments. */
export function chapterParams(chapter: Chapter): { book: string; chapter: string } {
	const [book, file] = chapter.id.split('/');
	return { book, chapter: file };
}

/** A chapter with `html` set is a standalone file in `public/`, not a rendered page. */
export function isHtmlChapter(chapter: Chapter): boolean {
	return Boolean(chapter.data.html);
}

export function chapterHref(chapter: Chapter): string {
	const { book, chapter: file } = chapterParams(chapter);
	return url(`/notes/books/${book}/${chapter.data.html ?? `${file}/`}`);
}

/** All chapters of one book, in chapter-number order. */
export async function getChaptersOf(bookId: string): Promise<Chapter[]> {
	const chapters = await getCollection('chapters', (c) => chapterParams(c).book === bookId);
	return chapters.sort((a, b) => a.data.chapter - b.data.chapter);
}

/** The big-picture map of a chapter: `<book>/maps/<file>.md`, when that file exists. */
export function getMapOf(chapter: Chapter) {
	const { book, chapter: file } = chapterParams(chapter);
	return getEntry('maps', `${book}/maps/${file}`);
}

export function mapHref(chapter: Chapter): string {
	const { book, chapter: file } = chapterParams(chapter);
	return url(`/notes/books/${book}/${file}/map/`);
}

/** Newest first by `started`; books without a date come last, by title. */
export function byStartedDesc(a: Book, b: Book): number {
	const [x, y] = [a.data.started?.valueOf(), b.data.started?.valueOf()];
	if (x !== undefined && y !== undefined) return y - x;
	if (x === undefined && y === undefined) return a.data.title.localeCompare(b.data.title);
	return x === undefined ? 1 : -1;
}

export function noteHref(note: Note): string {
	return url(`/notes/${note.id}/`);
}

export function topicHref(topic: Topic): string {
	return url(`/notes/topics/${topic.id}/`);
}

/**
 * All notes, once every `topic` and `related` name is checked against the files that exist.
 * Pages read notes through this, so a typo stops the build and names the file to fix.
 */
export async function getNotes(): Promise<Note[]> {
	const notes = await getCollection('notes');
	const topicIds = new Set((await getCollection('topics')).map((topic) => topic.id));
	const noteIds = new Set(notes.map((note) => note.id));
	for (const note of notes) {
		const { topic, related } = note.data;
		if (topic && !topicIds.has(topic)) {
			throw new Error(
				`Note "${note.id}" has topic "${topic}": add src/content/topics/${topic}.md or fix the name`,
			);
		}
		for (const id of related) {
			if (!noteIds.has(id)) {
				throw new Error(
					`Note "${note.id}" lists "${id}" in related, but there is no src/content/notes/${id}.md`,
				);
			}
		}
	}
	return notes;
}

/** Newest first by `pubDate`, then by title. */
export function byDateDesc(a: Note, b: Note): number {
	return (
		b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.data.title.localeCompare(b.data.title)
	);
}

/** The notes of one topic, newest first. */
export async function getNotesOf(topicId: string): Promise<Note[]> {
	return (await getNotes()).filter((note) => note.data.topic === topicId).sort(byDateDesc);
}

/** Every topic with its notes: topics with the most notes first, then by title. */
export async function getTopicsWithNotes(): Promise<{ topic: Topic; notes: Note[] }[]> {
	const topics = await getCollection('topics');
	const groups = await Promise.all(
		topics.map(async (topic) => ({ topic, notes: await getNotesOf(topic.id) })),
	);
	return groups.sort(
		(a, b) => b.notes.length - a.notes.length || a.topic.data.title.localeCompare(b.topic.data.title),
	);
}

/**
 * Notes joined to this one by `related`, whichever of the two lists the other:
 * first the ones this note lists, in its order, then the ones that list this note.
 */
export async function getRelatedOf(note: Note): Promise<Note[]> {
	const notes = await getNotes();
	const listed = note.data.related
		.filter((id) => id !== note.id)
		.map((id) => notes.find((other) => other.id === id) as Note);
	const listing = notes.filter(
		(other) =>
			other.id !== note.id &&
			other.data.related.includes(note.id) &&
			!note.data.related.includes(other.id),
	);
	return [...listed, ...listing];
}

/** A tag in a URL: lower case, words joined by hyphens ("A/B Testing" → "a-b-testing"). */
export function tagSlug(tag: string): string {
	return tag
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export function tagHref(tag: string): string {
	return url(`/notes/tags/${tagSlug(tag)}/`);
}

export interface Tag {
	label: string;
	slug: string;
	notes: Note[];
	projects: Project[];
}

export function tagSize(tag: Tag): number {
	return tag.notes.length + tag.projects.length;
}

/**
 * Every tag of the notes and projects, the most used first. Notes are listed newest first.
 * Two spellings of one tag ("A/B testing", "A/B Testing") stop the build and name both files.
 */
export async function getTags(): Promise<Tag[]> {
	const tags = new Map<string, Tag & { file: string }>();
	const tagFor = (label: string, file: string) => {
		const slug = tagSlug(label);
		const tag = tags.get(slug) ?? { label, slug, notes: [], projects: [], file };
		if (tag.label !== label) {
			throw new Error(
				`Tag "${label}" in ${file} is written "${tag.label}" in ${tag.file}: use one spelling`,
			);
		}
		tags.set(slug, tag);
		return tag;
	};
	for (const note of (await getNotes()).sort(byDateDesc)) {
		for (const label of note.data.tags) tagFor(label, note.filePath ?? note.id).notes.push(note);
	}
	// Projects in the order of the projects page: newest year first.
	const projects = (await getCollection('projects')).sort(
		(a, b) => (b.data.year ?? 0) - (a.data.year ?? 0),
	);
	for (const project of projects) {
		for (const label of project.data.tags) {
			tagFor(label, project.filePath ?? project.id).projects.push(project);
		}
	}
	return [...tags.values()]
		.map(({ file, ...tag }) => tag)
		.sort((a, b) => tagSize(b) - tagSize(a) || a.label.localeCompare(b.label));
}
