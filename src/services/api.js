import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://admin.thebharatmirror.com/wp-json';

const api = axios.create({
    baseURL: API_BASE_URL,
});

export const postService = {
    getAll: (categoryId) => {
        const params = { _embed: true, per_page: 50 };
        if (categoryId) params.categories = categoryId;
        return api.get('/wp/v2/posts', { params });
    },
    getSingle: (slug) => api.get('/wp/v2/posts', { params: { _embed: true, slug } }),
    // Search is handled via WordPress search endpoint
    search: (query) => api.get('/wp/v2/posts', { params: { _embed: true, search: query, per_page: 20 } })
};

export const categoryService = {
    getAll: () => api.get('/wp/v2/categories', { params: { per_page: 100 } }),
    getById: (id) => api.get(`/wp/v2/categories/${id}`),
    getBySlug: (slug) => api.get('/wp/v2/categories', { params: { slug } })
};

// ADS and SETTINGS will likely need to be handled via ACF or separate plugins if needed
// For now, keeping them as placeholders or pointing to custom endpoints if the user adds them to WP
import { ADS_CONFIG } from '../config/ads';

// ... existing code ...

export const adService = {
    // Return ads from our local config file
    getAll: (position) => {
        const ads = ADS_CONFIG[position] || [];
        return Promise.resolve({ data: ads });
    },
};

export const subscriberService = {
    add: (email) => api.post('/bm/v1/subscribe', { email }).catch(() => ({ data: { success: false } })),
};

export const settingsService = {
    get: () => Promise.resolve({
        data: {
            siteName: "The Bharat Mirror",
            siteTitle: "The Bharat Mirror - Latest News & Updates",
            metaDescription: "India's premier digital news platform delivering real-time updates on politics, business, technology, and sports.",
            analyticsCode: "",
            searchConsoleCode: ""
        }
    })
};

export default api;
