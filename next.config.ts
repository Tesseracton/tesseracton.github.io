import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Emit a fully static site into ./out for GitHub Pages.
  output: 'export',
  images: {
    // GitHub Pages can't run Next's on-demand image optimizer.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
