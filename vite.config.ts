import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  loadEnv(mode, process.cwd(), '');

  return {
    base: mode === 'production' ? '/AURALUXURY/' : '/',
    plugins: [react()],
    server: {
      port: 3000,
      host: true,
    },
  };
});
