import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, Clock, Share2, ArrowLeft } from 'lucide-react';
import { POSTS, TRENDING_POSTS } from '../data/mockData';
import AdBanner from '../components/common/AdBanner';
import TrendingSidebar from '../components/news/TrendingSidebar';

const Article = () => {
    const { id } = useParams();
    const post = POSTS.find(p => p.id === Number(id)) || POSTS[0];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
                <Link to="/" className="hover:text-yellow-600 transition-colors">Home</Link>
                <span>/</span>
                <Link to={`/category/${post.category.toLowerCase().replace(/ /g, '-')}`} className="hover:text-yellow-600 transition-colors">{post.category}</Link>
                <span>/</span>
                <span className="text-gray-900 dark:text-gray-300 truncate max-w-[200px]">{post.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Main Content */}
                <article className="lg:col-span-8">
                    <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                        {post.title}
                    </h1>

                    <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400 mb-8 border-b border-gray-100 dark:border-gray-800 pb-8">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                                <img src={`https://ui-avatars.com/api/?name=${post.author}&background=random`} alt={post.author} />
                            </div>
                            <div>
                                <span className="block font-medium text-gray-900 dark:text-white">{post.author}</span>
                                <span className="text-xs">Energy Analyst</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{post.readTime}</span>
                        </div>
                    </div>

                    <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
                        <img src={post.image} alt={post.title} className="w-full h-auto object-cover" />
                    </div>

                    <div className="prose prose-lg dark:prose-invert max-w-none">
                        <p className="lead text-xl text-gray-600 dark:text-gray-300 font-medium mb-8 leading-relaxed">
                            {post.excerpt}
                        </p>
                        <p className="mb-6">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                        <p className="mb-6">
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        </p>

                        <AdBanner size="fluid" className="my-10" />

                        <h2 className="text-2xl font-bold mb-4">The Future of Energy</h2>
                        <p className="mb-6">
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                        </p>
                        <blockquote className="border-l-4 border-yellow-500 pl-4 py-2 italic text-gray-700 dark:text-gray-300 my-8 bg-gray-50 dark:bg-gray-800/50 rounded-r-lg">
                            "Renewable energy is not just about saving the planet, it's about creating a sustainable future for our economy and society."
                        </blockquote>
                        <p className="mb-6">
                            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
                        </p>
                    </div>

                    {/* Social Share */}
                    <div className="mt-12 border-t border-gray-100 dark:border-gray-800 pt-8 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className="font-bold text-gray-900 dark:text-white">Share this article:</span>
                            <button className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"><Share2 className="w-4 h-4" /></button>
                        </div>
                        <div className="flex gap-2">
                            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-600 dark:text-gray-400">#Solar</span>
                            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-600 dark:text-gray-400">#Energy</span>
                        </div>
                    </div>

                </article>

                {/* Sidebar */}
                <aside className="lg:col-span-4 space-y-8">
                    <AdBanner size="rectangle" />
                    <TrendingSidebar posts={TRENDING_POSTS} />
                </aside>
            </div>
        </div>
    );
};

export default Article;
