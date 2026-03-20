import React from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import PropTypes from 'prop-types';

const NewsCard = ({ post, variant = 'default', className = '' }) => {
    const postId = post._id || post.id;
    const postSlug = post.slug || postId;
    const imageUrl = post.image?.url || post.image;
    const formattedDate = post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    }) : post.date;

    // Variant Styles
    const isLead = variant === 'lead';
    const isHorizontal = variant === 'horizontal';
    const isCompact = variant === 'compact';
    const isTextOnly = variant === 'text-only';
    const isSidebar = variant === 'sidebar';

    if (isTextOnly) {
        return (
            <div className={clsx("group border-b border-gray-100 dark:border-white/10 py-4 last:border-0", className)}>
                <Link href={`/${post.category?.toLowerCase()}`} className="text-[10px] font-black text-brand-red uppercase tracking-widest mb-1.5 block hover:underline">
                    {post.category}
                </Link>
                <Link href={`/${postSlug}`}>
                    <h3 className="font-serif font-black text-lg text-gray-900 dark:text-gray-100 leading-[1.15] group-hover:text-brand-red transition-all duration-300">
                        {post.title}
                    </h3>
                </Link>
                <div className="mt-2 text-[10px] text-gray-500 font-bold uppercase tracking-wider">{formattedDate}</div>
            </div>
        );
    }

    if (isSidebar) {
        return (
            <div className={clsx("group flex gap-4 py-4 border-b border-gray-100 dark:border-white/5 last:border-0", className)}>
                <div className="flex-1 min-w-0">
                    <Link href={`/${postSlug}`}>
                        <h4 className="font-serif font-bold text-sm text-gray-900 dark:text-white leading-snug group-hover:text-brand-red transition-colors line-clamp-2">
                            {post.title}
                        </h4>
                    </Link>
                    <span className="text-[10px] text-gray-500 mt-2 block font-sans font-bold uppercase tracking-wider">{formattedDate}</span>
                </div>
                {imageUrl && (
                    <Link href={`/${postSlug}`} className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800 news-image-container shadow-sm">
                        <img
                            src={imageUrl}
                            alt={post.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                        />
                    </Link>
                )}
            </div>
        );
    }

    if (isHorizontal) {
        return (
            <div className={clsx("group flex flex-col md:flex-row gap-6 mb-8 items-start animate-fade-in", className)}>
                {imageUrl && (
                    <Link href={`/${postSlug}`} className="w-full md:w-[40%] aspect-[16/10] overflow-hidden rounded-2xl flex-shrink-0 bg-gray-100 dark:bg-gray-800 news-image-container shadow-lg">
                        <img
                            src={imageUrl}
                            alt={post.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                        />
                    </Link>
                )}
                <div className="flex-1 min-w-0 py-2">
                    <Link href={`/${post.category?.toLowerCase()}`} className="badge-red mb-3 inline-block">
                        {post.category}
                    </Link>
                    <Link href={`/${postSlug}`}>
                        <h3 className="font-serif font-black text-2xl md:text-3xl text-gray-900 dark:text-gray-100 leading-[1.1] mb-3 group-hover:text-brand-red transition-all duration-300">
                            {post.title}
                        </h3>
                    </Link>
                    <p className="text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed font-sans mb-4 text-sm md:text-base">
                        {post.excerpt}
                    </p>
                    <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                        <span>{formattedDate}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-brand-red">{post.author}</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={clsx(
            "group flex flex-col bg-white dark:bg-[#151515] p-4 rounded-3xl border border-gray-100 dark:border-white/5 transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200 dark:hover:shadow-black/50 animate-fade-in",
            className
        )}>
            {imageUrl && (
                <Link href={`/${postSlug}`} className={clsx("block overflow-hidden rounded-2xl mb-5 relative bg-gray-100 dark:bg-gray-800 news-image-container shadow-md", isLead ? "aspect-[16/9]" : "aspect-[3/2]")}>
                    <img
                        src={imageUrl}
                        alt={post.title}
                        fetchPriority={isLead ? "high" : "auto"}
                        loading={isLead ? "eager" : "lazy"}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                        <span className="badge-red shadow-lg">
                            {post.category}
                        </span>
                    </div>
                </Link>
            )}

            <div className="flex flex-col flex-grow px-2">
                <Link href={`/${postSlug}`}>
                    <h3 className={clsx(
                        "font-serif font-black text-gray-900 dark:text-white mb-3 leading-[1.15] hover:text-brand-red transition-all duration-300",
                        isLead ? "text-3xl md:text-4xl" : "text-xl"
                    )}>
                        {post.title}
                    </h3>
                </Link>

                <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 mb-5 leading-relaxed font-sans">
                    {post.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-gray-50 dark:border-white/5 pt-4 text-[10px] font-black uppercase tracking-widest text-gray-500">
                    <span>{formattedDate}</span>
                    <span className="text-brand-red">{post.author}</span>
                </div>
            </div>
        </div>
    );
};

NewsCard.propTypes = {
    post: PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        _id: PropTypes.string,
        title: PropTypes.string,
        excerpt: PropTypes.string,
        category: PropTypes.string,
        author: PropTypes.string,
        date: PropTypes.string,
        publishedAt: PropTypes.string,
        image: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
        slug: PropTypes.string,
    }).isRequired,
    variant: PropTypes.oneOf(['default', 'lead', 'horizontal', 'compact', 'text-only', 'sidebar']),
    className: PropTypes.string,
};

export default NewsCard;
