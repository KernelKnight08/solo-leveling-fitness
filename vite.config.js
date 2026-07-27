import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'System Leveling Fitness',
        short_name: 'Leveling',
        description: 'A Solo Leveling inspired fitness tracker.',
        theme_color: '#0d1117',
        background_color: '#000000',
        display: 'standalone',
        icons: [
          {
            src: '/system_logo.jpg',
            sizes: '1024x1024',
            type: 'image/jpeg'
          }
        ]
      }
    })
  ],
})
