import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: {
    ssrEmitAssets: true,
    rollupOptions: isSsrBuild ? { output: { format: "cjs", entryFileNames: "entry-server.cjs", chunkFileNames: "[name]-[hash].cjs" } } : undefined,
  },
  ssr: { noExternal: [/^@mui\//, /^@emotion\//, /^@babel\/runtime/] },
}))
