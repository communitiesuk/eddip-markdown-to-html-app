// @ts-nocheck
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, loadEnv } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from .env file
const env = loadEnv('', process.cwd(), '');

// Component library configuration
const useLocalSrc = !!process.env.LIB_SRC;
const componentLibPath = env.LIB_SRC_PATH?.trim();

// Validate and compute paths only if we have a valid componentLibPath
const isValidLibPath = componentLibPath && componentLibPath.includes('src/lib');
const shouldUseLocalSrc = useLocalSrc && isValidLibPath;

const libConfig = shouldUseLocalSrc
	? {
			src: componentLibPath,
			root: componentLibPath.replace('/src/lib', ''),
			assets: componentLibPath + '/assets',
			distAssets: componentLibPath.replace('/src/lib', '') + '/dist/assets'
		}
	: {
			src: '',
			root: '',
			assets: '',
			distAssets: ''
		};

// Logging
console.log(`Using ${shouldUseLocalSrc ? 'local source' : 'npm package'} for component library`);
if (useLocalSrc) {
	if (!componentLibPath) {
		console.log(
			`⚠️ LIB_SRC environment variable set but LIB_SRC_PATH is missing - add it to .env file`
		);
	} else if (!isValidLibPath) {
		console.log(`⚠️ LIB_SRC_PATH should include 'src/lib' - current path: ${componentLibPath}`);
	} else {
		console.log(`✅ Using local source: ${libConfig.src}`);
		console.log(`   Assets: ${libConfig.assets}`);
		console.log(`   Dist assets: ${libConfig.distAssets}`);
	}
}

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],
	// Alias to local component library if using local src
	resolve: {
		alias: shouldUseLocalSrc
			? {
					'@communitiesuk/svelte-component-library': libConfig.src
				}
			: {}
	},
	// Server configuration - allow linked component library assets
	server: {
		fs: {
			allow: [libConfig.assets, libConfig.distAssets].filter(Boolean)
		},
		...(shouldUseLocalSrc
			? {
					watch: {
						include: [libConfig.src + '/**']
					}
				}
			: {})
	},
	ssr: {
		noExternal: ['svelte-maplibre']
	},
	optimizeDeps: {
		entries: [libConfig.src],
		include: ['choices.js'],
		esbuildOptions: {
			target: 'esnext'
		},
		exclude: ['@communitiesuk/svelte-component-library']
	},
	build: {
		target: 'esnext',
		commonjsOptions: {
			include: [/node_modules/, ...(shouldUseLocalSrc ? [/oflog_svelte_component_library/] : [])]
		}
	},
	test: {
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'client',
					environment: 'browser',
					browser: {
						enabled: true,
						provider: 'playwright',
						instances: [{ browser: 'chromium' }]
					},
					include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
					exclude: ['src/lib/server/**'],
					setupFiles: ['./vitest-setup-client.ts']
				}
			},
			{
				extends: './vite.config.ts',
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
