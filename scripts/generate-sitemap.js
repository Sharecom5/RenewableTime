import axios from 'axios';
import fs from 'fs';
import path from 'path';

const WP_API = 'https://admin.thebharatmirror.com/wp-json/wp/v2';
const FRONTEND_URL = 'https://thebharatmirror.com';

async function generateSitemaps() {
    console.log('🚀 Starting Sitemap Generation...');

    try {
        // Fetch all posts for both sitemaps
        const response = await axios.get(`${WP_API}/posts?per_page=100&_fields=id,slug,title,modified,date`);
        const posts = response.data;

        // --- 1. Generate Standard Sitemap (sitemap.xml) ---
        const staticRoutes = [
            '', '/india', '/world', '/opinion', '/business', '/sport',
            '/entertainment', '/sci-tech', '/life-and-style', '/markets',
            '/contact', '/about', '/privacy', '/terms', '/disclaimer', '/advertise'
        ];

        let sxml = '<?xml version="1.0" encoding="UTF-8"?>\n';
        sxml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

        staticRoutes.forEach(route => {
            const priority = route === '' ? '1.0' : '0.8';
            sxml += `  <url>\n    <loc>${FRONTEND_URL}${route}</loc>\n    <changefreq>daily</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
        });

        posts.forEach(post => {
            const date = post.modified ? new Date(post.modified).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
            sxml += `  <url>\n    <loc>${FRONTEND_URL}/${post.slug}</loc>\n    <lastmod>${date}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
        });

        sxml += '</urlset>';
        const mainSitemap = sxml.trim();

        // --- 2. Generate Google News Sitemap (news-sitemap.xml) ---
        const fortyEightHoursAgo = new Date(Date.now() - 48 * 60 * 60 * 1000);
        const recentPosts = posts.filter(post => new Date(post.date) >= fortyEightHoursAgo);

        let nxml = '<?xml version="1.0" encoding="UTF-8"?>\n';
        nxml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n';
        nxml += '        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n';

        recentPosts.forEach(post => {
            const title = post.title.rendered.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            nxml += `  <url>\n    <loc>${FRONTEND_URL}/${post.slug}</loc>\n    <news:news>\n      <news:publication>\n        <news:name>The Bharat Mirror</news:name>\n        <news:language>en</news:language>\n      </news:publication>\n      <news:publication_date>${new Date(post.date).toISOString()}</news:publication_date>\n      <news:title>${title}</news:title>\n    </news:news>\n  </url>\n`;
        });

        nxml += '</urlset>';
        const newsSitemap = nxml.trim();

        // --- 3. Save Files ---
        const save = (filename, content) => {
            // Save to public (source)
            fs.writeFileSync(path.resolve('public', filename), content, 'utf8');

            // Save to out (build output)
            if (fs.existsSync(path.resolve('out'))) {
                fs.writeFileSync(path.resolve('out', filename), content, 'utf8');
            }
        };

        save('sitemap.xml', mainSitemap);
        save('news-sitemap.xml', newsSitemap);

        console.log(`✅ Success! Generated sitemap.xml (${posts.length} urls) and news-sitemap.xml (${recentPosts.length} news items).`);

    } catch (error) {
        console.error('❌ Sitemap generation failed:', error.message);
    }
}

generateSitemaps();
