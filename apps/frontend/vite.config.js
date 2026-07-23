import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: 'localhost',
  },
  resolve: {
    alias: {
      '@supabase/supabase-js': '@supabase/supabase-js/dist/index.cjs',
    },
  },
})
