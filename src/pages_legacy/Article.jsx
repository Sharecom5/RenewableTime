import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Share2, Loader2, ArrowLeft } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { postService } from '../services/api';
import { normalizeWpPost } from '../utils/wpHelpers';
import usePosts from '../hooks/usePosts';
import TrendingSidebar from '../components/news/TrendingSidebar';
import AdBanner from '../components/ads/AdBanner';
import { getKeywords } from '../config/seo';

const Article = () => {
    const { id: slug } = useParams();
    const [post, setPost] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    const { posts: allPosts } = usePosts();

    React.useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true);
                const response = await postService.getSingle(slug);
                // WP returns an array when filtering by slug
                const wpPost = Array.isArray(response.data) ? response.data[0] : response.data;
                setPost(normalizeWpPost(wpPost));
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [slug]);

    if (loading) return <div className="flex justify-center items-center h-screen"><Loader2 className="animate-spin text-brand-red w-12 h-12" /></div>;
    if (error || !post) return <div className="text-center py-20 text-brand-red">Article not found.</div>;

    const imageUrl = post.image?.url || post.image;

    // Filter out current post from trending
    const trendingPosts = allPosts.filter(p => (p.slug || p.id) !== slug).slice(0, 5);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
            <Helmet>
                <title>{post.seoTitle || post.title} | The Bharat Mirror</title>
                <meta name="description" content={post.seoDescription || post.excerpt || post.title} />
                <meta name="keywords" content={getKeywords(post.keywords || [])} />
                <link rel="canonical" href={window.location.href} />

                {/* Structured Data (JSON-LD) - NewsArticle */}
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "NewsArticle",
                        "headline": post.seoTitle || post.title,
                        "image": [imageUrl],
                        "datePublished": post.publishedAt,
                        "dateModified": post.publishedAt,
                        "author": [{
                            "@type": "Person",
                            "name": post.author,
                            "url": "https://thebharatmirror.com"
                        }],
                        "publisher": {
                            "@type": "Organization",
                            "name": "The Bharat Mirror",
                            "logo": {
                                "@type": "ImageObject",
                                "url": "https://thebharatmirror.com/favicon.ico"
                            }
                        },
                        "description": post.seoDescription || post.excerpt
                    })}
                </script>

                {/* Facebook / Open Graph */}
                <meta property="og:type" content="article" />
                <meta property="og:title" content={post.seoTitle || post.title} />
                <meta property="og:description" content={post.seoDescription || post.excerpt} />
                <meta property="og:image" content={imageUrl} />
                <meta property="og:url" content={window.location.href} />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={post.seoTitle || post.title} />
                <meta name="twitter:description" content={post.seoDescription || post.excerpt} />
                <meta name="twitter:image" content={imageUrl} />
            </Helmet>

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 font-medium">
                <Link to="/" className="hover:text-brand-red transition-colors uppercase tracking-wider">Home</Link>
                <span>/</span>
                <Link to={`/${post.category?.toLowerCase()}`} className="hover:text-brand-red transition-colors uppercase tracking-wider">{post.category}</Link>
                <span>/</span>
                <span className="text-gray-900 dark:text-gray-300 truncate max-w-[200px]">{post.title}</span>
            </nav>

            {/* Article Top Ad */}
            <AdBanner size="leaderboard" position="article-top" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Main Content */}
                <article className="lg:col-span-8">
                    <h1 className="text-2xl md:text-4xl font-black text-gray-900 dark:text-white mb-6 leading-tight tracking-tight">
                        {post.title}
                    </h1>

                    <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400 mb-8 border-b border-gray-100 dark:border-gray-800 pb-8">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-brand-red text-white rounded-full flex items-center justify-center font-bold">
                                BM
                            </div>
                            <div>
                                <span className="block font-bold text-gray-900 dark:text-white">The Bharat Mirror</span>
                                <span className="text-xs font-semibold tracking-wide text-brand-red">News Desk</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-red-600" />
                            <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                        </div>
                    </div>

                    <div className="mb-8 rounded-2xl overflow-hidden shadow-2xl">
                        <img src={imageUrl} alt={post.image?.alt || post.title} className="w-full h-auto object-cover" />
                        {post.image?.caption && (
                            <div className="bg-gray-50 dark:bg-gray-900 p-2 text-center">
                                <span className="text-sm text-gray-500 dark:text-gray-400 italic" dangerouslySetInnerHTML={{ __html: post.image.caption }} />
                            </div>
                        )}
                    </div>

                    <div className="prose prose-xl dark:prose-invert max-w-none article-body-container">
                        <div
                            className="text-gray-800 dark:text-gray-200 leading-relaxed text-lg"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        >
                        </div>
                    </div>

                    {/* Social Share */}
                    <div className="mt-12 border-t border-gray-100 dark:border-gray-800 pt-8 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className="font-black text-gray-900 dark:text-white uppercase tracking-wider">Share:</span>
                            <button className="p-2 bg-black dark:bg-brand-red text-white rounded-full hover:scale-110 transition-transform"><Share2 className="w-4 h-4" /></button>
                        </div>
                        <div className="flex gap-2">
                            <span className="px-4 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-black uppercase tracking-widest text-gray-600 dark:text-gray-400">#LatestNews</span>
                            <span className="px-4 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-black uppercase tracking-widest text-gray-600 dark:text-gray-400">#BharatMirror</span>
                        </div>
                    </div>

                    {/* Article Bottom Ad */}
                    <AdBanner size="leaderboard" position="article-bottom" />

                </article>

                {/* Sidebar */}
                <aside className="lg:col-span-4 space-y-8">
                    <TrendingSidebar posts={trendingPosts.length > 0 ? trendingPosts : allPosts.slice(0, 5)} />

                    {/* Sidebar Mid Ad */}
                    <AdBanner size="rectangle" position="sidebar-mid" />

                    {/* Additional Sidebar Ad */}
                    <AdBanner size="rectangle" position="sidebar-bottom" />
                </aside>
            </div>
        </div>
    );
};

export default Article;
