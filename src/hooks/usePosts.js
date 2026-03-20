import { useState, useEffect } from 'react';
import { postService } from '../services/api';
import { normalizeWpPosts } from '../utils/wpHelpers';

const usePosts = (category) => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);
                // category here might be a slug or ID, WordPress expects ID for 'categories' param
                const response = await postService.getAll(category);
                setPosts(normalizeWpPosts(response.data));
                setError(null);
            } catch (err) {
                console.error("Error fetching posts from WordPress:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, [category]);

    return { posts, loading, error };
};

export default usePosts;
