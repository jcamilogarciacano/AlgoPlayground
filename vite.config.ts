import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Served from https://<user>.github.io/AlgoPlayground/ on GitHub Pages.
  base: process.env.GITHUB_PAGES ? '/AlgoPlayground/' : '/',
});
