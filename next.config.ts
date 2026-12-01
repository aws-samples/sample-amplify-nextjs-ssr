import type { NextConfig } from 'next';

// SVG files that you import in code become React components (see src/components/SliceArt.tsx).
// The build converts them with SVGR, so no raw HTML is injected into the page.
const svgrOptions = { svgo: false };

const nextConfig: NextConfig = {
  images: {
    // Product photos are PNG files in public/products/.
    // next/image resizes them and serves WebP or AVIF to browsers that accept it.
    formats: ['image/avif', 'image/webp'],
  },
  // Turbopack is the default builder.
  turbopack: {
    rules: {
      '*.svg': {
        loaders: [{ loader: '@svgr/webpack', options: svgrOptions }],
        as: '*.js',
      },
    },
  },
  // The same rule for `next build --webpack`.
  webpack(config) {
    const fileLoaderRule = config.module.rules.find(
      (rule: { test?: RegExp }) => rule.test instanceof RegExp && rule.test.test('.svg'),
    );
    if (fileLoaderRule) fileLoaderRule.exclude = /\.svg$/i;
    config.module.rules.push({
      test: /\.svg$/i,
      use: [{ loader: '@svgr/webpack', options: svgrOptions }],
    });
    return config;
  },
};

export default nextConfig;
