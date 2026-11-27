import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/Aura-Lab/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
  },
});
