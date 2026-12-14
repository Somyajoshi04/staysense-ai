import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const normalizeApiTarget = (value) => {
  if (!value) return 'http://localhost:5000';
  const trimmed = value.trim();
  if (!trimmed) return 'http://localhost:5000';
  return trimmed.replace(/\/$/, '').replace(/\/api$/i, '');
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiTarget = normalizeApiTarget(env.VITE_API_URL || env.NEXT_PUBLIC_API_URL)

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/api': {
          target: apiTarget,
          changeOrigin: true,
        },
      },
    },
  }
})
