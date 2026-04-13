import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const productsData = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/products.json'), 'utf-8'));

const POSTS = [
  { id: 'where-to-buy-boutiq-switch' },
  { id: 'boutiq-switch-price-guide' },
  { id: 'how-long-does-boutiq-take-to-work' },
  { id: 'boutiq-vs-competitors' },
  { id: 'best-boutiq-flavors-2024' },
  { id: 'when-will-boutiq-v6-be-available' },
];

const BASE_URL = 'https://boutiqswitchvapes.us';

const staticRoutes = [
  '/',
  '/products',
  '/about',
  '/faq',
  '/contact',
  '/blog',
  '/terms',
  '/privacy'
];

const productRoutes = productsData.map(p => `/products/${p.id}`);
const blogRoutes = POSTS.map(p => `/blog/${p.id}`);

const allRoutes = [...staticRoutes, ...productRoutes, ...blogRoutes];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allRoutes.map(route => `
  <url>
    <loc>${BASE_URL}${route}</loc>
    <changefreq>${route === '/' ? 'daily' : 'weekly'}</changefreq>
    <priority>${route === '/' ? '1.0' : route.startsWith('/products/') ? '0.8' : '0.6'}</priority>
  </url>`).join('')}
</urlset>`;

fs.writeFileSync(path.join(__dirname, '../public/sitemap.xml'), sitemap);
console.log('Sitemap generated successfully at public/sitemap.xml');
