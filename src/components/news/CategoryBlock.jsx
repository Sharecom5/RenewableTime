import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import NewsCard from './NewsCard';
import PropTypes from 'prop-types';

const CategoryBlock = ({ category, posts }) => {
    return (
        <section className="mb-24 animate-fade-in">
            <div className="flex items-center justify-between mb-10 pb-4 border-b border-gray-100 dark:border-white/5">
                <div className="flex items-center gap-4">
                    <div className="w-1.5 h-8 bg-brand-red rounded-full"></div>
                    <h2 className="font-serif font-black text-3xl md:text-4xl text-gray-900 dark:text-white tracking-tight">
                        {category}
                    </h2>
                </div>
                <Link
                    href={`/${category.toLowerCase().replace(/ /g, '-')}`}
                    className="group flex items-center gap-2 text-[10px] font-black text-gray-400 hover:text-brand-red transition-all duration-300 uppercase tracking-[0.2em]"
                >
                    View All <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {(posts || []).map(post => (
                    <NewsCard
                        key={post._id || post.id}
                        post={post}
                        variant="default"
                        className="h-full"
                    />
                ))}
            </div>
        </section>
    );
};

CategoryBlock.propTypes = {
    category: PropTypes.string.isRequired,
    posts: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default CategoryBlock;
