export const GLOBAL_SEO = {
    keywords: [
        "today news",
        "today news update",
        "recent news",
        "breaking news",
        "Bharat Mirror",
        "The Bharat Mirror",
        "India news",
        "latest updates",
        "news today",
        "top news India"
    ],
    defaultTitle: "The Bharat Mirror - High-Impact Digital Journalism",
    defaultDescription: "The Bharat Mirror is India's premier digital news destination, delivering high-impact journalism, breaking news, and in-depth analysis from across the nation and the world."
};

/**
 * Combines page-specific keywords with global ones, ensuring no duplicates.
 * @param {string[]|string} pageKeywords - Array of strings or comma-separated string
 * @returns {string} - Comma-separated unique keywords
 */
export const getKeywords = (pageKeywords = []) => {
    let combined = [];

    if (typeof pageKeywords === 'string') {
        combined = pageKeywords.split(',').map(k => k.trim());
    } else if (Array.isArray(pageKeywords)) {
        combined = [...pageKeywords];
    }

    // Merge with global keywords and remove duplicates
    const all = [...combined, ...GLOBAL_SEO.keywords];
    const unique = [...new Set(all.filter(k => k))];

    return unique.join(', ');
};
