import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://admin.thebharatmirror.com/api';

const api = axios.create({
    baseURL: API_BASE_URL,
});

export const postService = {
    getAll: (category) => api.get('/posts', { params: { category } }),
    getSingle: (slug) => api.get('/posts', { params: { _embed: true, slug } }),
    create: (data) => api.post('/posts', data),
    update: (slug, data) => api.put(`/posts/${slug}`, data),
    delete: (slug) => api.delete(`/posts/${slug}`),
};

export const adService = {
    getAll: (position, includeInactive = false) => api.get('/ads', { params: { position, includeInactive } }),
    create: (data) => api.post('/ads', data),
    update: (id, data) => api.put(`/ads/${id}`, data),
    delete: (id) => api.delete(`/ads/${id}`),
};

export const settingsService = {
    get: () => api.get('/settings'),
    update: (data) => api.put('/settings', data),
};

export const subscriberService = {
    getAll: () => api.get('/subscribers'),
    add: (email) => api.post('/subscribers', { email }),
    delete: (id) => api.delete(`/subscribers/${id}`),
};

export const categoryService = {
    getAll: () => api.get('/categories'),
    create: (name) => api.post('/categories', { name }),
    delete: (id) => api.delete(`/categories/${id}`),
};

export default api;
