import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Loader2 } from 'lucide-react';
import { postService, categoryService } from '../services/api';
import { GLOBAL_SEO, getKeywords } from '../config/seo';
import { normalizeWpPosts } from '../utils/wpHelpers';
import FeaturedGrid from '../components/news/FeaturedGrid';
import CategoryBlock from '../components/news/CategoryBlock';
import TrendingSidebar from '../components/news/TrendingSidebar';
import NewsletterWidget from '../components/news/NewsletterWidget';
import AdBanner from '../components/ads/AdBanner';

const HomePage = () => {
    const [posts, setPosts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            const cachedPosts = localStorage.getItem('home_posts');
            const cachedCats = localStorage.getItem('home_categories');

            if (cachedPosts && cachedCats) {
                try {
                    setPosts(JSON.parse(cachedPosts));
                    setCategories(JSON.parse(cachedCats));
                    setLoading(false);
                } catch (e) {
                    console.error('Cache parse error', e);
                }
            }

            try {
                const [postsRes, catsRes] = await Promise.all([
                    postService.getAll(),
                    categoryService.getAll()
                ]);

                const normalizedPosts = normalizeWpPosts(postsRes.data);
                const fetchedCats = catsRes.data;

                setPosts(normalizedPosts);
                setCategories(fetchedCats);

                localStorage.setItem('home_posts', JSON.stringify(normalizedPosts));
                localStorage.setItem('home_categories', JSON.stringify(fetchedCats));

            } catch (err) {
                if (!cachedPosts) {
                    setError(`Failed to load content: ${err.message || 'Unknown Error'}`);
                }
                console.error('Error fetching data for home page:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
                <Loader2 className="w-12 h-12 text-brand-red animate-spin" />
            </div>
        );
    }

    if (error) return <div className="p-10 text-center text-red-600">{error}</div>;

    // Helper to get UNIQUE posts
    const shownIds = new Set();
    const getUniquePosts = (count, filterFn = () => true) => {
        const filtered = posts.filter(p => !shownIds.has(p._id || p.id) && filterFn(p));
        const limited = filtered.slice(0, count);
        limited.forEach(p => shownIds.add(p._id || p.id));
        return limited;
    };

    // 1. Featured Section
    const mainFeatured = getUniquePosts(1, p => p.featured)[0] || posts[0];
    const sideFeatured = getUniquePosts(4);

    // 2. Category Sections
    const indiaPosts = getUniquePosts(4, p => p.category?.toLowerCase() === 'india');
    const businessPosts = getUniquePosts(4, p => p.category?.toLowerCase() === 'business');
    const sportPosts = getUniquePosts(4, p => (p.category?.toLowerCase() === 'sport' || p.category?.toLowerCase() === 'sports'));
    const worldPosts = getUniquePosts(4, p => p.category?.toLowerCase() === 'world');

    // 3. Sidebar Posts
    const trendingPosts = getUniquePosts(5);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Helmet>
                <title>{GLOBAL_SEO.defaultTitle}</title>
                <meta name="description" content={GLOBAL_SEO.defaultDescription} />
                <meta name="keywords" content={getKeywords()} />
                <link rel="canonical" href="https://thebharatmirror.com" />
            </Helmet>

            <div className="mb-12">
                <AdBanner size="leaderboard" position="top-banner" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                {/* Main Content Area */}
                <div className="lg:col-span-3">
                    {/* 1. Featured Grid (Primary Visual Section) */}
                    <FeaturedGrid mainPost={mainFeatured} sidePosts={sideFeatured} />

                    <div className="my-12">
                        <AdBanner size="leaderboard" position="mid-content" />
                    </div>

                    {/* 2. Category Blocks */}
                    {indiaPosts.length > 0 && (
                        <CategoryBlock category="India" posts={indiaPosts} />
                    )}

                    {businessPosts.length > 0 && (
                        <CategoryBlock category="Business" posts={businessPosts} />
                    )}

                    {sportPosts.length > 0 && (
                        <CategoryBlock category="Sports" posts={sportPosts} />
                    )}

                    {worldPosts.length > 0 && (
                        <CategoryBlock category="World" posts={worldPosts} />
                    )}
                </div>

                {/* Sidebar */}
                <aside className="lg:col-span-1 space-y-12">
                    <TrendingSidebar posts={trendingPosts} />
                    <AdBanner size="rectangle" position="sidebar" />
                    <NewsletterWidget />
                </aside>
            </div>

            <div className="mt-12">
                <AdBanner size="leaderboard" position="footer-banner" />
            </div>
        </div>
    );
};

export default HomePage;
