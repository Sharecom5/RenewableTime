const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    excerpt: { type: String, required: true },
    author: { type: String, required: true },
    category: { type: String, required: true },
    image: {
        url: { type: String, required: true },
        alt: { type: String, default: '' }
    },
    seo: {
        title: { type: String },
        description: { type: String }
    },
    publishedAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Post', PostSchema);
