import { copyFileSync, mkdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import sitemap from 'vite-plugin-sitemap'
import { posts } from './src/data/blogPosts.js'
import { marketingChannels } from './src/data/marketingChannels.js'

const staticRoutes = [
  '/',
  '/about',
  '/portfolio',
  '/blog',
  '/contact',
  '/careers',
  '/privacy',
  '/terms',
  '/locations/uyo',
  '/locations/akwa-ibom',
  '/locations/lagos',
  '/locations/abuja',
  '/locations/port-harcourt',
  '/global',
  '/services/web-development',
  '/services/mobile-apps',
  '/services/desktop-apps',
  '/services/web-automations',
  '/services/digital-marketing',
]

const blogRoutes = posts.map((post) => `/blog/${post.slug}`)
const marketingChannelRoutes = marketingChannels.map((channel) => `/services/digital-marketing/${channel.slug}`)
const allRoutes = [...staticRoutes, ...blogRoutes, ...marketingChannelRoutes]

// vite-react-ssg can run the sitemap plugin before the public assets have
// been copied into dist. Ensure the existing robots.txt is present before
// vite-plugin-sitemap runs its closeBundle hook.
const ensureRobotsTxt = {
  name: 'ensure-robots-txt-before-sitemap',
  writeBundle() {
    mkdirSync('dist', { recursive: true })
    copyFileSync('public/robots.txt', 'dist/robots.txt')
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    ensureRobotsTxt,
    sitemap({
      hostname: 'https://clikconsult.com.ng',
      dynamicRoutes: allRoutes,
    }),
  ],
  ssgOptions: {
    includedRoutes: () => allRoutes,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion')) return 'vendor-motion'
            if (id.includes('lucide-react')) return 'vendor-icons'
            if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) return 'vendor-react'
            return 'vendor'
          }
        }
      }
    }
  }
})
