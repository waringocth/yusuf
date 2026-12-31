import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...['eylul-kasim-15-gunluk-umre', 'eylul-kasim-20-gunluk-umre', 'agustos-15-gunluk-umre'].map(slug => ({
        source: '/program/' + slug, destination: '/?category=umre#turlar', permanent: true,
      })),
      ...['ramazan', 'sevval'].flatMap(name => ['jpeg', 'webp'].map(ext => ({
        source: '/' + name + '.' + ext, destination: '/' + name + '-2027.webp', permanent: false,
      }))),
    ];
  },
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
