const mongoose = require('mongoose');

const SettingsSchema = new mongoose.Schema({
    siteName: { type: String, default: 'The Bharat Mirror' },
    siteTitle: { type: String },
    metaDescription: { type: String },
    analyticsCode: { type: String }, // GA4, GTM, etc.
    searchConsoleCode: { type: String }, // Meta tag or code
    otherTrackerCode: { type: String },
    socialLinks: {
        facebook: String,
        twitter: String,
        linkedin: String,
        instagram: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Settings', SettingsSchema);
