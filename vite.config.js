import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Free PWA Chat',
        short_name: 'PWAChat',
        description: 'A free real-time mobile chat application',
        theme_color: '#075E54',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: 'https://flaticon.com',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ]
})
