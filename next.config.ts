import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Konfigurasi Anda yang lain mungkin ada di sini

  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ['@svgr/webpack'],
    });

    return config;
  },
};

export default nextConfig;
