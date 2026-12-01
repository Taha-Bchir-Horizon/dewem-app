import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@dewem/auth',
    '@dewem/database',
    '@dewem/ui',
    '@dewem/utils',
    '@dewem/validators',
  ],
};

export default nextConfig;
