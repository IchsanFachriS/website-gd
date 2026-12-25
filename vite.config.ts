import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    define: { __BUILD_YEAR__: new Date().getFullYear() },
    base: env.VITE_BASE_URL || '/',
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        // React jarang berubah: dipisah supaya tetap tersimpan di browser antar-deploy
        output: isSsrBuild ? {} : { manualChunks: { react: ['react', 'react-dom'] } },
      },
    },
  }
})
