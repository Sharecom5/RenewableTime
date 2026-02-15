/**
 * Advertisement Configuration
 * 
 * You can manage your ads here by changing the imageUrl and targetUrl.
 * To use Google AdSense, set 'useAdSense' to true and add your client ID.
 */

export const AD_CONFIG = {
    // Top Banner (Leaderboard) - usually 728x90
    leaderboard: {
        show: true, // SET TO false TO REMOVE THE AD
        useAdSense: false,
        adSenseSlot: "", // e.g. "1234567890"
        imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070",
        targetUrl: "https://thebharatmirror.com/contact",
        altText: "Advertise with us"
    },

    // Sidebar Ad (Rectangle) - usually 300x250
    rectangle: {
        show: true, // SET TO false TO REMOVE THE AD
        useAdSense: false,
        adSenseSlot: "",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2026",
        targetUrl: "https://thebharatmirror.com/advertise",
        altText: "Your Ad Here"
    },

    // Global Settings
    googleAdSenseClientId: "ca-pub-xxxxxxxxxxxxxxxx"
};
