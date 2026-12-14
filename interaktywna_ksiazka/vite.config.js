import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Poprawny base dla GitHub Pages (https://aruzo1.github.io/miller/)
  // z mozliwoscia nadpisania przez VITE_BASE_PATH w GitHub Actions.
  base: process.env.VITE_BASE_PATH || '/miller/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    strictPort: false,
  },
});
