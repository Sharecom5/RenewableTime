/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    images: {
        unoptimized: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'admin.thebharatmirror.com',
            },
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'secure.gravatar.com',
            }
        ],
    },
    // Security headers are handled by server, so they might not apply in static export
    // But keeping them for reference
};

export default nextConfig;
