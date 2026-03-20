'use client';
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const ADS_CONFIG = {
    'top-banner': [{ imageUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1200&h=200', targetUrl: '#', altText: 'Premium News Subscription' }],
    'mid-content': [{ imageUrl: 'https://images.unsplash.com/photo-1557683311-eac922347aa1?q=80&w=1200&h=200', targetUrl: '#', altText: 'Business Insights' }],
    'sidebar': [{ imageUrl: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?q=80&w=300&h=250', targetUrl: '#', altText: 'Tech gadgets' }],
    'default': [{ imageUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1200&h=200', targetUrl: '#', altText: 'The Bharat Mirror' }]
};

const AdBanner = ({ size = 'rectangle', position, className = '' }) => {
    const [ad, setAd] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulating the ad service for now or using local fallback
        const ads = ADS_CONFIG[position] || ADS_CONFIG['default'];
        if (ads.length > 0) {
            const randomAd = ads[Math.floor(Math.random() * ads.length)];
            setAd(randomAd);
        }
        setLoading(false);
    }, [position]);

    const getSizeClasses = () => {
        switch (size) {
            case 'leaderboard': return 'w-full max-w-[728px] min-h-[90px]';
            case 'rectangle': return 'w-full max-w-[300px] min-h-[250px]';
            case 'fluid': return 'w-full min-h-[250px]';
            default: return 'w-full max-w-[300px] min-h-[250px]';
        }
    };

    const getContainerStyles = () => {
        switch (position) {
            case 'top-banner':
            case 'category-top':
            case 'article-top':
                return 'w-full flex justify-center pt-2 pb-6 border-b border-gray-100 dark:border-gray-900 mb-6';
            case 'article-bottom':
                return 'mt-12 py-8 border-t border-b border-gray-100 dark:border-gray-800 flex justify-center';
            case 'footer-banner':
                return 'w-full flex justify-center py-12 border-t border-gray-100 dark:border-gray-800 mt-8';
            case 'mid-content':
            case 'leaderboard':
                return 'w-full my-8 py-8 border-t border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-[#151515] flex justify-center';
            case 'sidebar-mid':
                return 'py-4 border-t border-b border-gray-100 dark:border-gray-800';
            default:
                return '';
        }
    };

    if (loading) return null;

    if (ad) {
        return (
            <div className={`${getContainerStyles()} ${className} relative group`}>
                <div className="flex flex-col gap-1 items-center relative">
                    <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">Advertisement</span>
                    <a
                        href={ad.targetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-[1.01] ${getSizeClasses()} mx-auto bg-white dark:bg-gray-800`}
                    >
                        <img
                            src={ad.imageUrl}
                            alt={ad.altText || 'Advertisement'}
                            className="w-full h-full object-cover"
                        />
                    </a>
                </div>
            </div>
        );
    }

    return null;
};

AdBanner.propTypes = {
    size: PropTypes.oneOf(['leaderboard', 'rectangle', 'fluid']),
    position: PropTypes.string,
    className: PropTypes.string
};

export default AdBanner;
