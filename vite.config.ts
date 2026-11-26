import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// Vercel serves the `out` directory for this project, so the output folder stays `out`.
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'out', sourcemap: false, chunkSizeWarningLimit: 900 },
  server: { port: 3000 },
});
