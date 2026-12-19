import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configured for root GitHub Pages (nawazkotwalkar.github.io).
// If deploying to a project subpath (e.g. /portfolio/), set base: '/portfolio/'.
export default defineConfig({
  plugins: [react()],
  base: './',
});
