import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config
export default defineConfig({
    plugins: [react()],
  root: path.resolve(__dirname, 'src/renderer'), // your renderer source folder
  build: {
    outDir: path.resolve(__dirname, 'src/renderer-build'),
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, 'src/renderer/index.html'),
    },
}
});
