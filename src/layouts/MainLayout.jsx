import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { settingsService } from '../services/api';

const MainLayout = () => {
    const [settings, setSettings] = useState(null);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await settingsService.get();
                setSettings(response.data);
            } catch (err) {
                console.error('Failed to fetch site settings', err);
            }
        };
        fetchSettings();
    }, []);

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col font-sans transition-colors duration-300">
            {settings && (
                <Helmet>
                    <title>{settings.siteTitle || 'The Bharat Mirror - Latest News'}</title>
                    <meta name="description" content={settings.metaDescription || ''} />

                    {/* Search Console Verification - Safe extraction */}
                    {settings.searchConsoleCode && settings.searchConsoleCode.includes('content=') ? (
                        <meta name="google-site-verification" content={settings.searchConsoleCode.match(/content=['"](.*?)['"]/)?.[1] || settings.searchConsoleCode} />
                    ) : settings.searchConsoleCode && (
                        <meta name="google-site-verification" content={settings.searchConsoleCode} />
                    )}

                    {/* Analytics / Tracker Codes - Safe injection */}
                    {settings.analyticsCode && (
                        <script dangerouslySetInnerHTML={{
                            __html: settings.analyticsCode.includes('<script>')
                                ? settings.analyticsCode.replace(/<script>(.*?)<\/script>/gs, '$1')
                                : settings.analyticsCode
                        }} />
                    )}
                </Helmet>
            )}

            <Header />

            <main className="flex-grow">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
};

export default MainLayout;
