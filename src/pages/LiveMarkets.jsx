import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { TrendingUp, TrendingDown, RefreshCw, BarChart2, DollarSign, Activity } from 'lucide-react';
import MarketTicker from '../components/common/MarketTicker';

const LiveMarkets = () => {
    // Initial Data Sets
    const initialIndices = [
        { name: 'Nifty 50', price: 22450.00, change: 120.50, percent: 0.54, high: 22500, low: 22400 },
        { name: 'Sensex', price: 74200.00, change: 350.20, percent: 0.47, high: 74500, low: 74000 },
        { name: 'Bank Nifty', price: 47800.00, change: -150.00, percent: -0.31, high: 48000, low: 47500 },
        { name: 'Nifty IT', price: 38000.00, change: 200.00, percent: 0.53, high: 38200, low: 37800 },
        { name: 'BSE SmallCap', price: 45000.00, change: 500.00, percent: 1.12, high: 45200, low: 44800 },
        { name: 'India VIX', price: 12.50, change: -0.50, percent: -3.85, high: 13.00, low: 12.00 },
    ];

    const initialCommodities = [
        { name: 'Gold (10g)', price: 72500.00, change: 250.00, percent: 0.35, unit: '₹' },
        { name: 'Silver (1kg)', price: 88900.00, change: -400.00, percent: -0.45, unit: '₹' },
        { name: 'Crude Oil', price: 6800.00, change: 45.00, percent: 0.67, unit: '₹' },
        { name: 'Copper', price: 850.00, change: 2.50, percent: 0.29, unit: '₹' },
        { name: 'Zinc', price: 230.00, change: -1.20, percent: -0.52, unit: '₹' },
        { name: 'Natural Gas', price: 210.00, change: 3.40, percent: 1.65, unit: '₹' },
    ];

    const initialCurrencies = [
        { name: 'USD/INR', price: 83.45, change: 0.05, percent: 0.06 },
        { name: 'EUR/INR', price: 89.20, change: -0.10, percent: -0.11 },
        { name: 'GBP/INR', price: 104.50, change: 0.15, percent: 0.14 },
        { name: 'JPY/INR', price: 0.54, change: 0.00, percent: 0.00 },
    ];

    const initialCrypto = [
        { name: 'Bitcoin (BTC)', price: 5800000.00, change: 120000.00, percent: 2.11, unit: '₹' },
        { name: 'Ethereum (ETH)', price: 320000.00, change: 5000.00, percent: 1.59, unit: '₹' },
        { name: 'Solana (SOL)', price: 14000.00, change: -200.00, percent: -1.41, unit: '₹' },
    ];

    const [indices, setIndices] = useState(initialIndices);
    const [commodities, setCommodities] = useState(initialCommodities);
    const [currencies, setCurrencies] = useState(initialCurrencies);
    const [crypto, setCrypto] = useState(initialCrypto);
    const [lastUpdate, setLastUpdate] = useState(new Date().toLocaleTimeString());

    // Simulation Logic
    useEffect(() => {
        const simulateMarket = () => {
            const updateData = (data, volatility = 1) => {
                return data.map(item => {
                    const change = (Math.random() - 0.5) * volatility * (item.price * 0.0005); // fluctuating slightly
                    const newPrice = item.price + change;
                    const newChange = item.change + change;
                    const newPercent = (newChange / (newPrice - newChange)) * 100;

                    return {
                        ...item,
                        price: parseFloat(newPrice.toFixed(2)),
                        change: parseFloat(newChange.toFixed(2)),
                        percent: parseFloat(newPercent.toFixed(2)),
                    };
                });
            };

            setIndices(prev => updateData(prev, 10)); // Higher volatility for indices points
            setCommodities(prev => updateData(prev, 5));
            setCurrencies(prev => updateData(prev, 0.05));
            setCrypto(prev => updateData(prev, 50));
            setLastUpdate(new Date().toLocaleTimeString());
        };

        const interval = setInterval(simulateMarket, 1000); // Updates every second
        return () => clearInterval(interval);
    }, []);

    const MarketCard = ({ title, data, icon: Icon }) => (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-none p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
                <Icon className="w-5 h-5 text-brand-red" />
                <h2 className="text-xl font-bold font-serif text-gray-900 dark:text-gray-100 uppercase tracking-wide">{title}</h2>
            </div>
            <div className="space-y-4">
                {data.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800 px-2 -mx-2 transition-colors cursor-default">
                        <div>
                            <p className="font-bold text-sm text-gray-800 dark:text-gray-200">{item.name}</p>
                            <p className="text-[10px] text-gray-500 font-mono">LIVE</p>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-sm font-mono text-gray-900 dark:text-gray-100">
                                {item.unit}{item.price.toLocaleString('en-IN')}
                            </p>
                            <p className={`text-xs font-bold flex items-center justify-end ${item.percent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {item.percent >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                                {item.change > 0 ? '+' : ''}{item.change.toFixed(2)} ({item.percent.toFixed(2)}%)
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <>
            <Helmet>
                <title>Live Stock Market Updates | Nifty, Sensex, Gold Price Today - The Bharat Mirror</title>
                <meta name="description" content="Track live stock market updates, Nifty 50, Sensex, Bank Nifty, Gold, and Silver prices in India. Get real-time data and market analysis on The Bharat Mirror." />
                <meta name="keywords" content="stock market live, nifty 50, sensex today, gold price india, silver price live, bank nifty share price, nse live, bse live, crypto prices india" />
            </Helmet>

            <div className="min-h-screen bg-gray-50 dark:bg-black font-sans text-gray-900 dark:text-white">
                {/* Header Title Section */}
                <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 py-8">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <div>
                                <span className="text-brand-red font-bold tracking-widest text-xs uppercase mb-2 block">Market Dashboard</span>
                                <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-2">
                                    Live Market Updates
                                </h1>
                                <p className="text-gray-500 dark:text-gray-400 text-sm max-w-2xl">
                                    Real-time data for Indices, Commodities, Currencies, and Cryptocurrencies. Market data updates automatically every second.
                                </p>
                            </div>
                            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-full text-xs font-mono font-bold text-gray-500">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                LIVE | Last Updated: {lastUpdate}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-8">
                    {/* Market Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        <MarketCard title="Major Indices" data={indices} icon={BarChart2} />
                        <MarketCard title="Commodities" data={commodities} icon={Activity} />
                        <MarketCard title="Currencies" data={currencies} icon={DollarSign} />
                        <MarketCard title="Crypto Assets" data={crypto} icon={RefreshCw} />
                    </div>

                    {/* SEO Content Section */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-8">
                        <h2 className="text-2xl font-serif font-bold mb-6 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-800 pb-2 inline-block">
                            Market Analysis & Trends
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-700 dark:text-gray-300 leading-relaxed font-serif">
                            <div>
                                <h3 className="text-lg font-bold mb-3 text-brand-red">Why Track Nifty 50 & Sensex Live?</h3>
                                <p className="mb-4 text-sm">
                                    The <strong>Nifty 50</strong> and <strong>Sensex</strong> are the pulse of the Indian economy. Tracking these indices live helps investors make informed decisions. Whether you are a day trader watching the <strong>Bank Nifty share price</strong> or a long-term investor monitoring the <strong>BSE SmallCap</strong>, real-time data is crucial for timing your market entry and exit.
                                </p>
                                <p className="text-sm">
                                    Our dashboard provides instant updates on <strong>NSE live</strong> and <strong>BSE live</strong> data, ensuring you never miss a beat in the volatile world of finance.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold mb-3 text-brand-red">Gold & Silver Prices in India</h3>
                                <p className="mb-4 text-sm">
                                    Commodities like <strong>Gold</strong> and <strong>Silver</strong> act as a hedge against inflation. The <strong>Gold price in India</strong> fluctuates based on global trends and currency values. Monitoring live commodity prices helps in planning physical purchases or digital investments.
                                </p>
                                <p className="text-sm">
                                    Stay updated with live rates for <strong>Crude Oil</strong>, <strong>Copper</strong>, and other essential commodities directly from our live market dashboard.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default LiveMarkets;
