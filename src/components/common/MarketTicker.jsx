'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MarketTicker = () => {
    const router = useRouter();
    const [marketData, setMarketData] = useState([
        { name: 'Nifty 50', price: 22462.45, percent: 0.54 },
        { name: 'Sensex', price: 74218.20, percent: 0.47 },
        { name: 'Bank Nifty', price: 47812.10, percent: -0.31 },
        { name: 'USD/INR', price: 83.45, percent: 0.06 },
        { name: 'Gold', price: 72540.00, percent: 0.35 },
        { name: 'Silver', price: 88912.00, percent: -0.45 },
        { name: 'Bitcoin', price: 5240120.00, percent: 0.23 },
        { name: 'Crude Oil', price: 6852.00, percent: 0.66 },
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            setMarketData(prevData => prevData.map(item => {
                const fluctuation = (Math.random() - 0.5) * 2;
                const newPrice = item.price + fluctuation;
                return {
                    ...item,
                    price: parseFloat(newPrice.toFixed(2)),
                    percent: parseFloat((item.percent + (fluctuation / 100)).toFixed(2))
                };
            }));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const TickerItem = ({ item }) => (
        <div className="flex items-center gap-2 group/item">
            <span className="text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest">{item.name}</span>
            <span className={`flex items-center text-[11px] font-black ${item.percent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {item.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                {item.percent >= 0 ? <TrendingUp className="w-3 h-3 ml-1" /> : <TrendingDown className="w-3 h-3 ml-1" />}
                <span className="ml-1 opacity-80">{item.percent > 0 ? '+' : ''}{item.percent}%</span>
            </span>
            <span className="text-gray-200 dark:text-white/10 mx-4">|</span>
        </div>
    );

    return (
        <div
            onClick={() => router.push('/markets')}
            className="w-full overflow-hidden cursor-pointer select-none group"
        >
            <div className="flex whitespace-nowrap py-2.5">
                <div className="flex animate-marquee hover:[animation-play-state:paused] transition-all">
                    {[...marketData, ...marketData, ...marketData].map((item, index) => (
                        <TickerItem key={index} item={item} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MarketTicker;
