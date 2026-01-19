import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url';

// Load env vars
dotenv.config()

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY 
// Note: Ideally use SERVICE_ROLE_KEY for scripts, but anon works if RLS allows public read

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are required in .env')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)
const DOMAIN = 'https://printlet.shop'

async function generateSitemap() {
  console.log('🚀 Generating Sitemap for', DOMAIN)

  let urls = []

  // 1. Static Pages
  const staticPages = [
    '',
    '/shop',
    '/categories',
    '/about',
    '/contact',
    '/faq',
    '/login',
    '/signup',
    '/cart'
  ]

  staticPages.forEach(page => {
    urls.push({
      loc: `${DOMAIN}${page}`,
      changefreq: 'daily',
      priority: page === '' ? '1.0' : '0.8'
    })
  })

  // 2. Fetch Categories
  console.log('📦 Fetching Categories...')
  const { data: categories, error: catError } = await supabase
    .from('categories')
    .select('name, id')
  
  if (catError) console.error('Error fetching categories:', catError)
  else {
    categories.forEach(cat => {
      const slug = cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
      urls.push({
        loc: `${DOMAIN}/shop/category/${slug}`,
        changefreq: 'weekly',
        priority: '0.8'
      })
    })
  }

  // 3. Fetch Products
  console.log('🖨️ Fetching Products...')
  const { data: products, error: prodError } = await supabase
    .from('products')
    .select('id, updated_at')
  
  if (prodError) console.error('Error fetching products:', prodError)
  else {
    products.forEach(prod => {
      urls.push({
        loc: `${DOMAIN}/shop/${prod.id}`,
        lastmod: prod.updated_at ? new Date(prod.updated_at).toISOString() : new Date().toISOString(),
        changefreq: 'weekly',
        priority: '0.9'
      })
    })
  }

  // 4. Generate XML
  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    ${url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : ''}
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`

  // 5. Write to File
  const publicDir = path.resolve(__dirname, '../public')
  if (!fs.existsSync(publicDir)){
      fs.mkdirSync(publicDir);
  }
  
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapContent)
  console.log(`✅ Sitemap generated with ${urls.length} URLs at public/sitemap.xml`)
}

generateSitemap()