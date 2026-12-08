import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { createReviewCapturePlugin } from './scripts/review-capture-plugin.mjs';

// Build with relative asset paths so the output works both offline (file://)
// and under a GitHub Pages project subpath (https://<user>.github.io/<repo>/).
export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
  server:{watch:{ignored:['**/.local-review-recordings/**','**/docs/reviews/**']}},
  plugins: command==='serve'?[createReviewCapturePlugin({directory:fileURLToPath(new URL('./.local-review-recordings/',import.meta.url)),label:'after'})]:[],
}));
