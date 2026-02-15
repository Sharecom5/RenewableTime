import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

const FeaturedGrid = ({ mainPost, sidePosts }) => {
    if (!mainPost) return null;

    const mainSlug = mainPost.slug || mainPost._id || mainPost.id;
    const mainImageUrl = mainPost.image?.url || mainPost.image;
    const mainDate = mainPost.publishedAt ? new Date(mainPost.publishedAt).toLocaleDateString() : mainPost.date;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12 items-start">
            {/* 1. Primary Feature (Column 1 & 2) */}
            <div className="lg:col-span-2 group">
                <Link to={`/news/${mainSlug}`} className="block overflow-hidden rounded-xl mb-4 relative aspect-[16/10] shadow-sm">
                    <img
                        src={mainImageUrl}
                        alt={mainPost.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                        <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-tighter">
                            {mainPost.category}
                        </span>
                    </div>
                </Link>
                <Link to={`/news/${mainSlug}`}>
                    <h1 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-gray-900 dark:text-white leading-[1.1] mb-3 hover:text-red-600 transition-colors tracking-tight">
                        {mainPost.title}
                    </h1>
                </Link>
                <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 mb-4 leading-relaxed font-medium">
                    {mainPost.excerpt}
                </p>
                <div className="flex items-center gap-3 text-[10px] font-bold text-gray-400 uppercase tracking-wide border-t border-gray-100 dark:border-gray-800 pt-3">
                    <span className="text-red-600">By {mainPost.author}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span>{mainDate}</span>
                </div>
            </div>

            {/* 2. Secondary Stack (Column 3) */}
            <div className="lg:col-span-1 border-x border-gray-100 dark:border-gray-800 px-0 lg:px-6 flex flex-col gap-8">
                {sidePosts.slice(0, 2).map((post) => {
                    const slug = post.slug || post._id || post.id;
                    return (
                        <div key={slug} className="group">
                            <span className="text-[10px] font-bold text-red-600 uppercase mb-2 block tracking-tight">{post.category}</span>
                            <Link to={`/news/${slug}`}>
                                <h3 className="text-base font-bold text-gray-900 dark:text-white leading-tight mb-2 group-hover:text-red-600 transition-colors tracking-tight">
                                    {post.title}
                                </h3>
                            </Link>
                            <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-2 leading-relaxed">
                                {post.excerpt}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* 3. Quick List (Column 4) */}
            <div className="lg:col-span-1 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-100 dark:border-gray-800 pb-2">Quick Read</h4>
                {sidePosts.slice(2).concat(sidePosts.slice(0, 1)).map((post, i) => {
                    const slug = post.slug || post._id || post.id;
                    return (
                        <Link key={slug + i} to={`/news/${slug}`} className="block group border-b border-gray-50 dark:border-gray-800/50 pb-3 last:border-0">
                            <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 leading-snug group-hover:text-red-500 transition-colors">
                                {post.title}
                            </h4>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

FeaturedGrid.propTypes = {
    mainPost: PropTypes.object,
    sidePosts: PropTypes.array
};

export default FeaturedGrid;
