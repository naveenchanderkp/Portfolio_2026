import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Production base URL.
 * - Leave unset (or `/`) for Vercel, Netlify, Cloudflare, custom domains, or `username.github.io` repo.
 * - For GitHub **Project** Pages (`https://user.github.io/repo-name/`), set Vite env VITE_BASE_PATH=/repo-name/
 *   (the included GitHub Actions workflow sets this automatically).
 */
const base = process.env.VITE_BASE_PATH || '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
})
