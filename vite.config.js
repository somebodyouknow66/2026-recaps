import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-auto';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  plugins: [
    tailwindcss(),
		sveltekit({
			adapter: adapter(),
			compilerOptions: {
				runes: true
			}
			// Other SvelteKit or vite-plugin-svelte options go here
		})
	]
});
