// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
// export default defineConfig({
//   site: 'https://dittunsa.github.io',
//   base: '/ditt_web/',
//   integrations: [react()],
//   devToolbar: {
//   enabled: false
// },

//   vite: {
//     plugins: [tailwindcss()]
//   }
// });

export default defineConfig({
  site: 'https://ditt.unsa.edu.pe',
  base: '/', 
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()]
  }
});