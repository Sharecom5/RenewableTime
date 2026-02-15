const decodeHtml = (html) => {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
};

export const normalizeWpPost = (wpPost) => {
    if (!wpPost) return null;

    // Check if it's already a clean object (Custom Backend)
    if (typeof wpPost.title === 'string') {
        return {
            ...wpPost,
            id: wpPost._id || wpPost.id,
            image: wpPost.image || { url: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620' },
            author: wpPost.author || 'Editorial Team',
            category: wpPost.category || 'General',
            publishedAt: wpPost.publishedAt || new Date().toISOString()
        };
    }

    // WordPress Format normalization
    // Extracting nested embedded data
    const embedded = wpPost._embedded || {};
    const featuredMedia = embedded['wp:featuredmedia']?.[0] || {};
    const author = embedded['author']?.[0]?.name || 'Editorial Team';
    const categories = embedded['wp:term']?.[0] || [];
    const categoryName = categories[0]?.name || 'General';

    const title = decodeHtml(wpPost.title?.rendered || 'Untitled');
    const excerpt = decodeHtml(wpPost.excerpt?.rendered?.replace(/<[^>]+>/g, '') || '');

    // Rank Math SEO Fields
    const seoTitle = wpPost.rank_math_title ? decodeHtml(wpPost.rank_math_title) : null;
    const seoDescription = wpPost.rank_math_description ? decodeHtml(wpPost.rank_math_description) : null;

    return {
        _id: wpPost.id,
        id: wpPost.id,
        slug: wpPost.slug,
        title: title,
        excerpt: excerpt,
        content: wpPost.content?.rendered || '',
        category: categoryName,
        author: author,
        seoTitle: seoTitle,
        seoDescription: seoDescription,
        image: {
            url: featuredMedia.source_url || 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620',
            alt: featuredMedia.alt_text || wpPost.title?.rendered
        },
        publishedAt: wpPost.date,
        featured: wpPost.sticky || false
    };
};

export const normalizeWpPosts = (wpPosts) => {
    if (!Array.isArray(wpPosts)) return [];
    return wpPosts.map(normalizeWpPost);
};
