import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// Production: absolute `/` base — nested routes (/services/ai-agents,
// /blog/<slug>) must load assets on direct visit/refresh on the custom
// domain root. Relative `./` broke asset URLs below the first path level.
// https://vitejs.dev/config/
export default defineConfig(() => ({
  base: '/',
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
}));
