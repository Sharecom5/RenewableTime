import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { postService, categoryService } from '../services/api';
import NewsCard from '../components/news/NewsCard';
import AdBanner from '../components/ads/AdBanner';
import { Loader2, TrendingUp } from 'lucide-react';
import { MARKET_CONFIG } from '../config/market';
import { Link } from 'react-router-dom';
import { GLOBAL_SEO, getKeywords } from '../config/seo';

const HomePage = () => {
    const [posts, setPosts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // We can simulate minor changes for the "Live" effect
    const [market] = React.useState(MARKET_CONFIG);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [postsRes, catsRes] = await Promise.all([
                    postService.getAll(),
                    categoryService.getAll()
                ]);
                setPosts(postsRes.data);
                setCategories(catsRes.data);
            } catch (err) {
                setError('Failed to load content');
                console.error(err);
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

    // Helper to get UNIQUE posts (prevents repetition)
    const shownIds = new Set();
    const getUniquePosts = (count, filterFn = () => true) => {
        const filtered = posts.filter(p => !shownIds.has(p._id || p.id) && filterFn(p));
        const limited = filtered.slice(0, count);
        limited.forEach(p => shownIds.add(p._id || p.id));
        return limited;
    };

    // 1. Determine Lead Story (Always first priority)
    const leadPost = getUniquePosts(1, p => p.featured)[0] || getUniquePosts(1)[0];

    // 2. Top Stories (Next 4)
    const topStories = getUniquePosts(4);

    // 3. Trending (Next 5 - strictly different from Top Stories)
    const trendingPosts = getUniquePosts(5);

    // 4. Must Read (Pick from World or remaining)
    const mustReadPosts = getUniquePosts(3, p => p.category === 'World');

    // Fill Must Read if not enough World posts
    if (mustReadPosts.length < 3) {
        const extra = getUniquePosts(3 - mustReadPosts.length);
        mustReadPosts.push(...extra);
    }

    // 5. Category Sections
    const opinionPosts = getUniquePosts(5, p => p.category === 'Opinion');
    const indiaPosts = getUniquePosts(4, p => p.category === 'India');
    const businessPosts = getUniquePosts(4, p => p.category === 'Business');
    const sportPosts = getUniquePosts(4, p => p.category === 'Sport' || p.category === 'Sports');

    return (
        <div className="min-h-screen bg-white dark:bg-[#111] font-serif text-gray-900 dark:text-gray-100 pb-12 isolate">
            <Helmet>
                <title>{GLOBAL_SEO.defaultTitle}</title>
                <meta name="description" content={GLOBAL_SEO.defaultDescription} />
                <meta name="keywords" content={getKeywords()} />
            </Helmet>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

                {/* 0. Top Leaderboard Banner */}
                <AdBanner size="leaderboard" position="top-banner" />

                {/* 1. Breaking News Ticker */}
                <div className="flex items-center gap-4 border-b border-gray-200 dark:border-gray-800 pb-4 mb-8">
                    <span className="text-brand-red font-sans font-bold text-xs uppercase tracking-wider whitespace-nowrap">Breaking News</span>
                    <div className="overflow-hidden w-full">
                        <div className="flex gap-8 animate-marquee whitespace-nowrap">
                            {getUniquePosts(5).map(p => (
                                <span key={p._id || p.id} className="text-sm font-sans text-gray-600 dark:text-gray-400">
                                    <span className="font-bold text-black dark:text-white mr-2">{new Date(p.publishedAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                    {p.title}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 3-Column Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-gray-200 dark:border-gray-800 pb-12 mb-12">

                    {/* LEFT COL (Main Content) - Span 6 */}
                    <div className="lg:col-span-6 space-y-8">
                        {/* Lead Story */}
                        {leadPost && <NewsCard post={leadPost} variant="lead" />}

                        {/* Sub Stories Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8 border-t border-gray-100 dark:border-gray-800 pt-6">
                            {topStories.map(post => (
                                <NewsCard key={post._id || post.id} post={post} variant="default" />
                            ))}
                        </div>
                    </div>

                    {/* MID COL (Opinion / Vertical Lists) - Span 3 */}
                    <div className="lg:col-span-3 border-l border-r border-gray-200 dark:border-gray-800 px-0 lg:px-6">
                        <div className="mb-8">
                            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-brand-red mb-4">Opinion & Editorials</h2>
                            <div className="space-y-4">
                                {opinionPosts.length > 0 ? opinionPosts.map(post => (
                                    <NewsCard key={post._id || post.id} post={post} variant="text-only" />
                                )) : (
                                    <p className="text-xs text-gray-400 italic">No opinion pieces yet.</p>
                                )}
                            </div>
                        </div>

                        <div className="border-t border-gray-100 dark:border-gray-800 pt-6">
                            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-brand-blue mb-4">India News</h2>
                            <div className="space-y-6">
                                {indiaPosts.map(post => (
                                    <NewsCard key={post._id || post.id} post={post} variant="sidebar" />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COL (Sidebar/Ads) - Span 3 */}
                    <div className="lg:col-span-3 space-y-8">
                        <AdBanner size="rectangle" position="sidebar" />

                        <div className="bg-[#f9f9f9] dark:bg-[#1a1a1a] p-4">
                            <h3 className="flex items-center gap-2 font-sans font-bold text-sm uppercase tracking-wider mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
                                <TrendingUp className="w-4 h-4 text-brand-red" /> Trending
                            </h3>
                            <div className="space-y-4">
                                {trendingPosts.map((post, idx) => (
                                    <div key={post._id || post.id} className="flex gap-3 items-start group cursor-pointer">
                                        <span className="text-2xl font-black text-gray-200 dark:text-gray-700 leading-none">{idx + 1}</span>
                                        <p className="text-sm font-bold leading-tight group-hover:text-brand-red transition-colors">{post.title}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="border border-gray-100 dark:border-gray-800 p-4">
                            <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-gray-400 mb-4">Must Read</h3>
                            {mustReadPosts.map(post => (
                                <NewsCard key={post._id || post.id} post={post} variant="text-only" />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Full Width Ad Container */}
                <AdBanner size="leaderboard" position="mid-content" />

                {/* Category Sections (Grid) - Standard Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-12">
                    {/* Business Section */}
                    <div className="bg-white dark:bg-[#111] flex flex-col">
                        <div className="flex items-center justify-between mb-6 border-b-2 border-black dark:border-white pb-2">
                            <Link to="/business" className="font-sans font-bold text-xl uppercase tracking-wider hover:text-brand-blue">Business</Link>
                            <Link to="/business" className="text-xs font-bold text-brand-blue uppercase cursor-pointer">See All</Link>
                        </div>
                        <div className="space-y-6 flex-grow">
                            {businessPosts[0] && <NewsCard post={businessPosts[0]} variant="horizontal" />}
                            <div className="grid grid-cols-2 gap-4">
                                {businessPosts.slice(1).map(p => <NewsCard key={p._id || p.id} post={p} variant="compact" />)}
                            </div>
                        </div>
                    </div>

                    {/* Sport Section */}
                    <div className="bg-white dark:bg-[#111] flex flex-col">
                        <div className="flex items-center justify-between mb-6 border-b-2 border-black dark:border-white pb-2">
                            <Link to="/sport" className="font-sans font-bold text-xl uppercase tracking-wider hover:text-brand-blue">Sport</Link>
                            <Link to="/sport" className="text-xs font-bold text-brand-blue uppercase cursor-pointer">See All</Link>
                        </div>
                        <div className="space-y-6 flex-grow">
                            {sportPosts[0] && <NewsCard post={sportPosts[0]} variant="horizontal" />}
                            <div className="grid grid-cols-2 gap-4">
                                {sportPosts.slice(1).map(p => <NewsCard key={p._id || p.id} post={p} variant="compact" />)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Ad Banner */}
                <AdBanner size="leaderboard" position="footer-banner" />

            </div>
        </div>
    );
};

export default HomePage;
