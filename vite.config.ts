import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 重要：這裡要設定您的 Repo 名稱，例如您的 Repo 叫 'volleytag'，這裡就填 '/volleytag/'
  base: '/volleytag-pro3/', 
})