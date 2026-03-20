// This file allows you to manage ads on your site instantly.
// Just add your image URLs and target links here.

export const ADS_CONFIG = {
    // 1. Top Banner (728x90) - Appears at the very top
    'top-banner': [
        // {
        //     id: 1,
        //     imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=728&h=90&fit=crop',
        //     targetUrl: 'https://example.com',
        //     altText: 'Top Banner Ad'
        // }
    ],

    // 2. Sidebar Ad (300x250) - Appears in the right column
    'sidebar': [
        {
            id: 2,
            imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=250&fit=crop',
            targetUrl: 'https://google.com',
            altText: 'Sidebar Ad Example'
        }
    ],

    // 3. Mid Content (728x90) - Appears between news sections
    'mid-content': [
        // {
        //     id: 3,
        //     imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=728&h=90&fit=crop',
        //     targetUrl: 'https://example.com',
        //     altText: 'Mid Content Ad'
        // }
    ],

    // 4. Footer Banner (728x90) - Appears at the bottom
    'footer-banner': [
        // {
        //     id: 4,
        //     imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=728&h=90&fit=crop',
        //     targetUrl: 'https://example.com',
        //     altText: 'Footer Ad'
        // }
    ]
};
