'use client';
import React from 'react';
import Link from 'next/link';
import { Calendar, Share2, Bookmark, MessageSquare, Clock } from 'lucide-react';
import AdBanner from '../../components/ads/AdBanner';

export default function ArticleView({ post }) {
    const imageUrl = post.image?.url || post.image;
    const formattedDate = new Date(post.publishedAt || post.date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    return (
        <main className="news-container py-12 animate-fade-in">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-12">
                <Link href="/" className="hover:text-brand-red transition-colors">Home</Link>
                <span className="opacity-30">/</span>
                <Link href={`/${post.category?.toLowerCase()}`} className="hover:text-brand-red transition-colors">{post.category}</Link>
                <span className="opacity-30">/</span>
                <span className="text-gray-900 dark:text-gray-100 truncate max-w-[150px]">{post.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                {/* Main Content Area */}
                <article className="lg:col-span-8">
                    {/* Category Label */}
                    <div className="mb-6">
                        <span className="badge-red text-[11px] shadow-xl shadow-brand-red/10 animate-fade-in">
                            {post.category}
                        </span>
                    </div>

                    <h1 className="font-serif font-black text-4xl md:text-6xl text-gray-900 dark:text-white mb-10 leading-[1.05] tracking-tight">
                        {post.title}
                    </h1>

                    {/* Author & Meta */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center border-y border-gray-100 dark:border-white/5 py-8 mb-12">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-gradient-to-br from-brand-red to-red-900 rounded-2xl flex items-center justify-center text-white font-serif italic text-2xl shadow-lg border border-white/20">
                                M
                            </div>
                            <div>
                                <span className="block text-sm font-black text-gray-900 dark:text-white uppercase tracking-widest">Mirror News Desk</span>
                                <div className="flex items-center gap-2 mt-1">
                                    <Clock className="w-3.5 h-3.5 text-brand-red" />
                                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">6 min read</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-start md:justify-end items-center gap-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>{formattedDate}</span>
                            </div>
                            <div className="flex gap-3">
                                <button className="p-2.5 bg-gray-50 dark:bg-white/5 rounded-xl hover:text-brand-red transition-all duration-300"><Share2 className="w-4 h-4" /></button>
                                <button className="p-2.5 bg-gray-50 dark:bg-white/5 rounded-xl hover:text-brand-red transition-all duration-300"><Bookmark className="w-4 h-4" /></button>
                            </div>
                        </div>
                    </div>

                    {/* Featured Image */}
                    <div className="mb-12 relative group">
                        <div className="absolute inset-0 bg-brand-red opacity-0 group-hover:opacity-10 transition-opacity duration-700 rounded-[2.5rem]"></div>
                        <img
                            src={imageUrl}
                            alt={post.image?.alt || post.title}
                            className="w-full rounded-[2.5rem] shadow-2xl object-cover aspect-[16/10]"
                        />
                        {post.image?.caption && (
                            <div className="mt-4 px-6 text-center border-l-2 border-brand-red ml-4 italic text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-white/5 py-3 rounded-r-2xl">
                                <span dangerouslySetInnerHTML={{ __html: post.image.caption }} />
                            </div>
                        )}
                    </div>

                    {/* Article Body */}
                    <div className="article-body-container">
                        <div
                            className="text-gray-800 dark:text-gray-200"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />
                    </div>

                    {/* Tags & Engagement */}
                    <div className="mt-16 pt-10 border-t border-gray-100 dark:border-white/5 flex flex-wrap items-center justify-between gap-6">
                        <div className="flex flex-wrap gap-3">
                            {['Exclusive', 'Insight', 'MirrorInvestigation'].map(tag => (
                                <span key={tag} className="px-5 py-2 bg-gray-50 dark:bg-white/5 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-brand-red hover:text-white transition-all duration-300 animate-fade-in pointer-events-none">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                        <button className="flex items-center gap-3 px-8 py-3 bg-brand-red text-white rounded-full font-black text-[11px] uppercase tracking-widest shadow-xl shadow-brand-red/20 transition-all duration-300 hover:scale-[1.05]">
                            <MessageSquare className="w-4 h-4" />
                            Leave a comment
                        </button>
                    </div>

                    <div className="mt-16">
                        <AdBanner size="leaderboard" position="article-bottom" />
                    </div>
                </article>

                {/* Vertical Sidebar */}
                <aside className="lg:col-span-4 space-y-12">
                    <div className="sticky top-28 space-y-12">
                        <div className="p-8 premium-card bg-brand-red text-white">
                            <h4 className="font-serif font-black text-2xl mb-4 italic">Analysis Direct to Inbox.</h4>
                            <p className="text-sm opacity-80 leading-relaxed font-bold">Join 50k+ readers who start their day with Mirror Insights.</p>
                            <button className="mt-6 w-full py-4 bg-white text-brand-red rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-xl">Subscribe Now</button>
                        </div>
                        <AdBanner size="rectangle" position="sidebar-mid" />
                        <div className="bg-gray-50 dark:bg-white/[0.02] p-8 rounded-[2rem] border border-gray-100 dark:border-white/5">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6">Popular Stories</h4>
                            <div className="space-y-6">
                                {/* Placeholder for related - can be connected later */}
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex gap-4 group">
                                        <div className="w-2 h-2 rounded-full bg-brand-red mt-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <div className="text-sm font-serif font-bold text-gray-900 dark:text-white group-hover:text-brand-red transition-all">Digital Sovereignty: Why India's AI Moment is Here.</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    );
}
