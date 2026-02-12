import React from 'react';
import { Mail } from 'lucide-react';

const NewsletterWidget = () => {
    return (
        <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl p-6 border border-green-100 dark:border-gray-700 shadow-lg">
            <Mail className="w-8 h-8 text-green-600 dark:text-green-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Energy Briefing</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Subscribe to our weekly newsletter for the most important energy news.
            </p>
            <input
                type="email"
                placeholder="Email address"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 mb-3 focus:ring-2 focus:ring-green-500 transition-all outline-none"
            />
            <button className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold py-3 rounded-lg transition-all shadow-md hover:shadow-green-500/20">
                Subscribe
            </button>
        </div>
    );
};

export default NewsletterWidget;
