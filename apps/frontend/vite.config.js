import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { loadProxyEnv } from './env.ts';

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': `http://127.0.0.1:${loadProxyEnv(mode).PORT}`,
    },
  },
  test: {
    environment: 'jsdom',
  },
}));
