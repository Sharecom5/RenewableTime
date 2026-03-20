import React from 'react';
import Link from 'next/link';
import { TrendingUp, ArrowRight } from 'lucide-react';
import PropTypes from 'prop-types';

const TrendingSidebar = ({ posts }) => {
    return (
        <div className="bg-white dark:bg-[#151515] rounded-[2rem] p-8 border border-gray-100 dark:border-white/5 shadow-sm">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-50 dark:border-white/10">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-brand-red/10 rounded-xl">
                        <TrendingUp className="text-brand-red w-5 h-5" />
                    </div>
                    <h3 className="font-serif font-black text-xl text-gray-900 dark:text-white">Trending</h3>
                </div>
                <Link href="/trending" className="group">
                    <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-brand-red transition-colors" />
                </Link>
            </div>

            <div className="flex flex-col gap-8">
                {(posts || []).map((post, index) => {
                    const slug = post.slug || post._id || post.id;
                    return (
                        <div key={post._id || post.id} className="group flex items-start gap-5">
                            <span className="font-serif font-black text-4xl text-gray-100 dark:text-white/5 group-hover:text-brand-red/20 transition-all duration-500 min-w-[2.5rem]">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <div className="flex flex-col gap-2">
                                <Link href={`/${post.category?.toLowerCase()}`} className="text-[9px] font-black text-brand-red uppercase tracking-widest hover:underline">
                                    {post.category}
                                </Link>
                                <Link href={`/${slug}`}>
                                    <h4 className="font-serif font-bold text-[15px] text-gray-900 dark:text-gray-100 leading-[1.3] group-hover:text-brand-red transition-all duration-300">
                                        {post.title}
                                    </h4>
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

TrendingSidebar.propTypes = {
    posts: PropTypes.array,
};

export default TrendingSidebar;
