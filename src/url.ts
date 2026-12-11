// The site is served from the domain root, but every internal link still goes through this
// helper so that setting `base` in astro.config.mjs keeps links working. Whether BASE_URL
// ends in a slash depends on config.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Turn a site-relative path such as `/notes` into a link that works under the base path. */
export function url(path: string): string {
	return `${base}${path}`;
}
