import { writeFileSync } from 'node:fs'
import { posts } from '../src/data/blogPosts.js'
import { marketingChannels } from '../src/data/marketingChannels.js'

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
const routes = [
  ...staticRoutes,
  ...posts.map((p) => `/blog/${p.slug}`),
  ...marketingChannels.map((c) => `/services/digital-marketing/${c.slug}`),
]
const host = 'https://clikconsult.com.ng'
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routes.map((r) => `  <url><loc>${host}${r === '/' ? '/' : r}</loc></url>`).join('\n') + `\n</urlset>\n`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
console.log(`sitemap: ${routes.length} URLs`)
