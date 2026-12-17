// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Plain HTML/CSS in dist/, no server needed (Astro's default, stated explicitly).
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
