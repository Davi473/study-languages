import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const backendTarget = process.env.BACKEND_URL || 'http://localhost:3030';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    // Permite qualquer host externo (ex: *.devtunnels.ms, *.vscode.dev do túnel do VS Code)
    allowedHosts: true,
    proxy: {
      // Proxy de todas as rotas da API para o backend
      '/api': {
        target: backendTarget,
        changeOrigin: true,
        secure: false,
      },
      // Proxy de downloads e rotas de arquivos gerados pelo backend
      '^/(flashcards-deluxe|deutsch-flashcards|anki-chunks|rootCA).*': {
        target: backendTarget,
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
