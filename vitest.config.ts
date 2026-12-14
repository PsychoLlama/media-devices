import { configDefaults, type ViteUserConfig } from 'vitest/config';

const config: ViteUserConfig = {
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-utils/index.ts'],
    coverage: {
      include: ['src'],
    },
    exclude: [...configDefaults.exclude, '.direnv/**'],
  },
};

export default config;
