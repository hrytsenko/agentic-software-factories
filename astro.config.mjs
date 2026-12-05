// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const repo = 'https://github.com/hrytsenko/agentic-software-factories';

// https://astro.build/config
export default defineConfig({
	site: 'https://hrytsenko.github.io',
	base: '/agentic-software-factories',
	integrations: [
		starlight({
			title: 'Agentic Software Factories',
			description: 'A lean guide for managers and staff engineers to adopting agentic software factories.',
			social: [{ icon: 'github', label: 'GitHub', href: repo }],
			customCss: ['./src/styles/custom.css'],
			sidebar: ['agentic-projects', 'agentic-pipelines', 'agentic-tasks', 'agentic-practices'],
		}),
	],
});
