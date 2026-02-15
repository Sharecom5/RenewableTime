import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MarketTicker = () => {
    const navigate = useNavigate();
    const [marketData, setMarketData] = useState([
        { name: 'Nifty 50', price: 22450.00, change: 120.50, percent: 0.54 },
        { name: 'Sensex', price: 74200.00, change: 350.20, percent: 0.47 },
        { name: 'Bank Nifty', price: 47800.00, change: -150.00, percent: -0.31 },
        { name: 'Gold (10g)', price: 72500.00, change: 250.00, percent: 0.35 },
        { name: 'Silver (1kg)', price: 88900.00, change: -400.00, percent: -0.45 },
        { name: 'USD/INR', price: 83.45, change: 0.05, percent: 0.06 },
        { name: 'Crude Oil', price: 6850.00, change: 45.00, percent: 0.66 },
        { name: 'Brent Crude', price: 82.50, change: -0.30, percent: -0.36 },
        { name: 'EUR/INR', price: 90.12, change: -0.04, percent: -0.04 },
        { name: 'Bitcoin', price: 5240000.00, change: 12000.00, percent: 0.23 },
        { name: 'Dow Jones', price: 38900.00, change: 180.00, percent: 0.46 },
        { name: 'Nasdaq', price: 16200.00, change: 75.00, percent: 0.47 },
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            setMarketData(prevData => prevData.map(item => {
                const fluctuation = (Math.random() - 0.5) * 5; // Simulating small price changes
                const newPrice = item.price + fluctuation;
                const newChange = item.change + fluctuation;
                const newPercent = (newChange / (newPrice - newChange)) * 100;
                return {
                    ...item,
                    price: parseFloat(newPrice.toFixed(2)),
                    change: parseFloat(newChange.toFixed(2)),
                    percent: parseFloat(newPercent.toFixed(2)),
                    isUp: fluctuation > 0 // helper for animation if needed, though we react to change > 0
                };
            }));
        }, 2000); // Update every 2 seconds for the ticker

        return () => clearInterval(interval);
    }, []);

    return (
        <div
            onClick={() => navigate('/markets')}
            className="w-full bg-gray-100 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 overflow-hidden cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
            <div className="flex select-none">
                <div className="flex min-w-full shrink-0 items-center justify-around gap-8 animate-marquee hover:[animation-play-state:paused] px-4">
                    {marketData.map((item, index) => (
                        <div key={index} className="flex items-center gap-2 text-xs font-bold font-sans">
                            <span className="text-gray-700 dark:text-gray-300 uppercase">{item.name}</span>
                            <span className={`flex items-center ${item.percent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {item.price.toLocaleString('en-IN')}
                                {item.percent >= 0 ? <TrendingUp className="w-3 h-3 ml-1" /> : <TrendingDown className="w-3 h-3 ml-1" />}
                                <span className="ml-1">({item.percent > 0 ? '+' : ''}{item.percent}%)</span>
                            </span>
                        </div>
                    ))}
                </div>
                {/* Duplicate for seamless effect */}
                <div className="flex min-w-full shrink-0 items-center justify-around gap-8 animate-marquee hover:[animation-play-state:paused] px-4" aria-hidden="true">
                    {marketData.map((item, index) => (
                        <div key={`${index}-dup`} className="flex items-center gap-2 text-xs font-bold font-sans">
                            <span className="text-gray-700 dark:text-gray-300 uppercase">{item.name}</span>
                            <span className={`flex items-center ${item.percent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {item.price.toLocaleString('en-IN')}
                                {item.percent >= 0 ? <TrendingUp className="w-3 h-3 ml-1" /> : <TrendingDown className="w-3 h-3 ml-1" />}
                                <span className="ml-1">({item.percent > 0 ? '+' : ''}{item.percent}%)</span>
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MarketTicker;
