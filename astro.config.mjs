// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    assets: 'static',
  },
  base: import.meta.env.DEV ? undefined : '/project-1422/',
  site: import.meta.env.DEV
    ? 'http://localhost:4321/'
    : 'https://20essentials.github.io/project-1422/',
  vite: {
    plugins: [tailwindcss()],
  },
});
