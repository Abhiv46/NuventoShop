/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'm.media-amazon.com' },
      // Real product-image hosts (verified 7 Dec 2026 — every launch product
      // uses its actual photo from its source store, never a generic stock photo).
      { protocol: 'https', hostname: 'mamaearth.in' },
      { protocol: 'https', hostname: 'grabato-images.s3.ap-south-1.amazonaws.com' },
      { protocol: 'https', hostname: 'images-static.nykaa.com' },
      { protocol: 'https', hostname: 'rukmini1.flixcart.com' },
      { protocol: 'https', hostname: 'rukminim2.flixcart.com' },
      { protocol: 'https', hostname: 'assets.myntassets.com' },
      { protocol: 'https', hostname: 'images.apollo247.in' },
      { protocol: 'https', hostname: 'images.price.tools' },
    ],
  },
};
module.exports = nextConfig;
