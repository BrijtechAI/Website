import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// Production: absolute `/` base so nested routes (/services/ai-agents,
// /blog/<slug>) load assets on direct visit or refresh on the custom
// domain root.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const verification = env.VITE_GOOGLE_SITE_VERIFICATION;
  return {
    base: '/',
    plugins: [
      react(),
      {
        name: 'brijtech-search-console-verification',
        transformIndexHtml(html: string) {
          if (!verification) return html;
          return html.replace(
            '</head>',
            `    <meta name="google-site-verification" content="${verification}" />\n  </head>`,
          );
        },
      },
    ],
    resolve: { alias: { '@': path.resolve(__dirname, './src') } },
    optimizeDeps: { exclude: ['lucide-react'] },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/three')) return 'three';
            if (id.includes('node_modules/framer-motion')) return 'motion';
            if (
              id.includes('node_modules/react') ||
              id.includes('node_modules/react-dom') ||
              id.includes('node_modules/react-router')
            ) {
              return 'vendor';
            }
            return undefined;
          },
        },
      },
    },
  };
});
