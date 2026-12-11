// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

import { PROFILE } from './data/profile';

export const SITE_TITLE = PROFILE.name;
export const SITE_DESCRIPTION = `Personal website of ${PROFILE.name}: profile, projects, achievements and notes on what I read.`;

export const NAV_LINKS = [
	{ href: '/projects', label: 'Projects' },
	{ href: '/notes', label: 'Blog' },
	{ href: '/notes/books', label: 'Books' },
	{ href: '/achievements', label: 'Achievements' },
	{ href: '/about', label: 'About' },
];
