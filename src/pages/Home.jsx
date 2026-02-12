import React from 'react';
import { Link } from 'react-router-dom';
// import { POSTS, TRENDING_POSTS } from '../data/mockData'; // Mock data no longer needed for main posts
// Keep TRENDING_POSTS if we want to keep the sidebar static for now, or mock it. 
// For now let's use the new hook.
import usePosts from '../hooks/usePosts';
import NewsCard from '../components/news/NewsCard';
import CategoryBlock from '../components/news/CategoryBlock';
import NewsletterWidget from '../components/news/NewsletterWidget';
import AdBanner from '../components/ads/AdBanner'; // Assuming AdBanner exists or we keep the placeholder
import { Mail, Loader2 } from 'lucide-react';

import FeaturedGrid from '../components/news/FeaturedGrid';

import { TRENDING_POSTS } from '../data/mockData';


const Home = () => {
    const { posts, loading, error } = usePosts();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <Loader2 className="w-12 h-12 text-green-500 animate-spin" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 text-red-500">
                Error loading news: {error}
            </div>
        );
    }

    // Logic to distribute posts
    // 1. Featured: First sticky post or just the first post
    const featuredPost = posts.find(p => p.featured) || posts[0];
    const usedIds = new Set([featuredPost.id]);

    // 2. Side Posts: Next 3 available
    const sidePosts = posts.filter(p => !usedIds.has(p.id)).slice(0, 3);
    sidePosts.forEach(p => usedIds.add(p.id));

    // 3. Latest News: Next 6 available
    const latestNews = posts.filter(p => !usedIds.has(p.id)).slice(0, 6);
    latestNews.forEach(p => usedIds.add(p.id));

    // 4. Categories - We might not have enough data to filter by specific categories yet
    // So we will just show what we have or generic ones if specific categories aren't present
    const getCategoryPosts = (catName) => posts.filter(p => p.category === catName && !usedIds.has(p.id)).slice(0, 4);

    // Fallback if specific category fetching fails (since WP categories might not match 'Solar Energy' exact string)
    // We'll just grab remaining posts for demo purposes if mapped categories don't match
    const solarPosts = getCategoryPosts('Solar Energy').length > 0 ? getCategoryPosts('Solar Energy') : posts.filter(p => !usedIds.has(p.id)).slice(0, 4);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 overflow-x-hidden">
            {/* Background Decor */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-30 dark:opacity-20">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-green-400/20 rounded-full blur-[100px] animate-float" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Live Ticker */}
                <div className="bg-gray-900 text-white text-xs py-2 px-4 rounded-lg mb-8 flex items-center gap-4 overflow-hidden shadow-md">
                    <span className="font-bold text-red-500 whitespace-nowrap">BREAKING NEWS:</span>
                    <div className="flex gap-8 animate-marquee whitespace-nowrap">
                        <span>Sensex: <span className="text-green-400">▲ 750.32 (1.2%)</span></span>
                        <span>Gold: <span className="text-yellow-400">▼ ₹500</span></span>
                        <span>Weather (Delhi): <span className="text-blue-400">32°C Mostly Sunny</span></span>
                        <span>Sports: <span className="text-white">India vs Aus (Day 3) - India leads by 150 runs</span></span>
                    </div>
                </div>

                {/* 2. Featured Grid Section */}
                <FeaturedGrid mainPost={featuredPost} sidePosts={sidePosts} />

                {/* 5. Top Ad Banner */}
                <AdBanner size="leaderboard" className="hidden md:flex" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Main Content Column */}
                    <div className="lg:col-span-8">

                        {/* 3. Latest News Grid */}
                        <div className="mb-16">
                            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
                                <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight flex items-center gap-3">
                                    <span className="w-2 h-8 bg-red-600 rounded-full"></span>
                                    Latest News
                                </h2>
                                <Link to="/news" className="text-red-600 font-bold text-sm tracking-wide hover:text-red-700 transition-colors uppercase">View All News →</Link>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                                {latestNews.map(post => (
                                    <NewsCard key={post.id} post={post} />
                                ))}
                            </div>
                        </div>

                        {/* Mid-page Ad */}
                        <AdBanner size="rectangle" className="my-12 mx-auto" />

                        {/* 4. Category Blocks */}
                        <div className="space-y-16">
                            <CategoryBlock title="Politics & Governance" posts={getCategoryPosts('Politics')} color="red" />
                            <CategoryBlock title="Business & Economy" posts={getCategoryPosts('Business')} color="green" />
                            <CategoryBlock title="Technology" posts={getCategoryPosts('Technology')} color="purple" />
                        </div>
                    </div>

                    {/* Right Sidebar */}
                    <aside className="lg:col-span-4 space-y-12">
                        {/* Search Widget - Placeholder */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                            <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">Search News</h3>
                            <input type="text" placeholder="Type and hit enter..." className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-sm" />
                        </div>

                        {/* Social Widget - Placeholder */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                            <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">Follow Us</h3>
                            <div className="flex gap-2">
                                {[1, 2, 3, 4].map(i => <div key={i} className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-green-500 hover:text-white transition-colors cursor-pointer flex items-center justify-center">#</div>)}
                            </div>
                        </div>

                        {/* Newsletter Widget */}
                        <NewsletterWidget />

                        {/* Trending Sidebar */}
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 sticky top-8">
                            <h3 className="font-bold text-xl mb-6 text-gray-900 dark:text-white flex items-center gap-2">
                                <span className="text-red-500">🔥</span> Trending Now
                            </h3>
                            <div className="space-y-6">
                                {TRENDING_POSTS.map((post, index) => (
                                    <div key={post.id} className="flex items-start gap-4 group cursor-pointer">
                                        <span className="text-2xl font-black text-gray-200 dark:text-gray-700 group-hover:text-green-500 transition-colors leading-none -mt-1">{index + 1}</span>
                                        <div>
                                            <h4 className="font-bold text-gray-900 dark:text-white leading-snug group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                                                {post.title}
                                            </h4>
                                            <span className="text-xs text-gray-400 mt-1 block">2 hours ago</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Sidebar Ad */}
                        <AdBanner size="rectangle" />
                    </aside>
                </div>

                {/* 6. Bottom Newsletter Section */}
                <div className="mt-20 py-20 bg-gray-900 relative overflow-hidden rounded-3xl mx-4 lg:mx-0">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-green-900/20 to-transparent pointer-events-none"></div>
                    <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-2xl mb-6 shadow-lg shadow-green-500/20 transform -rotate-3">
                            <Mail className="text-white w-8 h-8" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
                            Power Up Your Inbox
                        </h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Join 50,000+ energy professionals. Get the latest insights on solar upgrades, battery tech, and grid pricing delivered weekly.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <input type="email" placeholder="Enter your email address" className="flex-1 bg-white/10 border border-white/10 text-white placeholder-gray-500 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 backdrop-blur-sm transition-all" />
                            <button className="bg-green-500 text-white font-bold px-8 py-4 rounded-xl hover:bg-green-400 transform hover:scale-105 transition-all shadow-lg shadow-green-500/25">
                                Subscribe
                            </button>
                        </div>
                        <p className="text-gray-600 text-sm mt-6">No spam, unsubscribe anytime.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
