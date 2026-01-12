// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
	// Required so dynamic routes can be rendered at request time
	// (localStorage-backed notes cannot be enumerated at build time).
	output: 'server',
	adapter: node({ mode: 'standalone' }),
	experimental: {
		session: true,
	},
	server: {
		host: '0.0.0.0',
		allowedHosts: ['.kavia.ai'],
		port: 3000,
		headers: {
			'Access-Control-Allow-Origin': '*',
		},
	},
});
