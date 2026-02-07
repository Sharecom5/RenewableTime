import React from 'react';
import { useParams } from 'react-router-dom';
import { POSTS } from '../data/mockData';
import NewsCard from '../components/news/NewsCard';
import AdBanner from '../components/common/AdBanner';

const Category = () => {
    const { id } = useParams();

    // Format category name from ID (e.g. "solar-energy" -> "Solar Energy")
    const categoryName = id
        ? id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        : 'All News';

    // Filter posts (loose matching for mock data)
    const categoryPosts = id
        ? POSTS.filter(post => post.category.toLowerCase().includes(id.split('-')[0]))
        : POSTS;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <header className="mb-12 text-center">
                <span className="text-yellow-500 font-bold tracking-wider uppercase text-sm mb-2 block">Category</span>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">{categoryName}</h1>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Latest updates and breaking news in the world of {categoryName}.
                </p>
            </header>

            <AdBanner size="leaderboard" className="mb-12 hidden md:flex" />

            {categoryPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categoryPosts.map(post => (
                        <NewsCard key={post.id} post={post} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-xl text-gray-500">No articles found in this category.</p>
                </div>
            )}

            {/* Pagination Mock */}
            <div className="mt-16 flex justify-center gap-2">
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800">1</button>
                <button className="px-4 py-2 bg-yellow-500 text-white rounded-lg">2</button>
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800">3</button>
                <span className="px-4 py-2 text-gray-400">...</span>
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800">Next</button>
            </div>
        </div>
    );
};

export default Category;
