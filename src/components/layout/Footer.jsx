import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail } from 'lucide-react';
import Logo from '../common/Logo';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 lg:col-span-1">
                        <Logo className="mb-4" />
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                            Renewable Time is your premier source for global news on renewable energy, electrical infrastructure, and sustainable technology.
                        </p>
                        <div className="flex gap-4">
                            <SocialLink icon={<Twitter className="w-5 h-5" />} href="#" />
                            <SocialLink icon={<Linkedin className="w-5 h-5" />} href="#" />
                            <SocialLink icon={<Facebook className="w-5 h-5" />} href="#" />
                            <SocialLink icon={<Instagram className="w-5 h-5" />} href="#" />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <FooterLink to="/" label="Home" />
                            <FooterLink to="/about" label="About Us" />
                            <FooterLink to="/advertise" label="Advertise" />
                            <FooterLink to="/contact" label="Contact" />
                            <FooterLink to="/privacy" label="Privacy Policy" />
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Categories</h3>
                        <ul className="space-y-2">
                            <FooterLink to="/category/solar" label="Solar Energy" />
                            <FooterLink to="/category/wind" label="Wind Power" />
                            <FooterLink to="/category/ev" label="EV & Battery" />
                            <FooterLink to="/category/grid" label="Smart Grid" />
                            <FooterLink to="/category/policy" label="Policy & Regulation" />
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Subscribe</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                            Get the latest energy news delivered to your inbox.
                        </p>
                        <form className="flex flex-col gap-2">
                            <div className="relative">
                                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-yellow-500 outline-none transition-all"
                                />
                            </div>
                            <button
                                type="button"
                                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-2 rounded-lg transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 dark:text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Renewable Time. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-500 dark:text-gray-500">
                        <Link to="/terms" className="hover:text-gray-900 dark:hover:text-white">Terms of Service</Link>
                        <Link to="/privacy" className="hover:text-gray-900 dark:hover:text-white">Privacy Policy</Link>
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
        className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400 hover:bg-yellow-500 hover:text-white dark:hover:bg-yellow-500 dark:hover:text-white transition-all"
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
            className="text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 text-sm transition-colors"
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
