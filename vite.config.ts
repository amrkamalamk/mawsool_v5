
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // This is the key fix: it tells Vite to include files from your root in the build
  publicDir: './', 
  define: {
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY),
  },
  build: {
    outDir: 'dist',
    // Ensure the image and manifest are not ignored
    assetsInlineLimit: 0 
  }
});
