import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BarChart, Users, Globe, Mail } from 'lucide-react';

const Advertise = () => {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-950">
            <Helmet>
                <title>Advertise With Us | The Bharat Mirror</title>
                <meta name="description" content="Reach millions of engaged readers across India and the world. Advertise with The Bharat Mirror for high-impact brand visibility." />
                <link rel="canonical" href="https://thebharatmirror.com/advertise" />
            </Helmet>

            {/* Hero Section */}
            <div className="bg-brand-blue text-white py-20 px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">Grow Your Brand with <span className="text-brand-red">Bharat Mirror</span></h1>
                <p className="text-blue-100 max-w-3xl mx-auto text-xl font-medium leading-relaxed">
                    Connect with a diverse, educated, and engaged audience. Whether you're a local business or a global brand, we have the perfect advertising solution for you.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
                    <div className="text-center p-8 bg-gray-50 dark:bg-gray-900 rounded-3xl">
                        <Users className="w-12 h-12 text-brand-red mx-auto mb-4" />
                        <h3 className="text-5xl font-black text-gray-900 dark:text-white mb-2">2M+</h3>
                        <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Monthly Active Users</p>
                    </div>
                    <div className="text-center p-8 bg-gray-50 dark:bg-gray-900 rounded-3xl">
                        <Globe className="w-12 h-12 text-brand-red mx-auto mb-4" />
                        <h3 className="text-5xl font-black text-gray-900 dark:text-white mb-2">150+</h3>
                        <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Countries Reached</p>
                    </div>
                    <div className="text-center p-8 bg-gray-50 dark:bg-gray-900 rounded-3xl">
                        <BarChart className="w-12 h-12 text-brand-red mx-auto mb-4" />
                        <h3 className="text-5xl font-black text-gray-900 dark:text-white mb-2">15M+</h3>
                        <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Monthly Pageviews</p>
                    </div>
                </div>

                {/* Ad Formats */}
                <div className="mb-24">
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-12 text-center tracking-tight">Advertising Solutions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="border border-gray-200 dark:border-gray-800 p-8 rounded-2xl hover:border-brand-red transition-colors group">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-brand-red transition-colors">Display Advertising</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                                High-visibility banner ads placed strategically across our homepage, article pages, and category sections.
                            </p>
                            <ul className="space-y-2 text-sm text-gray-500 font-medium">
                                <li>• Leaderboard (728x90)</li>
                                <li>• Medium Rectangle (300x250)</li>
                                <li>• Mobile Banner (320x50)</li>
                            </ul>
                        </div>
                        <div className="border border-gray-200 dark:border-gray-800 p-8 rounded-2xl hover:border-brand-red transition-colors group">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-brand-red transition-colors">Sponsored Content</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                                Seamlessly integrate your brand's story with our editorial content through sponsored articles and features.
                            </p>
                            <ul className="space-y-2 text-sm text-gray-500 font-medium">
                                <li>• Native Articles</li>
                                <li>• Custom Features</li>
                                <li>• Brand Stories</li>
                            </ul>
                        </div>
                        <div className="border border-gray-200 dark:border-gray-800 p-8 rounded-2xl hover:border-brand-red transition-colors group">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-brand-red transition-colors">Newsletter Sponsorship</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                                Direct access to our subscribers' inboxes with dedicated slots in our daily and weekly newsletters.
                            </p>
                            <ul className="space-y-2 text-sm text-gray-500 font-medium">
                                <li>• Daily Briefing</li>
                                <li>• Weekly Wrap</li>
                                <li>• Exclusive Offers</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Contact CTA */}
                <div className="bg-gray-50 dark:bg-gray-900 rounded-[2.5rem] p-12 text-center">
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">Ready to start your campaign?</h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
                        Contact our sales team today to request a media kit and discuss custom packages tailored to your marketing goals.
                    </p>
                    <a href="mailto:contact@thebharatmirror.com" className="inline-flex items-center gap-3 bg-brand-red text-white px-10 py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:brightness-110 transition-all">
                        <Mail className="w-5 h-5" /> Contact Sales
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Advertise;
