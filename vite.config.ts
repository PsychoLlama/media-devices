import { defineConfig } from 'vite';
import { dts } from 'rolldown-plugin-dts';

export default defineConfig({
  plugins: [dts()],
  // Vite strips TypeScript from every `.ts` module, including the `.d.ts`
  // files rolldown-plugin-dts bundles, which leaves them empty.
  oxc: { exclude: [/\.d\.ts$/] },
  build: {
    lib: {
      entry: { 'media-devices': './src/index.ts' },
      formats: ['es'],
    },
  },
});
