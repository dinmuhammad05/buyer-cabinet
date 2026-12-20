import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' — ilova istalgan sub-path'da (GitHub Pages, Vercel) ishlaydi
export default defineConfig({
  plugins: [react()],
  base: './',
});
