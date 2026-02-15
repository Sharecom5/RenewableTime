const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../db.json');

// Initialize DB if not exists
if (!fs.existsSync(DB_PATH)) {
    const initialData = {
        posts: [
            {
                _id: "1",
                slug: "welcome-to-bharat-mirror",
                title: "Welcome to The Bharat Mirror",
                excerpt: "Your premier source for digital news is now live.",
                content: "We are excited to launch The Bharat Mirror...",
                category: "India",
                author: "Admin",
                image: { url: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620", alt: "Welcome" },
                seo: { title: "Welcome to Bharat Mirror", description: "India's news portal" },
                publishedAt: new Date().toISOString()
            }
        ],
        settings: {
            siteName: "The Bharat Mirror",
            siteTitle: "The Bharat Mirror - Latest News",
            metaDescription: "India's premier digital news platform.",
            analyticsCode: "",
            searchConsoleCode: ""
        },
        ads: [],
        subscribers: []
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
}

const getDB = () => JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
const saveDB = (data) => fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

module.exports = { getDB, saveDB };
