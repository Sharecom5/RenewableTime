'use client';
import React from 'react';
import Link from 'next/link';
import NewsCard from '../../components/news/NewsCard';
import AdBanner from '../../components/ads/AdBanner';

export default function CategoryView({ category, posts }) {
    const categoryName = category.name;

    return (
        <main className="news-container py-16 animate-fade-in">
            <header className="mb-20 text-center">
                <div className="flex items-center justify-center gap-4 mb-6">
                    <div className="h-[1px] w-12 bg-brand-red"></div>
                    <span className="text-brand-red font-black tracking-[0.4em] uppercase text-[10px]">Destination Hub</span>
                    <div className="h-[1px] w-12 bg-brand-red"></div>
                </div>
                <h1 className="font-serif text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 tracking-tight leading-none uppercase">
                    {categoryName}
                </h1>
                <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-bold uppercase tracking-widest text-[11px] mb-10">
                    Essential updates, deep analysis, and breaking context from the world of {categoryName}.
                </p>

                <div className="flex justify-center">
                    <AdBanner size="leaderboard" position="category-top" />
                </div>
            </header>

            {posts.length > 0 ? (
                <div className="space-y-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {posts.slice(0, 6).map(post => (
                            <NewsCard key={post._id || post.id} post={post} variant="default" />
                        ))}
                    </div>

                    {/* Premium Breakout Section */}
                    {posts.length > 6 && (
                        <div className="py-16 border-y border-gray-100 dark:border-white/5 my-20">
                            <AdBanner size="leaderboard" position="leaderboard" />
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {posts.slice(6).map(post => (
                            <NewsCard key={post._id || post.id} post={post} variant="default" />
                        ))}
                    </div>

                    {/* Pagination or Footer */}
                    <div className="pt-20 border-t border-gray-100 dark:border-white/5 text-center">
                        <div className="inline-block p-1 bg-gray-50 dark:bg-white/5 rounded-full">
                            <button className="px-8 py-3 bg-white dark:bg-black font-black text-[10px] uppercase tracking-widest rounded-full shadow-sm">Load More Stories</button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="text-center py-32 premium-card bg-gray-50/50 dark:bg-white/[0.02]">
                    <div className="w-20 h-20 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8">
                        <span className="text-4xl text-gray-300 italic font-serif">?</span>
                    </div>
                    <p className="text-2xl text-gray-400 font-serif font-black mb-6">Our archives are quiet right now.</p>
                    <Link href="/" className="px-10 py-4 bg-brand-red text-white rounded-full font-black text-[11px] uppercase tracking-widest shadow-xl shadow-brand-red/20 inline-block hover:scale-[1.05] transition-all">
                        Return Home
                    </Link>
                </div>
            )}
        </main>
    );
}
