import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/webp'],
    deviceSizes: [360, 420, 640, 828, 1080, 1200, 1920],
  },
};

export default nextConfig;
