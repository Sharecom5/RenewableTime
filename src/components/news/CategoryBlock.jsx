import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import NewsCard from './NewsCard';

const CategoryBlock = ({ category, posts }) => {
    return (
        <section className="mb-16">
            <div className="flex justify-between items-end mb-8 border-b border-gray-100 dark:border-gray-800 pb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white relative pl-4 border-l-4 border-green-500">
                    {category}
                </h2>
                <Link
                    to={`/category/${category.toLowerCase().replace(/ /g, '-')}`}
                    className="group flex items-center gap-1 text-sm font-bold text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400 transition-colors"
                >
                    View All <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {posts.map(post => (
                    <NewsCard key={post.id} post={post} compact={true} />
                ))}
            </div>
        </section>
    );
};

import PropTypes from 'prop-types';

CategoryBlock.propTypes = {
    category: PropTypes.string.isRequired,
    posts: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default CategoryBlock;
