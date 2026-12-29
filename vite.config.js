import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Folds the built JS and CSS into index.html, so the site is one file that
// opens with a double-click and can be hosted anywhere without setup.
const singleFile = () => ({
  name: 'single-file',
  enforce: 'post',
  generateBundle(_, bundle) {
    const page = bundle['index.html'];
    for (const [name, file] of Object.entries(bundle)) {
      if (name.endsWith('.js')) {
        const code = file.code.replace(/<\/script/gi, '<\\/script');
        page.source = page.source
          .replace(/<script type="module"[^>]*src="[^"]*"[^>]*><\/script>/, '')
          .replace('</body>', () => `<script type="module">${code}</script>\n</body>`);
        delete bundle[name];
      } else if (name.endsWith('.css')) {
        page.source = page.source.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${file.source}</style>`);
        delete bundle[name];
      }
    }
  },
});

export default defineConfig({
  base: './',
  plugins: [react(), singleFile()],
  build: { assetsInlineLimit: 1e6, modulePreload: false },
});
