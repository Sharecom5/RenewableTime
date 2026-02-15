/**
 * Market Data Configuration
 * 
 * You can update these base prices manually. 
 * The 'live' effect is achieved through small random fluctuations (simulation).
 */

export const MARKET_CONFIG = {
    sensex: {
        label: "SENSEX",
        baseValue: 72450.32,
        change: "+0.85%",
        isUp: true,
        keywords: "Sensex today, BSE Sensex live price"
    },
    nifty50: {
        label: "NIFTY 50",
        baseValue: 21853.80,
        change: "+0.72%",
        isUp: true,
        keywords: "Nifty 50 today, NSE Nifty live price"
    },
    banknifty: {
        label: "BANK NIFTY",
        baseValue: 46215.10,
        change: "+0.92%",
        isUp: true,
        keywords: "Bank Nifty today price, Bank Nifty live"
    },
    gold: {
        label: "GOLD (24K)",
        baseValue: 62500,
        change: "-₹200",
        isUp: false,
        currency: "₹",
        keywords: "Gold price today, Gold 24k rate today"
    }
};
