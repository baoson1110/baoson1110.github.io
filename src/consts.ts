// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

import { PROFILE } from './data/profile';

export const SITE_TITLE = PROFILE.name;
export const SITE_DESCRIPTION = `Personal website of ${PROFILE.name}: profile, projects, portfolio, achievements and reading notes.`;

export const NAV_LINKS = [
	{ href: '/about', label: 'About' },
	{ href: '/projects', label: 'Projects' },
	{ href: '/portfolio', label: 'Portfolio' },
	{ href: '/achievements', label: 'Achievements' },
	{ href: '/reading', label: 'Reading' },
];
