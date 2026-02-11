import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If you rename the repo, update base accordingly.
export default defineConfig({
  plugins: [react()],
  base: '/wyc2026-tms-live/',
})
