import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

const isGithub = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: isGithub
    ? 'https://dittunsa.github.io'
    : 'https://ditt.unsa.edu.pe',

  base: isGithub ? '/ditt_web/' : '/',

  integrations: [react()],
  devToolbar: { enabled: false },

  vite: {
    plugins: [tailwindcss()]
  }
});