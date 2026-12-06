import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
<<<<<<< HEAD
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
=======
>>>>>>> b0c597c26a97d3f6f11d48059b400c1d2e412475
  plugins: [react()],
})
