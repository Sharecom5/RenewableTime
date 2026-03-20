const decodeHtml = (html) => {
    if (!html) return '';
    return html
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#039;/g, "'")
        .replace(/&rsquo;/g, "'")
        .replace(/&lsquo;/g, "'")
        .replace(/&rdquo;/g, '"')
        .replace(/&ldquo;/g, '"')
        .replace(/&ndash;/g, '-')
        .replace(/&mdash;/g, '--');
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
    const embedded = wpPost._embedded || {};
    const featuredMedia = embedded['wp:featuredmedia']?.[0] || {};
    const rawAuthor = embedded['author']?.[0]?.name || 'Editorial Team';
    const author = (rawAuthor.includes('@') && rawAuthor.includes('.')) ? 'The Bharat Mirror' : rawAuthor;
    const categories = embedded['wp:term']?.[0] || [];
    const categoryName = categories[0]?.name || 'General';

    const title = decodeHtml(wpPost.title?.rendered || 'Untitled');
    const excerpt = decodeHtml(wpPost.excerpt?.rendered?.replace(/<[^>]+>/g, '') || '');

    let featuredImageUrl = 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620';
    let altText = title;
    let caption = '';

    if (featuredMedia && featuredMedia.source_url) {
        featuredImageUrl = featuredMedia.source_url;
        altText = featuredMedia.alt_text || title;
        caption = featuredMedia.caption?.rendered ? decodeHtml(featuredMedia.caption.rendered) : '';
    } else if (wpPost.jetpack_featured_media_url) {
        featuredImageUrl = wpPost.jetpack_featured_media_url;
    }

    const seoTitle = wpPost.rank_math_title ? decodeHtml(wpPost.rank_math_title) : null;
    const seoDescription = wpPost.rank_math_description ? decodeHtml(wpPost.rank_math_description) : null;
    const seoHead = wpPost.head || wpPost.yoast_head || null;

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
        seoHead: seoHead,
        image: {
            url: featuredImageUrl,
            alt: altText,
            caption: caption
        },
        publishedAt: wpPost.date,
        featured: wpPost.sticky || false
    };
};

export const normalizeWpPosts = (wpPosts) => {
    if (!Array.isArray(wpPosts)) return [];
    return wpPosts
        .map(normalizeWpPost)
        .filter(post => {
            if (!post) return false;
            const titleMatch = post.title?.toLowerCase().includes('hello world');
            const slugMatch = post.slug?.toLowerCase().includes('hello-world');
            return !titleMatch && !slugMatch;
        });
};
