const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://admin.thebharatmirror.com/wp-json';

async function fetchWithRetry(url, options = {}, retries = 3) {
    for (let i = 0; i < retries; i++) {
        try {
            const res = await fetch(url, options);
            if (res.ok) return res;
            if (res.status === 404) return res; // Don't retry 404
        } catch (err) {
            if (i === retries - 1) throw err;
            await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1))); // Exponential backoff
        }
    }
}

export async function getPosts(params = {}) {
    const query = new URLSearchParams({
        _embed: 'true',
        per_page: '20', // Reduced to avoid socket errors
        ...params
    }).toString();

    const res = await fetchWithRetry(`${API_BASE_URL}/wp/v2/posts?${query}`, {
        next: { revalidate: 60 }
    });

    if (!res.ok) return [];
    return res.json();
}

export async function getPostBySlug(slug) {
    const res = await fetchWithRetry(`${API_BASE_URL}/wp/v2/posts?slug=${slug}&_embed=true`, {
        next: { revalidate: 60 }
    });

    if (!res || !res.ok) return null;
    const data = await res.json();
    return data[0] || null;
}

export async function getCategories() {
    const res = await fetchWithRetry(`${API_BASE_URL}/wp/v2/categories?per_page=100`, {
        next: { revalidate: 3600 }
    });

    if (!res || !res.ok) return [];
    return res.json();
}

export async function getCategoryBySlug(slug) {
    const res = await fetchWithRetry(`${API_BASE_URL}/wp/v2/categories?slug=${slug}`, {
        next: { revalidate: 3600 }
    });

    if (!res || !res.ok) return null;
    const data = await res.json();
    return data[0] || null;
}
