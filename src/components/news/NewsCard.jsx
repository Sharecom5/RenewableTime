import React from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PropTypes from 'prop-types';

const NewsCard = ({ post, variant = 'default', className = '' }) => {
    const postId = post._id || post.id;
    const postSlug = post.slug || postId;
    const imageUrl = post.image?.url || post.image;
    const formattedDate = post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : post.date;

    // Variant Styles
    const isLead = variant === 'lead';
    const isHorizontal = variant === 'horizontal';
    const isCompact = variant === 'compact';
    const isTextOnly = variant === 'text-only';
    const isSidebar = variant === 'sidebar';

    if (isTextOnly) {
        return (
            <div className={clsx("group border-b border-gray-100 dark:border-gray-800 py-3 last:border-0 bg-white dark:bg-transparent", className)}>
                <Link to={`/category/${post.category?.toLowerCase()}`} className="text-[9px] font-bold text-brand-red uppercase tracking-wider mb-1 block hover:underline">
                    {post.category}
                </Link>
                <Link to={`/news/${postSlug}`}>
                    <h3 className="font-serif font-bold text-base text-gray-900 dark:text-gray-100 leading-tight group-hover:text-brand-red transition-colors">
                        {post.title}
                    </h3>
                </Link>
            </div>
        );
    }

    if (isSidebar) {
        return (
            <div className={clsx("group flex gap-3 border-b border-gray-100 dark:border-gray-800 py-3 last:border-0 bg-white dark:bg-transparent", className)}>
                <div className="flex-1 w-0"> {/* w-0 forces flex child to shrink properly */}
                    <Link to={`/news/${postSlug}`}>
                        <h4 className="font-serif font-bold text-sm text-gray-900 dark:text-white leading-snug group-hover:text-brand-red transition-colors line-clamp-2">
                            {post.title}
                        </h4>
                    </Link>
                    <span className="text-[10px] text-gray-400 mt-1 block">{formattedDate}</span>
                </div>
                {imageUrl && (
                    <Link to={`/news/${postSlug}`} className="w-20 h-16 flex-shrink-0 overflow-hidden rounded-sm bg-gray-100">
                        <img src={imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </Link>
                )}
            </div>
        );
    }

    if (isHorizontal) {
        return (
            <div className={clsx("group flex gap-4 border-b border-gray-200 dark:border-gray-800 pb-4 mb-4 items-start bg-white dark:bg-transparent", className)}>
                {imageUrl && (
                    <Link to={`/news/${postSlug}`} className="w-1/3 aspect-[4/3] overflow-hidden rounded-sm flex-shrink-0 bg-gray-100">
                        <img src={imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </Link>
                )}
                <div className="flex-1 w-0">
                    <Link to={`/category/${post.category?.toLowerCase()}`} className="text-[10px] font-bold text-brand-red uppercase tracking-wider mb-1 block">
                        {post.category}
                    </Link>
                    <Link to={`/news/${postSlug}`}>
                        <h3 className="font-serif font-bold text-lg md:text-xl text-gray-900 dark:text-gray-100 leading-tight mb-2 group-hover:text-brand-red transition-colors line-clamp-2">
                            {post.title}
                        </h3>
                    </Link>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed font-sans">
                        {post.excerpt}
                    </p>
                    <span className="text-[10px] text-gray-400 mt-2 block font-sans">{formattedDate}</span>
                </div>
            </div>
        );
    }

    // Default & Lead & Compact (Vertical Layouts)
    return (
        <div className={clsx(
            "group flex flex-col bg-white dark:bg-transparent transition-all duration-300",
            !isCompact && "border-b border-gray-200 dark:border-gray-800 pb-4",
            className
        )}>
            {imageUrl && (
                <Link to={`/news/${postSlug}`} className={clsx("block overflow-hidden rounded-sm mb-3 relative bg-gray-100", isLead ? "aspect-[16/9]" : "aspect-[3/2]")}>
                    <img
                        src={imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {isLead && (
                        <div className="absolute bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent w-full p-4 pt-12">
                            <span className="bg-brand-red text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wide inline-block mb-2">
                                {post.category}
                            </span>
                        </div>
                    )}
                </Link>
            )}

            <div className="flex flex-col flex-grow">
                {!isLead && (
                    <Link to={`/category/${post.category?.toLowerCase()}`} className="text-[10px] font-bold text-brand-red uppercase tracking-wider mb-1 block hover:underline">
                        {post.category}
                    </Link>
                )}

                <Link to={`/news/${postSlug}`}>
                    <h3 className={clsx(
                        "font-serif font-bold text-gray-900 dark:text-white mb-2 leading-tight hover:text-brand-red transition-colors line-clamp-3",
                        isLead ? "text-2xl md:text-3xl" : "text-lg"
                    )}>
                        {post.title}
                    </h3>
                </Link>

                {(!isCompact || isLead) && (
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 mb-3 leading-relaxed font-sans">
                        {post.excerpt}
                    </p>
                )}

                <span className="text-[10px] text-gray-400 mt-auto font-sans font-bold uppercase tracking-wide">
                    {post.author} • {formattedDate}
                </span>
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
