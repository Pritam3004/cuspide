import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base works on both the custom domain and the github.io/cuspide project URL.
export default defineConfig({ plugins: [react()], base: './' })
