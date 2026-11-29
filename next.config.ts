import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  output: 'export',
  trailingSlash: true,
  images: {
    // GitHub Pages serves static files without an image optimization server.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    // Only local assets are allowed; add explicit remotePatterns when needed.
    remotePatterns: [],
  },
};

export default nextConfig;
