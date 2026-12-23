import legacy from '@vitejs/plugin-legacy';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    // Adds a second copy of the code for the browser on an older Samsung phone.
    legacy({ targets: ['chrome >= 49', 'samsung >= 5'] })
  ],
  build: { outDir: 'docs', emptyOutDir: true, cssTarget: 'chrome61' }
});
