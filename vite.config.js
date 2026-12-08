import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // The folder the site is served from. "/" for a normal domain; the GitHub
  // Pages workflow sets VITE_BASE to "/<repository name>/".
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
});
