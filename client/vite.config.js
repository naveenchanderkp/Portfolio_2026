import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Production base URL for assets (must match host path).
 * Vercel/Netlify always serve the app at `/` — force base so a stray VITE_BASE_PATH env var can't break JS/CSS.
 * GitHub Project Pages: GitHub Actions sets VITE_BASE_PATH=/repo/ (VERCEL is unset there).
 */
const base =
  process.env.VERCEL || process.env.NETLIFY
    ? '/'
    : process.env.VITE_BASE_PATH || '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
})
