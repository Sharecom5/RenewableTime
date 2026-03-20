import { getPostBySlug, getCategoryBySlug, getPosts, getCategories } from '../../lib/api';
import { normalizeWpPost, normalizeWpPosts } from '../../utils/wpHelpers';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
    const [posts, categories] = await Promise.all([
        getPosts({ per_page: 50 }),
        getCategories()
    ]);

    const postParams = posts.map((post) => ({
        slug: post.slug,
    }));

    const categoryParams = categories.map((cat) => ({
        slug: cat.slug,
    }));

    return [...postParams, ...categoryParams];
}

export async function generateMetadata({ params }) {
    const { slug } = params;

    // Check if it's a post
    const postData = await getPostBySlug(slug);
    if (postData) {
        const post = normalizeWpPost(postData);
        return {
            title: post.title,
            description: post.excerpt,
            openGraph: {
                title: post.title,
                description: post.excerpt,
                images: [post.image?.url],
                type: 'article',
                publishedTime: post.publishedAt,
                authors: [post.author],
            },
            twitter: {
                card: 'summary_large_image',
                title: post.title,
                description: post.excerpt,
                images: [post.image?.url],
            },
            alternates: {
                canonical: `/${slug}`,
            },
        };
    }

    // Check if it's a category
    const categoryData = await getCategoryBySlug(slug);
    if (categoryData) {
        return {
            title: `${categoryData.name} News`,
            description: `Latest news and updates from ${categoryData.name} at The Bharat Mirror.`,
            alternates: {
                canonical: `/${slug}`,
            },
        };
    }

    return {
        title: 'Not Found',
    };
}

export default async function Page({ params }) {
    const { slug } = params;

    // 1. Try to fetch as Article
    const postData = await getPostBySlug(slug);
    if (postData) {
        const post = normalizeWpPost(postData);

        // Structured Data (Schema.org NewsArticle)
        const jsonLd = {
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            'headline': post.title,
            'image': [post.image?.url],
            'datePublished': post.publishedAt,
            'dateModified': post.publishedAt,
            'author': [{
                '@type': 'Person',
                'name': post.author,
                'url': 'https://thebharatmirror.com/about'
            }],
            'publisher': {
                '@type': 'Organization',
                'name': 'The Bharat Mirror',
                'logo': {
                    '@type': 'ImageObject',
                    'url': 'https://thebharatmirror.com/logo.png'
                }
            },
            'mainEntityOfPage': {
                '@type': 'WebPage',
                '@id': `https://thebharatmirror.com/${slug}`
            },
            'description': post.excerpt
        };

        return (
            <>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                <ArticleContent post={post} />
            </>
        );
    }

    // 2. Try to fetch as Category
    const categoryData = await getCategoryBySlug(slug);
    if (categoryData) {
        const categoryPostsRes = await getPosts({ categories: categoryData.id });
        const posts = normalizeWpPosts(categoryPostsRes);

        return <CategoryContent category={categoryData} posts={posts} />;
    }

    // 3. Fallback to 404
    notFound();
}

// Minimal wrappers or updated page components
// We'll update the original Article and Category pages to be more presentation-only
// Or we can just import the parts we need.
import ArticleView from './ArticleView';
import CategoryView from './CategoryView';

function ArticleContent({ post }) {
    return <ArticleView post={post} />;
}

function CategoryContent({ category, posts }) {
    return <CategoryView category={category} posts={posts} />;
}
