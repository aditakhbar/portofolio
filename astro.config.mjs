// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
	// TODO: ganti dengan domain asli kamu sebelum deploy (dipakai untuk sitemap/OG/canonical URL)
	site: 'https://portofolio-aditakhbar.vercel.app',
	adapter: vercel({
		includeFiles: ['node_modules/@oslojs/encoding/**/*'],
	}),
	vite: {
		plugins: [tailwindcss()],
		ssr: {
			noExternal: ['@oslojs/encoding'],
		},
	},
});
