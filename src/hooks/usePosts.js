import { useState, useEffect } from 'react';
import { POSTS } from '../data/mockData';

const usePosts = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Simulating API call with local mock data for "The Bharat Mirror"
        // In a real app, you would fetch from your news API here
        const fetchPosts = async () => {
            try {
                // Simulate network delay
                await new Promise(resolve => setTimeout(resolve, 500));

                setPosts(POSTS);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching posts:", err);
                setError(err.message);
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    return { posts, loading, error };
};

export default usePosts;
