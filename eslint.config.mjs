import nextConfig from 'eslint-config-next';
import coreWebVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier';

const config = [
  ...nextConfig,
  ...coreWebVitals,
  prettier,
  {
    ignores: ['.next/**', 'node_modules/**', 'build/**', 'next-env.d.ts'],
  },
];

export default config;
