import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { toc } from '@mdsvex/plugin-toc';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { enhancedImages } from '@sveltejs/enhanced-img';

const filename = fileURLToPath(import.meta.url);
const base_dir = dirname(filename);
const path_to_layout = join(base_dir, './src/lib/components/markdown/layout.svelte');

export default defineConfig({
	plugins: [
		enhancedImages(),
		mdsvex({
			extensions: ['.svx', '.md'],
			heading_ids: true,
			plugins: [
				toc({
					min_depth: 1
				})
			],
			// plugin component overrides (e.g. `toc` for ::toc), template exports only replace elements
			components: join(base_dir, './src/lib/components/markdown/components/index.ts'),
			templates: {
				default: path_to_layout
			}
		}),
		sveltekit({
			// Consult https://svelte.dev/docs/kit/integrations
			// for more information about preprocessors
			preprocess: [vitePreprocess()],
			extensions: ['.svelte', '.svx', '.md'],
			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter()
		})
	]
});
