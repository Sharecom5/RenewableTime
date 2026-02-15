const { getDB, saveDB } = require('../config/db');
const { v4: uuidv4 } = require('uuid');

exports.getPosts = (req, res) => {
    try {
        const { category } = req.query;
        let posts = getDB().posts;
        if (category) {
            posts = posts.filter(p => p.category.toLowerCase() === category.toLowerCase());
        }
        res.json(posts.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getPostBySlug = (req, res) => {
    try {
        const post = getDB().posts.find(p => p.slug === req.params.slug);
        if (!post) return res.status(404).json({ message: 'Post not found' });
        res.json(post);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createPost = (req, res) => {
    try {
        console.log('--- CREATE POST ATTEMPT ---');
        console.log('Headers:', req.headers['content-type']);
        console.log('Body Keys:', Object.keys(req.body));
        console.log('File:', req.file ? req.file.filename : 'none');

        const db = getDB();
        const data = { ...req.body };

        // Handle nested objects from FormData (multiple fallbacks)
        const imageMetadata = data.imageMetadata || data.image;
        if (typeof imageMetadata === 'string') {
            try {
                data.image = JSON.parse(imageMetadata);
            } catch (pErr) {
                data.image = { url: imageMetadata }; // basic fallback
            }
        }

        if (typeof data.seo === 'string') {
            try {
                data.seo = JSON.parse(data.seo);
            } catch (pErr) {
                data.seo = {};
            }
        }


        // Validation: Prevent blank posts
        if (!data.title || !data.title.trim()) {
            console.error('CREATE POST FAILED: Title is required. Received body:', req.body);
            return res.status(400).json({ message: 'Post title is required' });
        }

        const newPost = {
            title: data.title,
            slug: data.slug || `post-${Date.now()}`,
            excerpt: data.excerpt || '',
            content: data.content || '',
            category: data.category || 'India',
            author: data.author || 'Admin',
            image: data.image || { url: '' },
            seo: data.seo || { title: '', description: '' },
            _id: Date.now().toString(),
            publishedAt: new Date().toISOString()
        };

        if (req.file) {
            newPost.image = newPost.image || {};
            newPost.image.url = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        console.log('Saving Post:', newPost.title);
        db.posts.push(newPost);
        saveDB(db);
        res.status(201).json(newPost);
    } catch (err) {
        console.error('Create Post Error:', err);
        res.status(400).json({ message: err.message });
    }
};

exports.updatePost = (req, res) => {
    try {
        const db = getDB();
        const index = db.posts.findIndex(p => p.slug === req.params.slug);
        if (index === -1) return res.status(404).json({ message: 'Post not found' });

        const data = { ...req.body };

        // Handle nested objects from FormData
        const imageMetadata = data.imageMetadata || data.image;
        if (typeof imageMetadata === 'string') {
            try {
                data.image = JSON.parse(imageMetadata);
            } catch (pErr) {
                data.image = { url: imageMetadata };
            }
        }

        if (typeof data.seo === 'string') {
            try {
                data.seo = JSON.parse(data.seo);
            } catch (pErr) {
                data.seo = {};
            }
        }

        const updatedPost = {
            ...db.posts[index],
            ...data,
            title: data.title || db.posts[index].title,
            category: data.category || db.posts[index].category,
            image: data.image || db.posts[index].image,
            seo: data.seo || db.posts[index].seo
        };

        if (req.file) {
            updatedPost.image = updatedPost.image || {};
            updatedPost.image.url = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        db.posts[index] = updatedPost;
        saveDB(db);
        res.json(db.posts[index]);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.deletePost = (req, res) => {
    try {
        const db = getDB();
        db.posts = db.posts.filter(p => p.slug !== req.params.slug);
        saveDB(db);
        res.json({ message: 'Post deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
