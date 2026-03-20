import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { postService, categoryService } from '../services/api';
import { normalizeWpPosts } from '../utils/wpHelpers';
import NewsCard from '../components/news/NewsCard';
import AdBanner from '../components/ads/AdBanner';
import { Helmet } from 'react-helmet-async';
import { Loader2 } from 'lucide-react';
import { getKeywords } from '../config/seo';

const Category = () => {
    const { id: categorySlug } = useParams();
    const [posts, setPosts] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    const [categoryName, setCategoryName] = React.useState(
        categorySlug ? categorySlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'News'
    );

    React.useEffect(() => {
        const fetchCategoryAndPosts = async () => {
            try {
                setLoading(true);
                // 1. Resolve slug to ID
                const catRes = await categoryService.getBySlug(categorySlug);
                const category = Array.isArray(catRes.data) ? catRes.data[0] : catRes.data;

                if (category && category.id) {
                    setCategoryName(category.name);
                    // 2. Fetch posts by ID
                    const postsRes = await postService.getAll(category.id);
                    setPosts(normalizeWpPosts(postsRes.data));
                } else {
                    // Fallback or handle missing category
                    setError('Category not found');
                }
            } catch (err) {
                console.error('Error fetching category/posts:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (categorySlug) {
            fetchCategoryAndPosts();
        }
    }, [categorySlug]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
            <Helmet>
                <title>{categoryName} - Latest News & Updates | The Bharat Mirror</title>
                <meta name="description" content={`Stay updated with the latest ${categoryName} news, breaking stories, and in-depth analysis from India and around the world on The Bharat Mirror.`} />
                <meta name="keywords" content={getKeywords([categoryName, `${categoryName} news`, 'Bharat Mirror', 'India news'])} />
                <link rel="canonical" href={window.location.href} />
            </Helmet>

            <header className="mb-12 text-center">
                <span className="text-brand-red font-bold tracking-wider uppercase text-sm mb-2 block">Category</span>
                <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">{categoryName}</h1>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
                    Latest updates and breaking news in the world of {categoryName}.
                </p>

                {/* Category Top Ad */}
                <AdBanner size="leaderboard" position="category-top" />
            </header>

            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 className="w-12 h-12 text-brand-red animate-spin" />
                </div>
            ) : error ? (
                <div className="text-center py-20 text-brand-red">Error: {error}</div>
            ) : posts.length > 0 ? (
                <div className="space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.slice(0, 6).map(post => (
                            <NewsCard key={post._id || post.id} post={post} />
                        ))}
                    </div>

                    {/* Middle Leaderboard */}
                    {posts.length > 6 && (
                        <AdBanner size="leaderboard" position="leaderboard" />
                    )}

                    {posts.length > 6 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {posts.slice(6).map(post => (
                                <NewsCard key={post._id || post.id} post={post} />
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div className="text-center py-20 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
                    <p className="text-xl text-gray-500 font-bold">No articles found in {categoryName}.</p>
                    <Link to="/" className="mt-4 inline-block text-brand-red font-bold hover:underline">Back to Home</Link>
                </div>
            )}
        </div>
    );
};

export default Category;
