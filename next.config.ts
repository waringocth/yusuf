import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    qualities: [55, 75],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
