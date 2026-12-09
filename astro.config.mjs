// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// GitHub Pages serves this repository at https://baoson1110.github.io/my_website/.
	// With a custom domain (or a repo named `<user>.github.io`), set `site` to it and remove `base`.
	site: 'https://baoson1110.github.io',
	base: '/my_website',
	integrations: [mdx(), sitemap()],
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Inter',
			cssVariable: '--font-sans',
			weights: ['400 700'],
			styles: ['normal'],
			// `vietnamese` keeps diacritics in the web font instead of falling back to a system font.
			subsets: ['latin', 'vietnamese'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Source Serif 4',
			cssVariable: '--font-serif',
			weights: ['400 700'],
			styles: ['normal', 'italic'],
			subsets: ['latin', 'vietnamese'],
			fallbacks: ['Georgia', 'serif'],
		},
	],
});
