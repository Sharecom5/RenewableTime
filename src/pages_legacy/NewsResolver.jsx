import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { categoryService } from '../services/api';
import Category from './Category';
import Article from './Article';
import { Loader2 } from 'lucide-react';

const NewsResolver = () => {
    const { id: slug } = useParams();
    const [type, setType] = useState(null); // 'category' or 'article'
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const resolveType = async () => {
            try {
                setLoading(true);
                // 1. Check if it's a category
                const catRes = await categoryService.getBySlug(slug);
                const categories = Array.isArray(catRes.data) ? catRes.data : [catRes.data];

                if (categories.length > 0 && categories[0]?.id) {
                    setType('category');
                } else {
                    // Default to article if not a category
                    setType('article');
                }
            } catch (err) {
                // If category fetch fails, fallback to article
                setType('article');
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            resolveType();
        }
    }, [slug]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <Loader2 className="animate-spin text-brand-red w-12 h-12" />
            </div>
        );
    }

    if (type === 'category') {
        return <Category />;
    }

    return <Article />;
};

export default NewsResolver;
