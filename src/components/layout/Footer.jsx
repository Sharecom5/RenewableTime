import React from 'react';
import { Linkedin, Mail } from 'lucide-react';
import Logo from '../common/Logo';
import { Link } from 'react-router-dom';

const Footer = () => {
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
                        <p className="text-gray-400 text-sm mb-6">
                            Get the latest news and insights delivered to your inbox daily.
                        </p>
                        <form className="flex flex-col gap-3">
                            <div className="relative">
                                <Mail className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full pl-10 pr-4 py-3 text-sm rounded-sm bg-white/5 border border-white/10 text-white focus:ring-2 focus:ring-brand-red outline-none transition-all"
                                />
                            </div>
                            <button
                                type="button"
                                className="w-full bg-brand-red hover:brightness-110 text-white font-medium py-2 rounded-lg transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 dark:text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} The Bharat Mirror. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-500 dark:text-gray-500">
                        <Link to="/terms" className="hover:text-gray-900 dark:hover:text-white">Terms</Link>
                        <Link to="/privacy" className="hover:text-gray-900 dark:hover:text-white">Privacy</Link>
                        <Link to="/disclaimer" className="hover:text-gray-900 dark:hover:text-white">Disclaimer</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

import PropTypes from 'prop-types';

const SocialLink = ({ icon, href }) => (
    <a
        href={href}
        className="p-3 bg-white/5 rounded-sm text-gray-400 hover:bg-brand-red hover:text-white transition-all border border-white/5 hover:border-brand-red"
    >
        {icon}
    </a>
);

SocialLink.propTypes = {
    icon: PropTypes.element.isRequired,
    href: PropTypes.string.isRequired,
};

const FooterLink = ({ to, label }) => (
    <li>
        <Link
            to={to}
            className="text-gray-400 hover:text-brand-red text-sm font-medium transition-colors uppercase tracking-widest text-[11px]"
        >
            {label}
        </Link>
    </li>
);

FooterLink.propTypes = {
    to: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
};

export default Footer;
