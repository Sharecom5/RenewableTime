import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Mail, ArrowRight, Check } from 'lucide-react';

const Newsletters = () => {
    const [subscribedTo, setSubscribedTo] = useState([]);
    const [email, setEmail] = useState('');
    const [showEmailPrompt, setShowEmailPrompt] = useState(null);

    const handleSubscribe = async (newsletterTitle, index) => {
        if (!email) {
            setShowEmailPrompt(index);
            return;
        }

        try {
            const apiBase = import.meta.env.VITE_API_BASE_URL || 'https://admin.thebharatmirror.com/wp-json';
            const response = await fetch(`${apiBase}/bm/v1/subscribers`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });

            if (response.ok) {
                setSubscribedTo([...subscribedTo, newsletterTitle]);
                setShowEmailPrompt(null);
            } else {
                const data = await response.json();
                alert(data.message || 'Failed to subscribe');
            }
        } catch (error) {
            console.error('Error subscribing:', error);
            alert('Failed to subscribe. Please try again.');
        }
    };

    const newsletters = [
        {
            title: "Morning Briefing",
            description: "Start your day with the top stories you need to know. Delivered at 7 AM.",
            frequency: "Daily",
            color: "bg-blue-50 dark:bg-blue-900/20 text-brand-blue"
        },
        {
            title: "The Opinion Edit",
            description: "Curated editorials and columns from our top thinkers.",
            frequency: "Weekly",
            color: "bg-red-50 dark:bg-red-900/20 text-brand-red"
        },
        {
            title: "Market Watch",
            description: "Deep dive into the world of business, stocks, and economy.",
            frequency: "Daily (Mon-Fri)",
            color: "bg-yellow-50 dark:bg-yellow-900/20 text-brand-gold"
        },
        {
            title: "Tech & Future",
            description: "What's next in technology, science, and innovation.",
            frequency: "Weekly",
            color: "bg-purple-50 dark:bg-purple-900/20 text-purple-600"
        }
    ];

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950">
            <Helmet>
                <title>Newsletters | The Bharat Mirror</title>
                <meta name="description" content="Sign up for The Bharat Mirror newsletters. Get the latest news, analysis, and opinions delivered to your inbox." />
                <link rel="canonical" href="https://thebharatmirror.com/newsletters" />
            </Helmet>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <span className="bg-brand-red text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">Curated for You</span>
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">Our <span className="text-brand-red">Newsletters</span></h1>
                    <p className="text-gray-500 text-lg max-w-2xl mx-auto font-medium">
                        Choose from our selection of newsletters to get the news that matters to you, directly in your inbox.
                    </p>
                </div>

                <div className="space-y-6">
                    {newsletters.map((newsletter, index) => (
                        <div key={index} className="flex flex-col md:flex-row items-center gap-8 bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-xl shadow-gray-100/50 dark:shadow-none hover:border-brand-red transition-all group">
                            <div className={`w-16 h-16 ${newsletter.color} rounded-2xl flex items-center justify-center shrink-0`}>
                                <Mail className="w-8 h-8" />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                                    <h3 className="text-xl font-black text-gray-900 dark:text-white">{newsletter.title}</h3>
                                    <span className="text-[10px] uppercase font-bold bg-gray-100 dark:bg-gray-800 text-gray-500 px-2 py-0.5 rounded-md tracking-wider">{newsletter.frequency}</span>
                                </div>
                                <p className="text-gray-500 font-medium leading-relaxed">{newsletter.description}</p>

                                {showEmailPrompt === index && (
                                    <div className="mt-4 flex gap-2">
                                        <input
                                            type="email"
                                            placeholder="Enter your email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-red"
                                        />
                                        <button
                                            onClick={() => handleSubscribe(newsletter.title, index)}
                                            className="bg-brand-red text-white px-4 py-2 rounded-lg font-bold text-sm hover:brightness-110 transition-all"
                                        >
                                            Subscribe
                                        </button>
                                    </div>
                                )}
                            </div>

                            {subscribedTo.includes(newsletter.title) ? (
                                <button className="shrink-0 bg-green-600 text-white px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center gap-2 cursor-default">
                                    <Check className="w-4 h-4" /> Subscribed
                                </button>
                            ) : (
                                <button
                                    onClick={() => showEmailPrompt === index ? handleSubscribe(newsletter.title, index) : setShowEmailPrompt(index)}
                                    className="shrink-0 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-brand-red dark:hover:bg-brand-red dark:hover:text-white transition-all flex items-center gap-2"
                                >
                                    Sign Up <ArrowRight className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Newsletters;
