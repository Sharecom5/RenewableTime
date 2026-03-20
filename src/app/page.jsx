import React from 'react';
import { getPosts, getCategories } from '../lib/api';
import { normalizeWpPosts } from '../utils/wpHelpers';
import FeaturedGrid from '../components/news/FeaturedGrid';
import CategoryBlock from '../components/news/CategoryBlock';
import TrendingSidebar from '../components/news/TrendingSidebar';
import NewsletterWidget from '../components/news/NewsletterWidget';
import AdBanner from '../components/ads/AdBanner';

export const metadata = {
    title: 'The Bharat Mirror - Latest News & Updates',
    description: "India's premier digital news platform delivering real-time updates on politics, business, technology, and sports.",
};

export default async function HomePage() {
    let posts = [];
    let categories = [];

    try {
        const [postsRes, catsRes] = await Promise.all([
            getPosts({ per_page: 100 }), // Get more posts for the homepage
            getCategories()
        ]);

        posts = normalizeWpPosts(postsRes);
        categories = catsRes;
    } catch (err) {
        console.error('Error fetching data for home page:', err);
    }

    // Helper to get UNIQUE posts
    const shownIds = new Set();
    const getUniquePosts = (count, filterFn = () => true) => {
        const filtered = posts.filter(p => !shownIds.has(p.id) && filterFn(p));
        const limited = filtered.slice(0, count);
        limited.forEach(p => shownIds.add(p.id));
        return limited;
    };

    // 1. Featured Section
    const mainFeatured = getUniquePosts(1, p => p.featured)[0] || getUniquePosts(1)[0];
    const sideFeatured = getUniquePosts(6); // Increased to match new grid layout

    // 2. Sidebar Posts
    const trendingPosts = getUniquePosts(5);

    // 3. Category Sections
    const indiaPosts = getUniquePosts(4, p => p.category?.toLowerCase() === 'india');
    const businessPosts = getUniquePosts(4, p => p.category?.toLowerCase() === 'business');
    const sportPosts = getUniquePosts(4, p => (p.category?.toLowerCase() === 'sport' || p.category?.toLowerCase() === 'sports'));
    const worldPosts = getUniquePosts(4, p => p.category?.toLowerCase() === 'world');

    return (
        <main className="news-container py-10">
            {/* Top Advertisement */}
            <div className="mb-16">
                <AdBanner size="leaderboard" position="top-banner" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                {/* Main Content Area */}
                <div className="lg:col-span-9">
                    {/* Hero Section */}
                    <FeaturedGrid mainPost={mainFeatured} sidePosts={sideFeatured} />

                    <div className="my-20">
                        <AdBanner size="leaderboard" position="mid-content" />
                    </div>

                    {/* Section Label */}
                    <div className="mb-12 flex items-center gap-4">
                        <span className="h-[2px] flex-1 bg-gray-100 dark:bg-white/5"></span>
                        <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-400">Editor's Picks</h3>
                        <span className="h-[2px] flex-1 bg-gray-100 dark:bg-white/5"></span>
                    </div>

                    {/* Category Blocks */}
                    {indiaPosts.length > 0 && (
                        <CategoryBlock category="India" posts={indiaPosts} />
                    )}

                    {businessPosts.length > 0 && (
                        <CategoryBlock category="Business" posts={businessPosts} />
                    )}

                    {worldPosts.length > 0 && (
                        <CategoryBlock category="World" posts={worldPosts} />
                    )}

                    {sportPosts.length > 0 && (
                        <CategoryBlock category="Sports" posts={sportPosts} />
                    )}
                </div>

                {/* Sidebar */}
                <aside className="lg:col-span-3 space-y-16">
                    <TrendingSidebar posts={trendingPosts} />

                    <div className="sticky top-28 space-y-16">
                        <AdBanner size="rectangle" position="sidebar" />
                        <NewsletterWidget />
                        <div className="p-8 premium-card bg-brand-red text-white">
                            <h4 className="font-serif font-black text-2xl mb-4 italic">Experience News Differently.</h4>
                            <p className="text-sm opacity-80 leading-relaxed font-bold">Get the latest deep-dives and mirror investigations delivered to your inbox daily.</p>
                        </div>
                    </div>
                </aside>
            </div>

            <div className="mt-24">
                <AdBanner size="leaderboard" position="footer-banner" />
            </div>
        </main>
    );
}
