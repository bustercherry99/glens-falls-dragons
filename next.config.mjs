/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "images.unsplash.com" } // temporary placeholders; remove before launch
    ]
  },
  experimental: {
    typedRoutes: true
  }
};

export default nextConfig;
