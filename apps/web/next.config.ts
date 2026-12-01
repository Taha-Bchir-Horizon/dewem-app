import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@formora/auth',
    '@formora/database',
    '@formora/ui',
    '@formora/utils',
    '@formora/validators',
  ],
};

export default nextConfig;
