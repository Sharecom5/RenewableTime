const mongoose = require('mongoose');

const AdSchema = new mongoose.Schema({
    position: {
        type: String,
        required: true,
        enum: ['header', 'sidebar', 'inline', 'popup']
    },
    adType: {
        type: String,
        required: true,
        enum: ['image', 'script']
    },
    imageUrl: { type: String },
    linkUrl: { type: String },
    scriptCode: { type: String },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Ad', AdSchema);
