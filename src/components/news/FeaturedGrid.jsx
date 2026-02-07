import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

const FeaturedGrid = ({ mainPost, sidePosts }) => {
    if (!mainPost) return null;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Main Featured Article (Left 2/3) - Now using a 2-col span */}
            <div className="lg:col-span-2 relative group overflow-hidden rounded-2xl h-[400px] lg:h-[500px] shadow-lg">
                <img
                    src={mainPost.image}
                    alt={mainPost.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full z-10">
                    <span className="inline-block bg-green-600 text-white text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-wider mb-3 shadow-md">
                        {mainPost.category}
                    </span>
                    <Link to={`/article/${mainPost.id}`}>
                        <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 leading-tight drop-shadow-md hover:text-green-300 transition-colors">
                            {mainPost.title}
                        </h1>
                    </Link>
                    <p className="text-gray-200 text-lg line-clamp-2 md:w-3/4 mb-4 hidden md:block drop-shadow-sm font-medium">
                        {mainPost.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-300 font-medium border-t border-white/20 pt-4 mt-4 w-fit">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gray-400 overflow-hidden border border-white/30"><img src={`https://ui-avatars.com/api/?name=${mainPost.author}&background=random`} alt="" /></div>
                            <span>{mainPost.author}</span>
                        </div>
                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                        <span>{mainPost.date}</span>
                    </div>
                </div>
            </div>

            {/* Side List (Right 1/3) - Vertical Stack of 3 items */}
            <div className="lg:col-span-1 flex flex-col gap-4 h-full">
                {sidePosts.map((post, index) => (
                    <Link key={post.id} to={`/article/${post.id}`} className="group flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700 flex-1 items-center">
                        <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden relative shadow-inner">
                            <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="flex flex-col justify-center h-full">
                            <span className="text-[10px] font-bold text-green-600 dark:text-green-400 uppercase mb-1 tracking-wider">
                                {post.category}
                            </span>
                            <h3 className="font-bold text-gray-900 dark:text-white leading-tight line-clamp-2 text-sm md:text-base group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                                {post.title}
                            </h3>
                            <span className="text-[10px] text-gray-500 mt-2 flex items-center gap-1">
                                {post.readTime}
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

FeaturedGrid.propTypes = {
    mainPost: PropTypes.object,
    sidePosts: PropTypes.array
};

export default FeaturedGrid;
