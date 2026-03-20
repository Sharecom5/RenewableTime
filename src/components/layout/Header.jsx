'use client';
import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Bell, User, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import ThemeToggle from '../common/ThemeToggle';
import MarketTicker from '../common/MarketTicker';
import clsx from 'clsx';

const NAV_ITEMS = [
    { label: 'India', path: '/india' },
    { label: 'World', path: '/world' },
    { label: 'Opinion', path: '/opinion' },
    { label: 'Business', path: '/business' },
    { label: 'Sport', path: '/sport' },
    { label: 'Entertainment', path: '/entertainment' },
    { label: 'Sci-Tech', path: '/sci-tech' },
    { label: 'Markets', path: '/markets' },
];

const Header = () => {
    const pathname = usePathname();
    const router = useRouter();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        const date = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        setCurrentDate(date.toLocaleDateString('en-US', options));
    }, []);

    const handleSearch = (e) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            setIsMobileMenuOpen(false);
            setSearchQuery('');
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 150);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const NavLink = ({ href, children, className, onClick }) => {
        const isActive = pathname === href;
        return (
            <Link href={href} onClick={onClick} className={typeof className === 'function' ? className({ isActive }) : className}>
                {children}
            </Link>
        );
    };

    return (
        <header className="flex flex-col bg-white dark:bg-black font-sans transition-all duration-300">
            {/* 1. Ultra-Top Utility Bar */}
            <div className="bg-[#0c0c0c] text-[9px] font-black uppercase tracking-[0.3em] py-2 px-6 flex justify-between items-center text-gray-400">
                <div className="flex gap-6 items-center">
                    <span className="text-white">{currentDate}</span>
                    <span className="flex items-center gap-1.5 text-green-500">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                        LIVE: SENSEX +0.82%
                    </span>
                </div>
                <div className="flex gap-6 items-center">
                    <Link href="/newsletters" className="hover:text-white transition-colors">Newsletters</Link>
                    <Link href="/advertise" className="hover:text-white transition-colors text-brand-red">Advertise</Link>
                    <ThemeToggle />
                </div>
            </div>

            {/* 2. Brand Identity Area (Large) */}
            <div className={clsx(
                "flex flex-col items-center justify-center border-b border-gray-100 dark:border-white/5 transition-all duration-700 ease-in-out px-4",
                isScrolled ? "h-0 opacity-0 overflow-hidden py-0" : "py-10 md:py-16 opacity-100"
            )}>
                <Link href="/" className="group text-center">
                    <h1 className="font-serif text-[2.5rem] md:text-[6rem] font-black tracking-[-0.05em] text-black dark:text-white leading-[0.85] transition-transform duration-500 group-hover:scale-[1.02]">
                        The Bharat Mirror<span className="text-brand-red">.</span>
                    </h1>
                    <div className="flex items-center justify-center gap-4 mt-6">
                        <div className="h-[1px] w-12 bg-gray-200 dark:bg-white/10"></div>
                        <p className="text-[10px] md:text-[11px] uppercase tracking-[0.5em] text-gray-400 font-black">India's Premier Digital News Platform</p>
                        <div className="h-[1px] w-12 bg-gray-200 dark:bg-white/10"></div>
                    </div>
                </Link>
            </div>

            {/* 3. Global Market Ticker (Premium Integration) */}
            <div className={clsx(
                "border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.02] backdrop-blur-sm transition-all flex items-center",
                isScrolled ? "h-0 opacity-0 overflow-hidden" : "h-10 opacity-100"
            )}>
                <div className="flex-shrink-0 bg-brand-red text-white text-[8px] font-black uppercase tracking-widest px-4 h-full flex items-center self-stretch">
                    Markets
                </div>
                <MarketTicker />
            </div>

            {/* 4. Glassmorphic Navigation (Sticky) */}
            <nav className={clsx(
                "sticky top-0 z-[100] transition-all duration-500",
                isScrolled ? "glass-header py-1 shadow-2xl" : "bg-white dark:bg-black border-b border-gray-100 dark:border-white/10"
            )}>
                <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        {/* Mobile Menu Icon */}
                        <button
                            className="lg:hidden p-2 -ml-2 text-gray-900 dark:text-white"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>

                        {/* Sticky Logo */}
                        <Link
                            href="/"
                            className={clsx(
                                "font-serif font-black text-2xl tracking-tighter transition-all duration-500 flex items-center gap-1",
                                isScrolled ? "translate-x-0 opacity-100 scale-100 w-auto" : "-translate-x-10 opacity-0 scale-90 w-0 overflow-hidden"
                            )}
                        >
                            TBM<span className="text-brand-red">.</span>
                        </Link>

                        {/* Desktop Links */}
                        <div className="hidden lg:flex items-center gap-1">
                            <NavLink href="/" className={({ isActive }) => clsx(
                                "text-[11px] font-black uppercase tracking-widest px-4 py-2 rounded-full transition-all duration-300",
                                isActive ? "bg-brand-red text-white shadow-xl shadow-brand-red/20" : "text-gray-500 hover:text-black dark:hover:text-white"
                            )}>Home</NavLink>
                            {NAV_ITEMS.map(item => (
                                <NavLink
                                    key={item.path}
                                    href={item.path}
                                    className={({ isActive }) => clsx(
                                        "text-[11px] font-black uppercase tracking-widest px-4 py-2 rounded-full transition-all duration-300",
                                        isActive ? "bg-brand-red text-white shadow-xl shadow-brand-red/20" : "text-gray-500 hover:text-black dark:hover:text-white"
                                    )}
                                >
                                    {item.label}
                                </NavLink>
                            ))}
                        </div>
                    </div>

                    {/* Right actions */}
                    <div className="flex items-center gap-5">
                        <div className="relative hidden md:block group">
                            <input
                                type="text"
                                placeholder="Discover articles..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={handleSearch}
                                className="bg-gray-100 dark:bg-white/5 border border-transparent focus:border-brand-red/30 text-[10px] font-bold rounded-full pl-5 pr-10 py-2.5 outline-none transition-all duration-500 w-40 focus:w-64"
                            />
                            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 group-hover:text-brand-red transition-colors" />
                        </div>
                        <button className="relative p-2 text-gray-500 hover:text-brand-red transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-red rounded-full ring-2 ring-white dark:ring-black"></span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={clsx(
                "fixed inset-0 z-[200] bg-black/60 backdrop-blur-xl transition-all duration-700",
                isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            )}>
                <div className={clsx(
                    "absolute left-0 top-0 bottom-0 w-full max-w-[320px] bg-white dark:bg-[#0a0a0a] shadow-[huge] p-8 transition-transform duration-700 ease-in-out",
                    isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                )}>
                    <div className="flex justify-between items-center mb-12">
                        <span className="font-serif font-black text-2xl">Menu.</span>
                        <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-gray-100 dark:bg-white/5 rounded-full">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <nav className="flex flex-col gap-6">
                        {[{ label: 'Home', path: '/' }, ...NAV_ITEMS].map(item => (
                            <NavLink
                                key={item.path}
                                href={item.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={({ isActive }) => clsx(
                                    "text-3xl font-serif font-black transition-all duration-300",
                                    isActive ? "text-brand-red translate-x-3" : "text-gray-900 dark:text-white hover:translate-x-2"
                                )}
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="mt-16 pt-16 border-t border-gray-100 dark:border-white/5 space-y-6">
                        <div className="grid grid-cols-2 gap-4 text-[10px] font-black uppercase tracking-widest text-gray-400">
                            <Link href="/newsletters">Subscribers</Link>
                            <Link href="/about">Our Story</Link>
                            <Link href="/contact">Inquiries</Link>
                            <Link href="/advertise">Advertise</Link>
                        </div>
                        <div className="text-[10px] text-gray-400 font-medium">
                            © 2026 The Bharat Mirror. All Rights Reserved.
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
