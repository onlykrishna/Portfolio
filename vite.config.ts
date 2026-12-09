import { createServer, defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs/promises'
import path from 'path'

function prerenderPortfolioSnapshot(): Plugin {
  return {
    name: 'prerender-portfolio-snapshot',
    apply: 'build',
    async closeBundle() {
      const viteServer = await createServer({
        server: { middlewareMode: true },
        appType: 'custom',
        logLevel: 'silent',
      });

      try {
        const mod = await viteServer.ssrLoadModule('/src/utils/staticSnapshot.ts');
        const staticHtml: string = mod.generateStaticRootHtml();
        const llmsTxt: string = mod.generateLlmsTxt();

        const distIndexPath = path.resolve(__dirname, 'dist/index.html');
        const rawHtml = await fs.readFile(distIndexPath, 'utf-8');
        const updatedHtml = rawHtml.replace(
          '<div id="root"></div>',
          `<div id="root">${staticHtml}</div>`
        );
        await fs.writeFile(distIndexPath, updatedHtml, 'utf-8');

        await fs.writeFile(path.resolve(__dirname, 'dist/llms.txt'), llmsTxt, 'utf-8');
        await fs.writeFile(path.resolve(__dirname, 'public/llms.txt'), llmsTxt, 'utf-8');
      } finally {
        await viteServer.close();
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), prerenderPortfolioSnapshot()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'motion-vendor': ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
})
