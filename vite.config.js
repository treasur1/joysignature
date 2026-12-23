import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  base: './',
  plugins: [
    // Copies static script.js and assets/ into dist/ for Vite preview/build output.
    {
      name: 'copy-static-html-site-assets',
      apply: 'build',
      closeBundle(error) {
        if (error) return;
        const distDir = path.resolve(__dirname, 'dist');
        const staticScript = path.resolve(__dirname, 'script.js');
        const staticAssets = path.resolve(__dirname, 'assets');

        if (fs.existsSync(distDir) && fs.existsSync(staticScript)) {
          fs.cpSync(staticScript, path.resolve(distDir, 'script.js'), {force: true});
        }
        if (fs.existsSync(distDir) && fs.existsSync(staticAssets)) {
          fs.cpSync(staticAssets, path.resolve(distDir, 'assets'), {
            recursive: true,
            force: true,
          });
        }
      },
    },
  ],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
