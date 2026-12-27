import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const hasOptionalMusic = fs.existsSync(
  path.resolve(__dirname, 'public', 'music.mp3'),
);

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  define: {
    __HAS_OPTIONAL_MUSIC__: JSON.stringify(hasOptionalMusic),
  },
});
