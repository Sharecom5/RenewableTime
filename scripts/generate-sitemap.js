import axios from 'axios';
import fs from 'fs';
import path from 'path';

const WP_API = 'https://admin.thebharatmirror.com/wp-json/wp/v2';
const FRONTEND_URL = 'https://thebharatmirror.com';

async function generateSitemap() {
    console.log('🚀 Generating Sitemap...');
    const staticRoutes = [
        '',
        '/india',
        '/world',
        '/business',
        '/tech',
        '/sports',
        '/entertainment',
        '/blog',
        '/search',
        '/contact',
        '/about',
        '/privacy',
        '/terms'
    ];

    let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
    sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

    // 1. Add Static Routes
    staticRoutes.forEach(route => {
        sitemap += `  <url>\n    <loc>${FRONTEND_URL}${route}</loc>\n    <changefreq>daily</changefreq>\n    <priority>${route === '' ? '1.0' : '0.8'}</priority>\n  </url>\n`;
    });

    try {
        // 2. Add Dynamic Post Routes
        console.log('📦 Fetching posts from WordPress...');
        const response = await axios.get(`${WP_API}/posts?per_page=100`);
        const posts = response.data;

        posts.forEach(post => {
            const date = new Date(post.modified).toISOString().split('T')[0];
            sitemap += `  <url>\n    <loc>${FRONTEND_URL}/article/${post.slug}</loc>\n    <lastmod>${date}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
        });

        console.log(`✅ Added ${posts.length} posts to sitemap.`);
    } catch (error) {
        console.error('❌ Error fetching posts for sitemap:', error.message);
    }

    sitemap += '</urlset>';

    const publicPath = path.resolve('public', 'sitemap.xml');
    fs.writeFileSync(publicPath, sitemap);
    console.log(`✨ Sitemap generated successfully at ${publicPath}`);
}

generateSitemap();
