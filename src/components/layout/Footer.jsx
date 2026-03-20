'use client';
import React from 'react';
import { Linkedin, Mail, CheckCircle2, Loader2 } from 'lucide-react';
import Logo from '../common/Logo';
import Link from 'next/link';

const Footer = () => {
    const [email, setEmail] = React.useState('');
    const [status, setStatus] = React.useState('idle'); // idle, loading, success, error

    const handleSubscribe = async (e) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');
        try {
            const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://admin.thebharatmirror.com/wp-json';
            const response = await fetch(`${apiBase}/bm/v1/subscribe`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });

            if (response.ok) {
                setStatus('success');
                setEmail('');
                // Auto-hide success message after 4 seconds
                setTimeout(() => setStatus('idle'), 4000);
            } else {
                setStatus('error');
                setTimeout(() => setStatus('idle'), 3000);
            }
        } catch (err) {
            setStatus('error');
            console.error('Subscription error:', err);
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <footer className="bg-black text-white pt-16 pb-8 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 lg:col-span-1">
                        <Logo className="mb-6 text-white" />
                        <p className="text-gray-400 text-sm leading-relaxed mb-6 font-medium">
                            The Bharat Mirror is India's premier digital news platform, delivering high-quality journalism, breaking news, and deep-dive analysis from across the nation and the world.
                        </p>
                        <div className="flex gap-4">
                            <SocialLink icon={<Linkedin className="w-5 h-5" />} href="https://www.linkedin.com/company/thebharatmirror" />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-black text-white uppercase tracking-tighter mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <FooterLink to="/" label="Home" />
                            <FooterLink to="/about" label="About Us" />
                            <FooterLink to="/advertise" label="Advertise" />
                            <FooterLink to="/contact" label="Contact" />
                            <FooterLink to="/privacy" label="Privacy Policy" />
                            <FooterLink to="/terms" label="Terms of Service" />
                            <FooterLink to="/disclaimer" label="Disclaimer" />
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="font-black text-white uppercase tracking-tighter mb-6">Categories</h3>
                        <ul className="space-y-3">
                            <FooterLink to="/india" label="India" />
                            <FooterLink to="/world" label="World" />
                            <FooterLink to="/opinion" label="Opinion" />
                            <FooterLink to="/business" label="Business" />
                            <FooterLink to="/sport" label="Sport" />
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="font-black text-white uppercase tracking-tighter mb-6">Subscribe</h3>
                        {status === 'success' ? (
                            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 text-center animate-in fade-in">
                                <CheckCircle2 className="w-8 h-8 text-green-400 mx-auto mb-2" />
                                <p className="text-green-400 font-bold text-sm">✅ Subscribed!</p>
                                <p className="text-gray-400 text-xs mt-1">Check your inbox</p>
                            </div>
                        ) : (
                            <>
                                <p className="text-gray-400 text-sm mb-6">
                                    Get the latest news and insights delivered to your inbox daily.
                                </p>
                                <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                                    <div className="relative">
                                        <Mail className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your email"
                                            disabled={status === 'loading'}
                                            className="w-full pl-10 pr-4 py-3 text-sm rounded-sm bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-brand-red outline-none transition-all disabled:opacity-50"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className={`w-full font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 ${status === 'loading'
                                            ? 'bg-gray-600 cursor-not-allowed'
                                            : 'bg-brand-red hover:brightness-110'
                                            }`}
                                    >
                                        {status === 'loading' ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                Subscribing...
                                            </>
                                        ) : (
                                            'Subscribe'
                                        )}
                                    </button>
                                    {status === 'error' && (
                                        <p className="text-red-400 text-xs text-center animate-in fade-in">
                                            ⚠️ Failed to subscribe. Please try again.
                                        </p>
                                    )}
                                </form>
                            </>
                        )}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 dark:text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} The Bharat Mirror. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-500 dark:text-gray-500">
                        <Link href="/terms" className="hover:text-gray-900 dark:hover:text-white">Terms</Link>
                        <Link href="/privacy" className="hover:text-gray-900 dark:hover:text-white">Privacy</Link>
                        <Link href="/disclaimer" className="hover:text-gray-900 dark:hover:text-white">Disclaimer</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const SocialLink = ({ icon, href }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-white/5 rounded-sm text-gray-400 hover:bg-brand-red hover:text-white transition-all border border-white/5 hover:border-brand-red"
    >
        {icon}
    </a>
);

const FooterLink = ({ to, label }) => (
    <li>
        <Link
            href={to}
            className="text-gray-400 hover:text-brand-red text-sm font-medium transition-colors uppercase tracking-widest text-[11px]"
        >
            {label}
        </Link>
    </li>
);

export default Footer;
