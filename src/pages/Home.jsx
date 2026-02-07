import React from 'react';
import HeroSection from '../components/news/HeroSection';
import NewsCard from '../components/news/NewsCard';
import TrendingSidebar from '../components/news/TrendingSidebar';
import CategoryBlock from '../components/news/CategoryBlock';
import AdBanner from '../components/common/AdBanner';
import { POSTS, TRENDING_POSTS } from '../data/mockData';
import { Mail } from 'lucide-react';

import FeaturedGrid from '../components/news/FeaturedGrid';

const Home = () => {
    // 1. Get Featured Post
    const featuredPost = POSTS.find(p => p.featured) || POSTS[0];
    const usedIds = new Set([featuredPost.id]);

    // 2. Get Side Posts (3 items), excluding used
    const sidePosts = POSTS.filter(p => !usedIds.has(p.id)).slice(0, 3);
    sidePosts.forEach(p => usedIds.add(p.id));

    // 3. Get Latest News (6 items), excluding used
    const latestNews = POSTS.filter(p => !usedIds.has(p.id)).slice(0, 6);
    latestNews.forEach(p => usedIds.add(p.id));

    // 4. Helper for Category Blocks, excluding used
    const getCategoryPosts = (catName) => POSTS.filter(p => p.category === catName && !usedIds.has(p.id)).slice(0, 4);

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
                    <span className="font-bold text-green-400 whitespace-nowrap">LIVE GRID STATUS:</span>
                    <div className="flex gap-8 animate-marquee whitespace-nowrap">
                        <span>Solar Output: <span className="text-green-400">High (8.2 GW)</span></span>
                        <span>Wind Generation: <span className="text-blue-400">Moderate (4.1 GW)</span></span>
                        <span>Grid Load: <span className="text-yellow-400">Stable (82%)</span></span>
                        <span>Carbon Intensity: <span className="text-green-400">Low (120g/kWh)</span></span>
                    </div>
                </div>

                {/* 2. Featured Grid Section (New Compact Layout) */}
                <FeaturedGrid mainPost={featuredPost} sidePosts={sidePosts} />

                {/* 5. Top Ad Banner */}
                <AdBanner size="leaderboard" className="hidden md:flex" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Main Content Column */}
                    <div className="lg:col-span-8">

                        {/* 3. Latest News Grid */}
                        <section className="mb-16">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 border-l-4 border-green-500 pl-4 flex items-center gap-2">
                                Latest News <span className="h-1 w-20 bg-gray-200 dark:bg-gray-700 rounded-full ml-4"></span>
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {latestNews.map(post => (
                                    <NewsCard key={post.id} post={post} />
                                ))}
                            </div>
                        </section>

                        {/* Ad Between Rows */}
                        <AdBanner size="fluid" className="my-12" />

                        {/* 6. Category Section Blocks */}
                        <CategoryBlock category="Solar Energy" posts={getCategoryPosts("Solar Energy")} />
                        <CategoryBlock category="EV & Battery" posts={getCategoryPosts("EV & Battery")} />

                    </div>

                    {/* 4. Right Sidebar */}
                    <aside className="lg:col-span-4 space-y-8">
                        {/* Trending */}
                        <TrendingSidebar posts={TRENDING_POSTS} />

                        {/* Sidebar Ad */}
                        <AdBanner size="rectangle" />

                        {/* Newsletter Widget */}
                        <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl p-6 border border-green-100 dark:border-gray-700 shadow-lg">
                            <Mail className="w-8 h-8 text-green-600 dark:text-green-500 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Energy Briefing</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                                Subscribe to our weekly newsletter for the most important energy news.
                            </p>
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 mb-3 focus:ring-2 focus:ring-green-500 transition-all outline-none"
                            />
                            <button className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold py-3 rounded-lg transition-all shadow-md hover:shadow-green-500/20">
                                Subscribe
                            </button>
                        </div>
                    </aside>
                </div>

                {/* 7. Newsletter Section (Wide) */}
                <section className="bg-gray-900 text-white rounded-3xl p-12 text-center my-16 relative overflow-hidden group">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] group-hover:opacity-30 transition-opacity duration-1000"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-green-900/50 to-blue-900/50 opacity-50"></div>
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the Energy Revolution</h2>
                        <p className="text-gray-300 mb-8 text-lg">Get daily updates on solar, wind, and grid technology breakthroughs.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="px-6 py-3 rounded-full text-gray-900 w-full sm:w-80 outline-none focus:ring-4 focus:ring-green-500/50"
                            />
                            <button className="bg-white text-green-700 hover:bg-green-50 font-bold px-8 py-3 rounded-full transition-transform hover:scale-105 shadow-xl">
                                Subscribe Now
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Home;
