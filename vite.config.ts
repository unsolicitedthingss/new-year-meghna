import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// './' works on user and repository Pages; the workflow passes the exact path.
export default defineConfig({ base: process.env.BASE_PATH || './', plugins: [react()] })
