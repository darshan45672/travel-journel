// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// Canonical URL — used for absolute links in Open Graph tags, the sitemap and RSS.
	site: 'https://travel.darshanbhandary.is-a.dev',
	integrations: [sitemap()],

	image: {
		// Photos live in the portfolio's Cloudflare R2 bucket; Astro downloads them at
		// build time and emits resized WebP variants so devices fetch only what they show.
		domains: ['pub-b03e76cfcc0c4f799cb61ba5ee8ee4bb.r2.dev'],
	},

	// Self-hosted fonts (downloaded at build) — no render-blocking third-party CSS,
	// and metric-matched fallbacks so text doesn't jump when the font arrives.
	fonts: [
		{
			name: 'Instrument Serif',
			cssVariable: '--font-instrument',
			provider: fontProviders.google(),
			weights: [400],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['Times New Roman', 'serif'],
		},
		{
			name: 'Inter',
			cssVariable: '--font-inter',
			provider: fontProviders.google(),
			weights: [400, 500, 600],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			name: 'JetBrains Mono',
			cssVariable: '--font-jetbrains',
			provider: fontProviders.google(),
			weights: [400, 500],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-monospace', 'monospace'],
		},
		{
			name: 'Caveat',
			cssVariable: '--font-caveat',
			provider: fontProviders.google(),
			weights: [500],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['cursive'],
		},
	],
});
