import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

const NewsCard = ({ post, compact = false }) => {
    return (
        <div className="group flex flex-col h-full overflow-hidden bg-white dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <Link to={`/article/${post.id}`} className="relative overflow-hidden aspect-video">
                <img
                    src={post.image} // In real app, use optimized image component
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3 bg-gradient-to-r from-blue-600 to-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide shadow-md">
                    {post.category}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </Link>

            <div className="p-5 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3 font-medium">
                    <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-green-500" />
                        <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-blue-500" />
                        <span>{post.readTime}</span>
                    </div>
                </div>

                <Link to={`/article/${post.id}`}>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                        {post.title}
                    </h3>
                </Link>

                {!compact && (
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-4 flex-grow leading-relaxed">
                        {post.excerpt}
                    </p>
                )}

                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-gray-200 overflow-hidden"><img src={`https://ui-avatars.com/api/?name=${post.author}&background=random`} alt="" /></div>
                        {post.author}
                    </span>
                    <Link to={`/article/${post.id}`} className="flex items-center gap-1 text-sm font-bold text-green-600 hover:text-green-700 dark:text-green-500 dark:hover:text-green-400 group/link">
                        Read More <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

import PropTypes from 'prop-types';

NewsCard.propTypes = {
    post: PropTypes.shape({
        id: PropTypes.number.isRequired,
        title: PropTypes.string.isRequired,
        excerpt: PropTypes.string.isRequired,
        category: PropTypes.string.isRequired,
        author: PropTypes.string.isRequired,
        date: PropTypes.string.isRequired,
        readTime: PropTypes.string.isRequired,
        image: PropTypes.string.isRequired,
    }).isRequired,
    compact: PropTypes.bool,
};

export default NewsCard;
