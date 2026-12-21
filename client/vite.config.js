import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // While developing, API calls go to the Express server.
  server: { proxy: { '/api': 'http://localhost:5001' } },
})
