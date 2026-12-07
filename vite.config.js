import { defineConfig } from 'vite';

// Build with relative asset paths so the output works both offline (file://)
// and under a GitHub Pages project subpath (https://<user>.github.io/<repo>/).
export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
}));
