import React from 'react';
import Link from 'next/link';
import PropTypes from 'prop-types';

const FeaturedGrid = ({ mainPost, sidePosts }) => {
    if (!mainPost) return null;

    const mainSlug = mainPost.slug || mainPost._id || mainPost.id;
    const mainImageUrl = mainPost.image?.url || mainPost.image;
    const mainDate = mainPost.publishedAt ? new Date(mainPost.publishedAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    }) : mainPost.date;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 animate-fade-in">
            {/* 1. Mega Feature (6 Columns) */}
            <div className="lg:col-span-6 group">
                <Link href={`/${mainSlug}`} className="block relative aspect-[16/10] overflow-hidden rounded-[2.5rem] shadow-2xl news-image-container">
                    <img
                        src={mainImageUrl}
                        alt={mainPost.title}
                        fetchPriority="high"
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-8 flex flex-col justify-end">
                        <span className="badge-red w-fit mb-4 shadow-lg">
                            {mainPost.category}
                        </span>
                        <h1 className="text-3xl md:text-5xl font-serif font-black text-white leading-[1.05] tracking-tight mb-4 group-hover:text-brand-red transition-colors duration-300">
                            {mainPost.title}
                        </h1>
                        <p className="text-gray-300 text-sm md:text-base line-clamp-2 max-w-xl font-medium mb-6">
                            {mainPost.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                            <span className="text-white">By {mainPost.author}</span>
                            <span className="w-1.5 h-1.5 bg-brand-red rounded-full"></span>
                            <span>{mainDate}</span>
                        </div>
                    </div>
                </Link>
            </div>

            {/* 2. Side Features (3 Columns) */}
            <div className="lg:col-span-3 flex flex-col gap-6">
                {sidePosts.slice(0, 2).map((post) => {
                    const slug = post.slug || post._id || post.id;
                    const imageUrl = post.image?.url || post.image;
                    return (
                        <div key={slug} className="group flex flex-col premium-card p-4 h-full">
                            <Link href={`/${slug}`} className="block relative aspect-video overflow-hidden rounded-2xl mb-4 news-image-container shadow-sm">
                                <img
                                    src={imageUrl}
                                    alt={post.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-3 left-3">
                                    <span className="badge-red text-[8px]">
                                        {post.category}
                                    </span>
                                </div>
                            </Link>
                            <Link href={`/${slug}`}>
                                <h3 className="font-serif font-black text-lg text-gray-900 dark:text-white leading-tight group-hover:text-brand-red transition-all duration-300 line-clamp-3">
                                    {post.title}
                                </h3>
                            </Link>
                        </div>
                    );
                })}
            </div>

            {/* 3. News Pulse (3 Columns) */}
            <div className="lg:col-span-3 bg-white dark:bg-[#151515] p-6 rounded-[2rem] border border-gray-100 dark:border-white/5 shadow-sm">
                <div className="flex items-center gap-2 mb-6 pb-2 border-b border-gray-50 dark:border-white/10 uppercase tracking-[0.2em] text-[10px] font-black text-gray-400">
                    <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse"></span>
                    Quick Read
                </div>
                <div className="space-y-6">
                    {sidePosts.slice(2, 6).map((post, i) => {
                        const slug = post.slug || post._id || post.id;
                        return (
                            <Link key={slug + i} href={`/${slug}`} className="block group border-b border-gray-50 dark:border-white/5 pb-4 last:border-0 last:pb-0">
                                <h4 className="font-serif font-bold text-sm text-gray-800 dark:text-gray-200 leading-snug group-hover:text-brand-red transition-all duration-300">
                                    {post.title}
                                </h4>
                                <div className="mt-2 text-[9px] font-bold text-gray-400 uppercase tracking-widest">{post.category}</div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

FeaturedGrid.propTypes = {
    mainPost: PropTypes.object,
    sidePosts: PropTypes.array
};

export default FeaturedGrid;
