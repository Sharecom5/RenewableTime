import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';

const HeroSection = ({ post }) => {
    if (!post) return null;

    return (
        <section className="relative mb-12 rounded-3xl overflow-hidden shadow-2xl group h-[500px]">
            <div className="absolute inset-0 w-full h-full">
                <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            </div>

            <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
                <div className="glass-panel p-6 md:p-8 rounded-2xl max-w-4xl transform transition-transform duration-500 group-hover:-translate-y-2">
                    <span className="inline-block bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 shadow-lg">
                        {post.category}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight drop-shadow-sm text-white">
                        <Link to={`/article/${post.id}`} className="hover:text-green-300 transition-colors">
                            {post.title}
                        </Link>
                    </h1>
                    <p className="text-gray-200 text-lg md:text-xl line-clamp-2 mb-6 font-medium">
                        {post.excerpt}
                    </p>

                    <div className="flex items-center gap-6 text-sm font-medium text-gray-300 border-t border-white/20 pt-4">
                        <span className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-gray-400 overflow-hidden"><img src={`https://ui-avatars.com/api/?name=${post.author}&background=random`} alt="" /></div> {post.author}</span>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-green-400" />
                            <span>{post.date}</span>
                        </div>
                        <Link to={`/article/${post.id}`} className="ml-auto bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded-full flex items-center gap-2 transition-all shadow-lg hover:shadow-green-500/30">
                            Read Story <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

import PropTypes from 'prop-types';

HeroSection.propTypes = {
    post: PropTypes.shape({
        id: PropTypes.number.isRequired,
        title: PropTypes.string.isRequired,
        excerpt: PropTypes.string.isRequired,
        category: PropTypes.string.isRequired,
        author: PropTypes.string.isRequired,
        date: PropTypes.string.isRequired,
        image: PropTypes.string.isRequired,
    }),
};

export default HeroSection;
