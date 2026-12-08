import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Trailing slash off — matches the URL rule in docs/05 §6.
  trailingSlash: false,
  // Dev-only badge; off so client review screenshots are clean.
  devIndicators: false,
};

export default nextConfig;
