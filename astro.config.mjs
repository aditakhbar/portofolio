// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	// TODO: ganti dengan domain asli kamu sebelum deploy (dipakai untuk sitemap/OG/canonical URL)
	site: 'https://namamu.dev',
	vite: {
		plugins: [tailwindcss()],
	},
});
