// The site is served from a sub-path (`base` in astro.config.mjs), so every internal
// link must be prefixed with it. Whether BASE_URL ends in a slash depends on config.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Turn a site-relative path such as `/reading` into a link that works under the base path. */
export function url(path: string): string {
	return `${base}${path}`;
}
