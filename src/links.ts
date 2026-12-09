// The one place that decides where a project or a chapter links to.
// Lists, prev/next links and getStaticPaths all use these, so a link can never
// point at a page that was not generated.

import { type CollectionEntry, getCollection, getEntry } from 'astro:content';
import { url } from './url';

type Project = CollectionEntry<'projects'>;
type Chapter = CollectionEntry<'chapters'>;
type Book = CollectionEntry<'books'>;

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
